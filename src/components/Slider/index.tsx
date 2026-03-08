import { Slider as BaseSlider } from "@base-ui/react";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}

const Slider = ({ label, value, min, max, step, onChange }: SliderProps) => {
  return (
    <div className="flex items-center gap-3">
      <BaseSlider.Root
        value={value}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
        className="relative flex h-4 w-full items-center hover:cursor-pointer"
      >
        <BaseSlider.Label className="w-24 shrink-0 text-xs text-white/70">
          {label}
        </BaseSlider.Label>
        <BaseSlider.Control className="flex h-4 w-full touch-none items-center select-none">
          <BaseSlider.Track className="h-1 w-full grow rounded-sm bg-white/20">
            <BaseSlider.Indicator className="h-full rounded-sm bg-white/70" />
            <BaseSlider.Thumb className="h-3.5 w-3.5 rounded-full bg-white shadow focus:outline-none" />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
      <span className="w-10 shrink-0 text-right text-xs tabular-nums text-white/50">
        {Number.isInteger(step) ? value.toFixed(0) : value.toFixed(2)}
      </span>
    </div>
  );
};

export default Slider;
