import { useId, useLayoutEffect, useRef, useState } from "react";
import GlassFilterSvgBase from "./GlassFilterSvgBase";
import { cn } from "../../lib/utils";
import ControlPanel from "../ControlPanel";

interface GlassCardWithCssInnerShadowProps {
  className?: string;
  children?: React.ReactNode;
  overLight?: boolean;
  style?: React.CSSProperties;
  lightAngle?: number;
  refraction?: number;
  bezelWidth?: number;
  blurAmt?: number;
  specOpacity?: number;
  dispersion?: number;
}

const GlassCardWithCssInnerShadow = ({
  className,
  children,
  overLight = false,
  style,
  lightAngle,
  refraction,
  bezelWidth,
  blurAmt,
  specOpacity,
  dispersion,
}: GlassCardWithCssInnerShadowProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const filterId = `liquid-glass-css-${rawId.replace(/:/g, "")}`;
  const [size, setSize] = useState({ width: 0, height: 0, borderRadius: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      const br = parseFloat(getComputedStyle(el).borderRadius) || 0;

      setSize({
        width: Math.round(width),
        height: Math.round(height),
        borderRadius: Math.round(br),
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div
        ref={ref}
        className={cn("figma-glass-css", className)}
        style={
          {
            "--glass-filter": `url(#${filterId})`,
            ...style,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
      {size.width > 0 && size.height > 0 && (
        <GlassFilterSvgBase
          filterId={filterId}
          width={size.width}
          height={size.height}
          borderRadius={size.borderRadius}
          overLight={overLight}
          lightAngle={lightAngle}
          refraction={refraction}
          bezelWidth={bezelWidth}
          blurAmt={blurAmt}
          specOpacity={specOpacity}
          dispersion={dispersion}
        />
      )}
    </>
  );
};

export default GlassCardWithCssInnerShadow;
