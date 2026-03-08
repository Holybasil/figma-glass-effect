"use client";

import { useMemo } from "react";
import { DEFAULT_GLASS_PARAMS } from "../../constants/glassParams";

interface GlassFilterSvgProps {
  filterId: string;
  width?: number;
  height?: number;
  borderRadius?: number;
  overLight?: boolean;
  lightAngle?: number;
  // Controllable glass params (all optional, fall back to defaults)
  refraction?: number; // 0–100, maps to IOR [1,5] + glassThickness [10,200]
  bezelWidth?: number;
  blurAmt?: number;
  specOpacity?: number;
  dispersion?: number; // 0–100, controls RGB channel separation
}

const SURFACE_FN = (x: number) => Math.pow(1 - Math.pow(1 - x, 4), 0.25);

function calculateRefractionProfile(
  glassThickness: number,
  bezelWidth: number,
  ior: number,
  samples = 128,
): Float64Array {
  const eta = 1 / ior;
  function refract(nx: number, ny: number): [number, number] | null {
    const dot = ny;
    const k = 1 - eta * eta * (1 - dot * dot);
    if (k < 0) return null;
    const sq = Math.sqrt(k);
    return [-(eta * dot + sq) * nx, eta - (eta * dot + sq) * ny];
  }
  const profile = new Float64Array(samples);
  for (let i = 0; i < samples; i++) {
    const x = i / samples;
    const y = SURFACE_FN(x);
    const dx = x < 1 ? 0.0001 : -0.0001;
    const y2 = SURFACE_FN(x + dx);
    const deriv = (y2 - y) / dx;
    const mag = Math.sqrt(deriv * deriv + 1);
    const ref = refract(-deriv / mag, -1 / mag);
    if (!ref) {
      profile[i] = 0;
      continue;
    }
    profile[i] = ref[0] * ((y * bezelWidth + glassThickness) / ref[1]);
  }
  return profile;
}

