export interface GlassParams {
  refraction: number;
  depth: number;
  frost: number;
  lightIntensity: number;
  dispersion: number;
}

export interface RainbowParams extends GlassParams {
  showLights: boolean;
}

export const DEFAULT_GLASS_PARAMS: GlassParams = {
  refraction: 50,
  depth: 20,
  frost: 0.3,
  lightIntensity: 0.65,
  dispersion: 0,
};

export const DEFAULT_RAINBOW_PARAMS: RainbowParams = {
  ...DEFAULT_GLASS_PARAMS,
  showLights: true,
};
