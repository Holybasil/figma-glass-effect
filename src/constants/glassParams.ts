export interface GlassParams {
  refraction: number;
  bezelWidth: number;
  blurAmt: number;
  specOpacity: number;
  dispersion: number;
}

export interface RainbowParams extends GlassParams {
  showLights: boolean;
}

export const DEFAULT_GLASS_PARAMS: GlassParams = {
  refraction: 50,
  bezelWidth: 20,
  blurAmt: 0.3,
  specOpacity: 0.65,
  dispersion: 0,
};

export const DEFAULT_RAINBOW_PARAMS: RainbowParams = {
  ...DEFAULT_GLASS_PARAMS,
  showLights: true,
};