// Refractive
function generateDisplacementMap(
  w: number,
  h: number,
  radius: number,
  bezelWidth: number,
  profile: Float64Array,
  maxDisp: number,
): string {
  if (typeof window === "undefined") return "";
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    d[i] = 128;
    d[i + 1] = 128;
    d[i + 2] = 0;
    d[i + 3] = 255;
  }
  const r = radius,
    rSq = r * r,
    r1Sq = (r + 1) ** 2;
  const rBSq = Math.max(r - bezelWidth, 0) ** 2;
  const wB = w - r * 2,
    hB = h - r * 2,
    S = profile.length;
  for (let y1 = 0; y1 < h; y1++) {
    for (let x1 = 0; x1 < w; x1++) {
      const x = x1 < r ? x1 - r : x1 >= w - r ? x1 - r - wB : 0;
      const y = y1 < r ? y1 - r : y1 >= h - r ? y1 - r - hB : 0;
      const dSq = x * x + y * y;
      if (dSq > r1Sq || dSq < rBSq) continue;
      const dist = Math.sqrt(dSq);
      const fromSide = r - dist;
      const op =
        dSq < rSq
          ? 1
          : 1 - (dist - Math.sqrt(rSq)) / (Math.sqrt(r1Sq) - Math.sqrt(rSq));
      if (op <= 0 || dist === 0) continue;
      const cos = x / dist,
        sin = y / dist;
      const bi = Math.min(((fromSide / bezelWidth) * S) | 0, S - 1);
      const disp = profile[bi] || 0;
      const dX = (-cos * disp) / maxDisp,
        dY = (-sin * disp) / maxDisp;
      const idx = (y1 * w + x1) * 4;
      d[idx] = (128 + dX * 127 * op + 0.5) | 0;
      d[idx + 1] = (128 + dY * 127 * op + 0.5) | 0;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

// highlight
function generateSpecularMap(
  w: number,
  h: number,
  radius: number,
  bezelWidth: number,
  angle = -Math.PI / 4,
): string {
  if (typeof window === "undefined") return "";
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  d.fill(0);
  const r = radius,
    rSq = r * r,
    r1Sq = (r + 1) ** 2;
  const rBSq = Math.max(r - bezelWidth, 0) ** 2;
  const wB = w - r * 2,
    hB = h - r * 2;
  const sv = [Math.cos(angle), Math.sin(angle)];
  for (let y1 = 0; y1 < h; y1++) {
    for (let x1 = 0; x1 < w; x1++) {
      const x = x1 < r ? x1 - r : x1 >= w - r ? x1 - r - wB : 0;
      const y = y1 < r ? y1 - r : y1 >= h - r ? y1 - r - hB : 0;
      const dSq = x * x + y * y;
      if (dSq > r1Sq || dSq < rBSq) continue;
      const dist = Math.sqrt(dSq);
      const fromSide = r - dist;
      const op =
        dSq < rSq
          ? 1
          : 1 - (dist - Math.sqrt(rSq)) / (Math.sqrt(r1Sq) - Math.sqrt(rSq));
      if (op <= 0 || dist === 0) continue;
      const cos = x / dist,
        sin = -y / dist;
      const dot = Math.abs(cos * sv[0] + sin * sv[1]);
      const edge = Math.sqrt(Math.max(0, 1 - (1 - fromSide) ** 2));
      const coeff = dot * edge;
      const alpha = (255 * Math.pow(coeff, 1.5) * op) | 0;
      const idx = (y1 * w + x1) * 4;
      d[idx] = 255;
      d[idx + 1] = 255;
      d[idx + 2] = 255;
      d[idx + 3] = alpha;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

const SCALE_RATIO = 1.0;
const SPEC_SAT = 4;

// refraction 0–100 → IOR [1,5] + glassThickness [10,200]
function refractionToParams(refraction: number): {
  ior: number;
  glassThickness: number;
} {
  const t = refraction / 100;
  return { ior: 1 + t * 4, glassThickness: 10 + t * 190 };
}

const GlassFilterSvgBase = ({
  filterId,
  width = 258,
  height = 104,
  borderRadius = 16,
  overLight = false,
  lightAngle = -Math.PI / 4,
  refraction = DEFAULT_GLASS_PARAMS.refraction,
  bezelWidth: bezelWidthProp = DEFAULT_GLASS_PARAMS.bezelWidth,
  blurAmt: blurAmtProp = DEFAULT_GLASS_PARAMS.blurAmt,
  specOpacity: specOpacityProp = DEFAULT_GLASS_PARAMS.specOpacity,
  dispersion = DEFAULT_GLASS_PARAMS.dispersion,
}: GlassFilterSvgProps) => {
  const { ior, glassThickness } = refractionToParams(refraction);

  const bezelWidthVal = bezelWidthProp;

  const { dispUrl, specUrl, scale } = useMemo(() => {
    const clampedBezel = Math.min(
      bezelWidthVal,
      borderRadius - 1,
      Math.min(width, height) / 2 - 1,
    );
    const profile = calculateRefractionProfile(
      glassThickness,
      clampedBezel,
      ior,
      128,
    );
    const maxDisp = Math.max(...Array.from(profile).map(Math.abs)) || 1;
    const dispUrl = generateDisplacementMap(
      width,
      height,
      borderRadius,
      clampedBezel,
      profile,
      maxDisp,
    );
    const specUrl = generateSpecularMap(
      width,
      height,
      borderRadius,
      clampedBezel * 2.5,
      lightAngle,
    );
    const scale = maxDisp * SCALE_RATIO;
    return { dispUrl, specUrl, scale };
  }, [
    width,
    height,
    borderRadius,
    lightAngle,
    ior,
    glassThickness,
    bezelWidthVal,
  ]);

  const blurAmt = overLight ? 1 : blurAmtProp;
  const specOpacity = overLight ? 0.8 : specOpacityProp;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="0"
      height="0"
      style={{ position: "absolute", overflow: "hidden" }}
      colorInterpolationFilters="sRGB"
    >
      <defs id="svg-defs">
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation={blurAmt}
            result="blurred_source"
          />
          <feImage
            href={dispUrl}
            x="0"
            y="0"
            width={width}
            height={height}
            result="disp_map"
          />
          {dispersion > 0 ? (
            <>
              {/* Isolate R, G, B channels */}
              <feColorMatrix
                in="blurred_source"
                type="matrix"
                values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="src_r"
              />
              <feColorMatrix
                in="blurred_source"
                type="matrix"
                values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="src_g"
              />
              <feColorMatrix
                in="blurred_source"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                result="src_b"
              />
              {/* Displace each channel with slightly different scale */}
              <feDisplacementMap
                in="src_r"
                in2="disp_map"
                scale={scale * (1 + (dispersion / 100) * 0.15)}
                xChannelSelector="R"
                yChannelSelector="G"
                result="disp_r"
              />
              <feDisplacementMap
                in="src_g"
                in2="disp_map"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
                result="disp_g"
              />
              <feDisplacementMap
                in="src_b"
                in2="disp_map"
                scale={scale * (1 - (dispersion / 100) * 0.15)}
                xChannelSelector="R"
                yChannelSelector="G"
                result="disp_b"
              />
              {/* Recombine channels by addition */}
              <feBlend
                in="disp_r"
                in2="disp_g"
                mode="screen"
                result="disp_rg"
              />
              <feBlend
                in="disp_rg"
                in2="disp_b"
                mode="screen"
                result="displaced"
              />
            </>
          ) : (
            <feDisplacementMap
              in="blurred_source"
              in2="disp_map"
              scale={scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
          )}
          <feColorMatrix
            in="displaced"
            type="saturate"
            values={String(SPEC_SAT)}
            result="displaced_sat"
          />
          <feImage
            href={specUrl}
            x="0"
            y="0"
            width={width}
            height={height}
            result="spec_layer"
          />
          <feComposite
            in="displaced_sat"
            in2="spec_layer"
            operator="in"
            result="spec_masked"
          />
          <feComponentTransfer in="spec_layer" result="spec_faded">
            <feFuncA type="linear" slope={specOpacity} />
          </feComponentTransfer>
          <feBlend
            in="spec_masked"
            in2="displaced"
            mode="normal"
            result="with_sat"
          />
          <feBlend in="spec_faded" in2="with_sat" mode="screen" />
        </filter>
      </defs>
    </svg>
  );
};

export default GlassFilterSvgBase;
