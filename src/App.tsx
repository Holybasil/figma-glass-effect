import { DndContext } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { useState } from "react";
import flowerImg from "./assets/flower.png";
import GlassCardWithSvgInnerShadow from "./components/GlassCardWithSvgInnerShadow";
import GlassCardWithCssInnerShadow from "./components/GlassCardWithCssInnerShadow";
import RainbowContainer from "./components/RainbowContainer";
import ControlPanel from "./components/ControlPanel";
import type { GlassParams, RainbowParams } from "./components/ControlPanel";
import {
  DEFAULT_GLASS_PARAMS,
  DEFAULT_RAINBOW_PARAMS,
} from "./constants/glassParams";
import DraggableWrapper from "./components/DraggableWrapper";

function App() {
  const [offsets, setOffsets] = useState<
    Record<string, { x: number; y: number }>
  >({
    "glass-card-with-svg-filter": { x: 0, y: 0 },
    "glass-card-with-css-highlight": { x: 0, y: 0 },
    "glass-card-with-css-highlight-rect": { x: 0, y: 0 },
    "glass-card-with-css-highlight-circle": { x: 0, y: 0 },
    "rainbow-container": { x: 0, y: 0 },
  });

  const [rectParams, setRectParams] =
    useState<GlassParams>(DEFAULT_GLASS_PARAMS);
  const [rainbowParams, setRainbowParams] = useState<RainbowParams>(
    DEFAULT_RAINBOW_PARAMS,
  );

  const handleDragEnd = (e: DragEndEvent) => {
    const id = String(e.active.id);
    setOffsets((prev) => ({
      ...prev,
      [id]: {
        x: (prev[id]?.x ?? 0) + (e.delta.x ?? 0),
        y: (prev[id]?.y ?? 0) + (e.delta.y ?? 0),
      },
    }));
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-[minmax(500px,1fr)_minmax(500px,1fr)] grid-rows-[minmax(250px,1fr)_minmax(250px,1fr)_minmax(250px,1fr)_minmax(250px,1fr)] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* Top-left: light purple */}
        <div
          style={{ backgroundColor: "#CCCCF2" }}
          className="col-start-1 row-start-1"
        />

        {/* Top-right: flower */}
        <div className="relative bg-white flex flex-col gap-4 justify-center items-center row-span-2">
          <h2 className="text-8xl">I am Yvaine</h2>
          <p className="text-gray-500 text-4xl">Good to see you!</p>
        </div>
        {/* Bottom-left: dark purple */}

        <div
          style={{ backgroundColor: "#1C0F36" }}
          className="relative col-start-1 row-start-2 row-end-5"
        >
          <ControlPanel
            label="🌈"
            className="absolute top-[calc(33.33%+14px)] right-3"
            params={rainbowParams}
            onChange={(p) => setRainbowParams((prev) => ({ ...prev, ...p }))}
            showLights={rainbowParams.showLights}
            onShowLightsChange={(v) =>
              setRainbowParams((prev) => ({ ...prev, showLights: v }))
            }
            maxDepth={123}
          />
        </div>

        {/* Bottom-right: flower */}
        <div
          className="relative row-span-2"
          style={{
            backgroundImage: `url(${flowerImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <ControlPanel
            label="🧊"
            className="absolute top-3 right-3"
            params={rectParams}
            onChange={setRectParams}
            maxDepth={79}
          />
        </div>

        <DraggableWrapper
          id="glass-card-with-svg-filter"
          offset={offsets["glass-card-with-svg-filter"]}
          left="25%"
          top="12.5%"
        >
          <GlassCardWithSvgInnerShadow
            className="w-50 h-12 text-center leading-12"
            overLight
          >
            With Svg Highlight
          </GlassCardWithSvgInnerShadow>
        </DraggableWrapper>

        <DraggableWrapper
          id="glass-card-with-css-highlight"
          offset={offsets["glass-card-with-css-highlight"]}
          left="25%"
          top="37.5%"
        >
          <GlassCardWithCssInnerShadow className="highlight-on-dark w-50 h-12 text-center leading-12">
            With CSS Highlight
          </GlassCardWithCssInnerShadow>
        </DraggableWrapper>

        <DraggableWrapper
          id="glass-card-with-css-highlight-circle"
          offset={offsets["glass-card-with-css-highlight-circle"]}
          left="75%"
          top="22%"
        >
          <GlassCardWithSvgInnerShadow
            className="w-60 h-60 rounded-[120px] no-highlight"
            refraction={18}
            depth={50}
            frost={DEFAULT_GLASS_PARAMS.frost}
            lightIntensity={DEFAULT_GLASS_PARAMS.lightIntensity}
            dispersion={60}
          />
        </DraggableWrapper>

        <DraggableWrapper
          id="glass-card-with-css-highlight-rect"
          offset={offsets["glass-card-with-css-highlight-rect"]}
          left="75%"
          top="72.5%"
        >
          <GlassCardWithSvgInnerShadow
            className="w-60 h-40 no-highlight"
            refraction={rectParams.refraction}
            depth={rectParams.depth}
            frost={rectParams.frost}
            lightIntensity={rectParams.lightIntensity}
            dispersion={rectParams.dispersion}
          />
        </DraggableWrapper>

        <DraggableWrapper
          id="rainbow-container"
          offset={offsets["rainbow-container"]}
          left="25%"
          top="70%"
        >
          <RainbowContainer
            refraction={rainbowParams.refraction}
            depth={rainbowParams.depth}
            frost={rainbowParams.frost}
            lightIntensity={rainbowParams.lightIntensity}
            dispersion={rainbowParams.dispersion}
            showLights={rainbowParams.showLights}
          />
        </DraggableWrapper>
      </div>
    </DndContext>
  );
}

export default App;
