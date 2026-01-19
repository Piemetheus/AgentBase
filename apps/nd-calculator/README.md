# ND Filter Calculator

A web application for calculating long exposure times when using Neutral Density (ND) filters.

## Features

- Calculate adjusted shutter speed based on ND filter strength
- Support for common ND filters (ND2 through ND100000)
- Custom ND filter stops input
- Clean, modern UI with gradient design
- Mobile responsive

## How to Use

1. Set your camera to get a proper exposure without the ND filter
2. Enter those camera settings:
   - Shutter speed (e.g., 1/250, 1/125, 2s)
   - ISO (e.g., 100, 200, 400)
   - Aperture/f-stop (e.g., 2.8, 5.6, 11)
3. Select the ND filter you want to use
4. Click "Calculate Exposure" to get the new shutter speed needed
5. Use the calculated shutter speed with your ND filter attached

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## How ND Filters Work

ND (Neutral Density) filters reduce the amount of light entering your camera by a specific number of "stops":

- Each stop reduces light by half (or doubles exposure time)
- ND8 = 3 stops (8x longer exposure)
- ND64 = 6 stops (64x longer exposure)
- ND1000 = 10 stops (1000x longer exposure)

Formula: `new_shutter_speed = original_shutter_speed × 2^(nd_stops)`

## Example

- Original settings: 1/250s, ISO 100, f/8
- ND filter: ND1000 (10 stops)
- Calculated result: 4s shutter speed

## Technology Stack

- React 18
- TypeScript
- Vite
- CSS3 (with gradients and modern styling)
