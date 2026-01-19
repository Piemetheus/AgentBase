import { useState } from 'react';
import {
  ND_FILTERS,
  calculateLongExposure,
  formatShutterSpeed,
  parseShutterSpeed,
} from './calculator';
import type { CalculatorResult } from './types';
import './styles.css';

function App() {
  const [shutterSpeedInput, setShutterSpeedInput] = useState('1/250');
  const [iso, setIso] = useState('100');
  const [aperture, setAperture] = useState('8');
  const [selectedNDStops, setSelectedNDStops] = useState(10); // Default to ND1000
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    try {
      setError(null);

      const shutterSpeed = parseShutterSpeed(shutterSpeedInput);
      const isoValue = Number.parseInt(iso, 10);
      const apertureValue = Number.parseFloat(aperture);

      if (Number.isNaN(shutterSpeed) || shutterSpeed <= 0) {
        throw new Error('Invalid shutter speed');
      }
      if (Number.isNaN(isoValue) || isoValue <= 0) {
        throw new Error('Invalid ISO value');
      }
      if (Number.isNaN(apertureValue) || apertureValue <= 0) {
        throw new Error('Invalid aperture value');
      }

      const calculatedResult = calculateLongExposure({
        shutterSpeed,
        iso: isoValue,
        aperture: apertureValue,
        ndStops: selectedNDStops,
      });

      setResult(calculatedResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Calculation error');
      setResult(null);
    }
  };

  const handleNDFilterSelect = (stops: number) => {
    setSelectedNDStops(stops);
    setResult(null); // Clear result when changing ND filter
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>ND Filter Calculator</h1>
          <p className="subtitle">Calculate long exposure times with ND filters</p>
        </header>

        <div className="card">
          <h2>Camera Settings (Without ND Filter)</h2>

          <div className="input-group">
            <label htmlFor="shutter-speed">
              Shutter Speed
              <span className="hint">e.g., 1/250, 1/125, 2s</span>
            </label>
            <input
              id="shutter-speed"
              type="text"
              value={shutterSpeedInput}
              onChange={(e) => {
                setShutterSpeedInput(e.target.value);
                setResult(null);
              }}
              placeholder="1/250"
            />
          </div>

          <div className="input-row">
            <div className="input-group">
              <label htmlFor="iso">
                ISO
                <span className="hint">e.g., 100, 200, 400</span>
              </label>
              <input
                id="iso"
                type="number"
                value={iso}
                onChange={(e) => {
                  setIso(e.target.value);
                  setResult(null);
                }}
                placeholder="100"
                min="50"
                max="102400"
              />
            </div>

            <div className="input-group">
              <label htmlFor="aperture">
                Aperture (f-stop)
                <span className="hint">e.g., 2.8, 5.6, 11</span>
              </label>
              <input
                id="aperture"
                type="number"
                value={aperture}
                onChange={(e) => {
                  setAperture(e.target.value);
                  setResult(null);
                }}
                placeholder="8"
                min="1"
                max="64"
                step="0.1"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Select ND Filter</h2>
          <div className="nd-filters">
            {ND_FILTERS.map((filter) => {
              return (
                <button
                  type="button"
                  key={filter.name}
                  className={`nd-filter-btn ${selectedNDStops === filter.stops ? 'active' : ''}`}
                  onClick={() => handleNDFilterSelect(filter.stops)}
                >
                  <span className="filter-name">{filter.name}</span>
                  <span className="filter-stops">{filter.stops} stops</span>
                </button>
              );
            })}
          </div>

          <div className="custom-stops">
            <label htmlFor="custom-stops">
              Or enter custom stops:
              <input
                id="custom-stops"
                type="number"
                value={selectedNDStops}
                onChange={(e) => {
                  const value = Number.parseFloat(e.target.value);
                  if (!Number.isNaN(value)) {
                    handleNDFilterSelect(value);
                  }
                }}
                min="0"
                max="20"
                step="0.1"
              />
            </label>
          </div>
        </div>

        <button type="button" className="calculate-btn" onClick={handleCalculate}>
          Calculate Exposure
        </button>

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="result">
            <h2>Result</h2>
            <div className="result-content">
              <div className="result-row">
                <span className="result-label">Original Shutter Speed:</span>
                <span className="result-value">{result.formattedOriginalShutter}</span>
              </div>
              <div className="arrow">↓</div>
              <div className="result-row highlight">
                <span className="result-label">New Shutter Speed (with ND{selectedNDStops}):</span>
                <span className="result-value large">{result.formattedNewShutter}</span>
              </div>
              <div className="result-info">
                <p>
                  <strong>ISO:</strong> {iso} (unchanged)
                </p>
                <p>
                  <strong>Aperture:</strong> f/{aperture} (unchanged)
                </p>
                <p>
                  <strong>ND Filter:</strong> {selectedNDStops} stops
                </p>
              </div>
            </div>
          </div>
        )}

        <footer className="footer">
          <h3>How to use:</h3>
          <ol>
            <li>Set your camera to get a proper exposure without the ND filter</li>
            <li>Enter those camera settings above (shutter speed, ISO, f-stop)</li>
            <li>Select the ND filter you want to use</li>
            <li>Click "Calculate Exposure" to get the new shutter speed needed</li>
            <li>Use the calculated shutter speed with your ND filter attached</li>
          </ol>
        </footer>
      </div>
    </div>
  );
}

export default App;
