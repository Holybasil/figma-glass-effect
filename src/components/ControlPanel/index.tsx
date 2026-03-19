import { Popover, Switch } from "@base-ui/react";
import { Settings2 } from "lucide-react";
import Slider from "../Slider";
import { cn } from "../../lib/utils";
import type { GlassParams, RainbowParams } from "../../constants/glassParams";

export type { GlassParams, RainbowParams };

interface ControlPanelProps {
  params: GlassParams;
  onChange: (params: GlassParams) => void;
  showLights?: boolean;
  onShowLightsChange?: (v: boolean) => void;
  className?: string;

  label?: React.ReactNode;
  maxDepth?: number;
}

const ControlPanel = ({
  params,
  onChange,
  showLights,
  onShowLightsChange,
  className,
  label,
  maxDepth = 100,
}: ControlPanelProps) => {
  const isRainbow = showLights !== undefined;

  return (
    <Popover.Root>
      <Popover.Trigger
        className={cn(
          "absolute z-50 flex gap-1 py-1 px-2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm duration-150 hover:bg-white/25  focus:outline-none",
          className,
        )}
        aria-label="Glass settings"
      >
        {label} <Settings2 size={13} />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={8}>
          <Popover.Popup className="z-50 min-w-64 rounded-xl border border-white/10 bg-black/60 p-4 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-3">
              <p className="mb-1 text-xs font-medium tracking-wide text-white/50 uppercase">
                Glass
              </p>
              <Slider
                label="Refraction"
                value={params.refraction}
                min={0}
                max={100}
                step={1}
                onChange={(v) => onChange({ ...params, refraction: v })}
              />
              <Slider
                label="Depth"
                value={params.depth}
                min={5}
                max={maxDepth}
                step={1}
                onChange={(v) => onChange({ ...params, depth: v })}
              />
              <Slider
                label="Frost"
                value={params.frost}
                min={0}
                max={5}
                step={0.05}
                onChange={(v) => onChange({ ...params, frost: v })}
              />
              <Slider
                label="Light Intensity"
                value={params.lightIntensity}
                min={0}
                max={1}
                step={0.01}
                onChange={(v) => onChange({ ...params, lightIntensity: v })}
              />
              <Slider
                label="Dispersion"
                value={params.dispersion}
                min={0}
                max={100}
                step={1}
                onChange={(v) => onChange({ ...params, dispersion: v })}
              />

              {isRainbow && (
                <>
                  <div className="my-1 h-px bg-white/10" />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/70">Show Lights</span>
                    <Switch.Root
                      checked={showLights}
                      onCheckedChange={onShowLightsChange}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="relative inline-flex h-5 w-9 cursor-pointer items-center rounded-full border-2 border-transparent bg-white/20 transition-colors duration-150 data-checked:bg-white/60 focus:outline-none"
                    >
                      <Switch.Thumb className="pointer-events-none block h-4 w-4 translate-x-0 rounded-full bg-white shadow transition-transform duration-150 data-checked:translate-x-4" />
                    </Switch.Root>
                  </div>
                </>
              )}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default ControlPanel;
