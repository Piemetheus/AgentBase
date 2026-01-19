import type { CalculatorInput, CalculatorResult, NDFilter } from './types';

/**
 * Common ND filter presets
 */
export const ND_FILTERS: NDFilter[] = [
  { name: 'ND2', stops: 1, density: 0.3 },
  { name: 'ND4', stops: 2, density: 0.6 },
  { name: 'ND8', stops: 3, density: 0.9 },
  { name: 'ND16', stops: 4, density: 1.2 },
  { name: 'ND32', stops: 5, density: 1.5 },
  { name: 'ND64', stops: 6, density: 1.8 },
  { name: 'ND128', stops: 7, density: 2.1 },
  { name: 'ND256', stops: 8, density: 2.4 },
  { name: 'ND400', stops: 8.6, density: 2.6 },
  { name: 'ND500', stops: 9, density: 2.7 },
  { name: 'ND1000', stops: 10, density: 3.0 },
  { name: 'ND2000', stops: 11, density: 3.3 },
  { name: 'ND4000', stops: 12, density: 3.6 },
  { name: 'ND100000', stops: 16.6, density: 5.0 },
];

/**
 * Convert shutter speed in seconds to a formatted string
 */
export function formatShutterSpeed(seconds: number): string {
  if (seconds >= 1) {
    // For exposures 1 second or longer
    if (seconds >= 60) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = Math.round(seconds % 60);
      if (remainingSeconds === 0) {
        return `${minutes}m`;
      }
      return `${minutes}m ${remainingSeconds}s`;
    }
    return `${seconds.toFixed(1)}s`;
  }

  // For exposures less than 1 second, show as fraction
  const denominator = Math.round(1 / seconds);
  return `1/${denominator}`;
}

/**
 * Parse shutter speed string to seconds
 * Supports formats: "1/250", "2.5", "30s", "2m 30s"
 */
export function parseShutterSpeed(input: string): number {
  const trimmed = input.trim().toLowerCase();

  // Handle fraction format (e.g., "1/250")
  if (trimmed.includes('/')) {
    const [numerator, denominator] = trimmed.split('/').map(Number);
    return numerator / denominator;
  }

  // Handle minutes format (e.g., "2m 30s" or "2m")
  if (trimmed.includes('m')) {
    const parts = trimmed.split(/\s+/);
    let totalSeconds = 0;

    for (const part of parts) {
      if (part.includes('m')) {
        totalSeconds = totalSeconds + Number.parseFloat(part.replace('m', '')) * 60;
      } else if (part.includes('s')) {
        totalSeconds = totalSeconds + Number.parseFloat(part.replace('s', ''));
      }
    }

    return totalSeconds;
  }

  // Handle seconds format (e.g., "2.5s" or "30")
  const seconds = Number.parseFloat(trimmed.replace('s', ''));
  return seconds;
}

/**
 * Calculate new shutter speed based on ND filter
 * Formula: new_shutter_speed = original_shutter_speed * 2^(nd_stops)
 */
export function calculateLongExposure(input: CalculatorInput): CalculatorResult {
  const { shutterSpeed, ndStops } = input;

  // Calculate the multiplication factor based on stops
  const factor = 2 ** ndStops;

  // Calculate new shutter speed
  const newShutterSpeed = shutterSpeed * factor;

  return {
    originalShutterSpeed: shutterSpeed,
    newShutterSpeed,
    formattedOriginalShutter: formatShutterSpeed(shutterSpeed),
    formattedNewShutter: formatShutterSpeed(newShutterSpeed),
  };
}

/**
 * Convert f-stop to a formatted string
 */
export function formatAperture(aperture: number): string {
  return `f/${aperture}`;
}

/**
 * Parse aperture string to number
 * Supports formats: "2.8", "f/2.8", "f2.8"
 */
export function parseAperture(input: string): number {
  const trimmed = input.trim().toLowerCase();
  const cleaned = trimmed.replace(/^f\/?/, '');
  return Number.parseFloat(cleaned);
}
