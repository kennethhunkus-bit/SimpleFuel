import React, { useState, useCallback } from 'react';
import './App.css';

function fmtHrs(h) {
  const hrs = Math.floor(h);
  let min = Math.round((h - hrs) * 60);
  if (min === 60) return (hrs + 1) + ':00';
  return hrs + ':' + (min < 10 ? '0' : '') + min;
}

function NumInput({ id, label, value, onChange, unit, step = 1 }) {
  return (
    <div className="frow">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step={step}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      <span className="funit">{unit}</span>
    </div>
  );
}

export default function App() {
  const [fuel,    setFuel]    = useState(5800);
  const [burn,    setBurn]    = useState(980);
  const [reserve, setReserve] = useState(600);
  const [tas,     setTas]     = useState(240);
  const [alt,     setAlt]     = useState(25000);
  const [wind,    setWindVal] = useState(25);
  const [windMode, setWindMode] = useState('hw');

  const f = v => parseFloat(v) || 0;

  const fuelN    = f(fuel);
  const burnN    = f(burn) || 1;
  const reserveN = f(reserve);
  const tasN     = f(tas) || 1;
  const windN    = f(wind);

  const wc      = windMode === 'hw' ? -windN : windMode === 'tw' ? windN : 0;
  const gs      = Math.max(tasN + wc, 1);
  const usable  = Math.max(fuelN - reserveN, 0);
  const endur   = usable / burnN;
  const range   = Math.round(endur * gs);
  const resMin  = Math.round((reserveN / burnN) * 60);
  const pctRes  = fuelN > 0 ? Math.min(reserveN / fuelN * 100, 100) : 0;
  const pctUse  = fuelN > 0 ? Math.min(usable   / fuelN * 100, 100) : 0;

  const gaugeColor = fuelN <= reserveN ? '#fc8181' : endur < 0.5 ? '#f6ad55' : '#63b3ed';
  const windDesc   = windMode === 'calm' ? 'calm' : windMode === 'hw' ? `${windN} kt HW` : `${windN} kt TW`;

  const windBtn = useCallback((mode) => (
    <button
      className={'wbtn' + (windMode === mode ? ' on' : '')}
      onClick={() => setWindMode(mode)}
    >
      {mode === 'hw' ? 'Headwind' : mode === 'calm' ? 'Calm' : 'Tailwind'}
    </button>
  ), [windMode]);

  return (
    <div className="app">

      <header className="hdr">
        <div className="hdr-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
          </svg>
        </div>
        <div>
          <h1>FUEL PLANNER</h1>
          <p>Range &amp; Endurance Calculator</p>
        </div>
      </header>

      <div className="results">
        <div className="metric">
          <span>Usable Fuel</span>
          <div className="val">{Math.round(usable).toLocaleString()}</div>
          <div className="unit">pounds</div>
        </div>
        <div className="metric">
          <span>Ground Speed</span>
          <div className="val">{Math.round(gs)}</div>
          <div className="unit">knots GS</div>
        </div>
        <div className="metric">
          <span>Endurance</span>
          <div className="val">{fmtHrs(endur)}</div>
          <div className="unit">hrs : min</div>
        </div>
        <div className="metric">
          <span>Max Range</span>
          <div className="val">{range.toLocaleString()}</div>
          <div className="unit">nautical miles</div>
        </div>
      </div>

      <div className="gauge-card">
        <div className="gauge-hdr">
          <span>Fuel Allocation</span>
          <span>reserve · usable</span>
        </div>
        <div className="gauge-track">
          <div className="g-res" style={{ width: pctRes.toFixed(1) + '%' }} />
          <div className="g-use" style={{
            left: pctRes.toFixed(1) + '%',
            width: pctUse.toFixed(1) + '%',
            background: gaugeColor,
            opacity: fuelN <= reserveN ? 0.5 : 0.75,
          }} />
        </div>
        <div className="gauge-ticks">
          <span>0</span>
          <span>{Math.round(reserveN).toLocaleString()} lb</span>
          <span>{Math.round(fuelN).toLocaleString()} lb</span>
        </div>
      </div>

      <section className="sec">
        <div className="sec-title">Fuel</div>
        <div className="fields">
          <NumInput id="fuel"    label="On Board"    value={fuel}    onChange={setFuel}    unit="lb"    step={10} />
          <NumInput id="burn"    label="Fuel Burn"   value={burn}    onChange={setBurn}    unit="lb/hr" step={10} />
          <NumInput id="reserve" label="Min. Landing" value={reserve} onChange={setReserve} unit="lb"    step={10} />
        </div>
      </section>

      <section className="sec">
        <div className="sec-title">Performance</div>
        <div className="fields">
          <NumInput id="tas" label="True Airspeed" value={tas} onChange={setTas} unit="kt TAS" step={1} />
          <NumInput id="alt" label="Altitude"      value={alt} onChange={setAlt} unit="ft MSL" step={500} />
        </div>
      </section>

      <section className="sec">
        <div className="sec-title">Wind</div>
        <div className="wtog">
          {windBtn('hw')}
          {windBtn('calm')}
          {windBtn('tw')}
        </div>
        {windMode !== 'calm' && (
          <div className="fields">
            <NumInput id="wind" label="Wind Component" value={wind} onChange={setWindVal} unit="knots" step={1} />
          </div>
        )}
      </section>

      <div className="breakdown">
        <div className="bd-title">Calculation Breakdown</div>
        <div className="brow"><span className="bl">Usable fuel</span><span className="bv">{Math.round(usable).toLocaleString()} lb</span></div>
        <div className="brow"><span className="bl">Endurance</span><span className="bv">{fmtHrs(endur)} ({Math.round(endur * 60)} min)</span></div>
        <div className="brow"><span className="bl">Ground speed</span><span className="bv">{Math.round(gs)} kt ({windDesc})</span></div>
        <div className="brow"><span className="bl">Max range</span><span className="bv">{range.toLocaleString()} nm</span></div>
        <div className="brow"><span className="bl">Reserve covers</span><span className="bv">{resMin} min</span></div>
      </div>

    </div>
  );
}
