export interface CameraSettings {
  shutterSpeed: number; // in seconds
  iso: number;
  aperture: number; // f-stop value
}

export interface CalculatorInput extends CameraSettings {
  ndStops: number; // number of stops the ND filter reduces
}

export interface CalculatorResult {
  originalShutterSpeed: number;
  newShutterSpeed: number;
  formattedOriginalShutter: string;
  formattedNewShutter: string;
}

export interface NDFilter {
  name: string;
  stops: number;
  density: number;
}
