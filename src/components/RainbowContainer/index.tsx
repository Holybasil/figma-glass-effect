import GlassCardWithCssInnerShadow from "../GlassCardWithCssInnerShadow";

export interface RainbowGlassParams {
  refraction?: number;
  bezelWidth?: number;
  blurAmt?: number;
  specOpacity?: number;
  dispersion?: number;
  showLights?: boolean;
}

// Arch data from Figma metadata (positions relative to container)

const ARCHES = [
  { x: 0, width: 472, height: 727, top: 0 },
  { x: 35, width: 402, height: 673, top: 34 },
  { x: 73, width: 327, height: 681, top: 76 },
  { x: 112, width: 249, height: 313, top: 113 },
];

const INNER_ARCH = { x: 149, width: 174, height: 274, top: 150 };

const RainbowContainer = ({
  refraction,
  bezelWidth,
  blurAmt,
  specOpacity,
  dispersion,
  showLights = true,
}: RainbowGlassParams = {}) => {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: 472,
        height: 237,
      }}
    >
      {/* Gradient lights */}
      {showLights && <svg
        className="absolute rotate-17"
        style={{
          left: 0,
          top: 104,
          transformOrigin: "center center",
        }}
        width="267"
        height="201"
        viewBox="0 0 359 270"
        fill="none"
      >
        <g filter="url(#filter0_f_3463_5127)">
          <path
            d="M63.7398 52.3994L306.186 190.828L174.923 217.168L52.3996 190.828L63.7398 52.3994Z"
            fill="url(#paint0_linear_3463_5127)"
          />
        </g>
        <defs>
          <filter
            id="filter0_f_3463_5127"
            x="1.52588e-05"
            y="-0.000167847"
            width="358.585"
            height="269.568"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="28"
              result="effect1_foregroundBlur_3463_5127"
            />
          </filter>
          <linearGradient
            id="paint0_linear_3463_5127"
            x1="36.906"
            y1="129.144"
            x2="181.315"
            y2="163.066"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              stopColor="#FFC756"
              style={
                {
                  stopColor: "color(display-p3 1.0000 0.7791 0.3373)",
                  stopOpacity: 0.7,
                } as React.CSSProperties
              }
            />
            <stop
              offset="0.225962"
              stopColor="#FFA056"
              style={
                {
                  stopColor: "color(display-p3 1.0000 0.6275 0.3373)",
                  stopOpacity: 0.7,
                } as React.CSSProperties
              }
            />
            <stop
              offset="0.620192"
              stopColor="#C7D728"
              style={
                {
                  stopColor: "color(display-p3 0.7808 0.8422 0.1564)",
                  stopOpacity: 0.7,
                } as React.CSSProperties
              }
            />
            <stop
              offset="1"
              stopColor="#428C84"
              style={
                {
                  stopColor: "color(display-p3 0.2588 0.5490 0.5176)",
                  stopOpacity: 0.7,
                } as React.CSSProperties
              }
            />
          </linearGradient>
        </defs>
      </svg>}

      {showLights && <svg
        className="absolute -rotate-24"
        style={{
          left: 205,
          transformOrigin: "center center",
          top: 75,
        }}
        width="254"
        height="238"
        viewBox="0 0 327 306"
        fill="none"
      >
        <g filter="url(#filter0_f_3463_5128)">
          <path
            d="M273.729 52.3994L52.3996 235.798L145.52 252.753L273.729 252.753L273.729 52.3994Z"
            fill="url(#grad-right)"
          />
        </g>
        <defs>
          <filter
            id="filter0_f_3463_5128"
            x="0"
            y="0"
            width="326.129"
            height="305.153"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="46"
              result="effect1_foregroundBlur_3463_5128"
            />
          </filter>
          <linearGradient
            id="grad-right"
            x1="283.537"
            y1="164.729"
            x2="139.128"
            y2="198.651"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#33B1EA" />
            <stop offset="0.226" stopColor="#9973E2" />
            <stop offset="0.524" stopColor="#E96890" />
            <stop offset="0.832" stopColor="#EC5A67" />
          </linearGradient>
        </defs>
      </svg>}

      {/* Glass arches */}
      {ARCHES.map((arch, i) => (
        <GlassCardWithCssInnerShadow
          key={i}
          className="on-dark absolute"
          lightAngle={Math.PI / 2}
          refraction={refraction}
          bezelWidth={bezelWidth}
          blurAmt={blurAmt}
          specOpacity={specOpacity}
          dispersion={dispersion}
          style={{
            width: arch.width,
            height: arch.height,
            left: arch.x,
            top: arch.top,
            borderRadius: arch.width / 2,
          }}
        />
      ))}

      {/* Innermost arch — solid background fill */}
      <div
        className="absolute"
        style={{
          width: INNER_ARCH.width,
          height: INNER_ARCH.height,
          left: INNER_ARCH.x,
          top: INNER_ARCH.top,
          borderRadius: INNER_ARCH.width / 2,
          backgroundColor: "transparent",
        }}
      />
    </div>
  );
};

export default RainbowContainer;
