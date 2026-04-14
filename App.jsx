import { useState, useMemo, useEffect, useRef } from "react";

const COUNTRIES = {
  mexico: {
    name: "México",
    flag: "🇲🇽",
    currency: "MXN",
    rate: 17.30,
    minWage: 7500,
    avgMerchantVolume: { conservative: 8000, moderate: 20000, aggressive: 50000 },
    accent: "#00E896",
    accentRgb: "0,232,150",
    gradient: "linear-gradient(135deg, #00E896 0%, #00B4D8 100%)",
    bgGlow: "radial-gradient(ellipse at 30% 20%, rgba(0,232,150,0.08) 0%, transparent 60%)",
  },
  colombia: {
    name: "Colombia",
    flag: "🇨🇴",
    currency: "COP",
    rate: 3645,
    minWage: 1423500,
    avgMerchantVolume: { conservative: 6000, moderate: 15000, aggressive: 40000 },
    accent: "#FACC15",
    accentRgb: "250,204,21",
    gradient: "linear-gradient(135deg, #FACC15 0%, #F97316 100%)",
    bgGlow: "radial-gradient(ellipse at 70% 20%, rgba(250,204,21,0.07) 0%, transparent 60%)",
  },
};

const SCENARIOS = [
  { key: "conservative", label: "Conservative" },
  { key: "moderate", label: "Moderate" },
  { key: "aggressive", label: "Aggressive" },
];

function fmt(value, currency) {
  if (currency === "COP") {
    if (value >= 1_000_000_000) return (value / 1_000_000_000).toFixed(1) + "B";
    if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + "M";
    if (value >= 1_000) return Math.round(value / 1_000) + "K";
    return Math.round(value).toLocaleString();
  }
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(2) + "M";
  if (value >= 1_000) return (value / 1_000).toFixed(1) + "K";
  return Math.round(value).toLocaleString();
}

function fmtUSD(v) {
  if (v >= 1_000_000) return "$" + (v / 1_000_000).toFixed(2) + "M";
  if (v >= 1_000) return "$" + (v / 1_000).toFixed(1) + "K";
  return "$" + Math.round(v);
}

export default function App() {
  const [country, setCountry] = useState("mexico");
  const [merchants, setMerchants] = useState(15);
  const [scenario, setScenario] = useState("moderate");

  const c = COUNTRIES[country];

  const calc = useMemo(() => {
    const avgVol = c.avgMerchantVolume[scenario];
    const monthlyVolumeUSD = merchants * avgVol;
    const monthlyEarnUSD = monthlyVolumeUSD * 0.0015;
    const annualEarnUSD = monthlyEarnUSD * 12;
    const monthlyEarnLocal = monthlyEarnUSD * c.rate;
    const annualEarnLocal = annualEarnUSD * c.rate;
    const bountyLocal = 1900 * c.rate;
    const firstYearLocal = annualEarnLocal + bountyLocal;
    const minWageMultiple = monthlyEarnLocal / c.minWage;
    return { avgVol, monthlyVolumeUSD, monthlyEarnUSD, annualEarnUSD, monthlyEarnLocal, annualEarnLocal, bountyLocal, firstYearLocal, minWageMultiple };
  }, [country, merchants, scenario, c]);

  const sliderPercent = ((merchants - 1) / 99) * 100;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#060a0f",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient background */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        background: c.bgGlow,
        transition: "background 0.8s ease",
      }} />
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse at 50% 110%, rgba(255,255,255,0.015) 0%, transparent 50%)",
      }} />
      {/* Grain overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", opacity: 0.3,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
      }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=DM+Mono:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .wrap {
          position: relative; z-index: 1;
          max-width: 460px; margin: 0 auto;
          padding: 40px 20px 56px;
          font-family: 'DM Sans', -apple-system, sans-serif;
          color: #c8d6e5;
          opacity: 0; transform: translateY(16px);
          animation: rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
        }
        @keyframes rise {
          to { opacity: 1; transform: translateY(0); }
        }

        .glass {
          background: rgba(255,255,255,0.022);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.045);
          border-radius: 18px;
          transition: border-color 0.4s ease, background 0.4s ease;
        }
        .glass:hover {
          border-color: rgba(255,255,255,0.07);
        }

        .country-pill {
          flex: 1;
          padding: 18px 12px 14px;
          border: none;
          border-radius: 14px;
          background: transparent;
          color: #3a4a5a;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          text-align: center;
          position: relative;
        }
        .country-pill::after {
          content: '';
          position: absolute; bottom: 6px; left: 50%; transform: translateX(-50%);
          width: 0; height: 2px;
          border-radius: 1px;
          background: var(--ac);
          transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .country-pill:hover { color: #5a6a7a; }
        .country-pill.on {
          color: #e8eef4;
          background: rgba(255,255,255,0.03);
        }
        .country-pill.on::after { width: 24px; }

        .sc-chip {
          padding: 7px 18px;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 100px;
          background: transparent;
          color: #3a4a5a;
          cursor: pointer;
          transition: all 0.25s ease;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 500;
        }
        .sc-chip:hover { border-color: rgba(255,255,255,0.1); color: #5a6a7a; }
        .sc-chip.on {
          border-color: rgba(var(--ac-rgb), 0.35);
          color: var(--ac);
          background: rgba(var(--ac-rgb), 0.05);
        }

        .slider-wrap { position: relative; padding: 0 2px; }
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 3px;
          border-radius: 2px;
          background: rgba(255,255,255,0.05);
          outline: none;
          cursor: pointer;
          position: relative;
          z-index: 2;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 24px; height: 24px;
          border-radius: 50%;
          background: #0c1118;
          border: 2.5px solid var(--ac);
          box-shadow: 0 0 16px rgba(var(--ac-rgb), 0.3), 0 0 48px rgba(var(--ac-rgb), 0.08);
          transition: box-shadow 0.25s ease, transform 0.15s ease;
        }
        input[type="range"]:active::-webkit-slider-thumb {
          transform: scale(1.1);
          box-shadow: 0 0 24px rgba(var(--ac-rgb), 0.5), 0 0 64px rgba(var(--ac-rgb), 0.12);
        }
        input[type="range"]::-moz-range-thumb {
          width: 24px; height: 24px;
          border-radius: 50%;
          background: #0c1118;
          border: 2.5px solid var(--ac);
          box-shadow: 0 0 16px rgba(var(--ac-rgb), 0.3);
          cursor: pointer;
        }
        .slider-fill {
          position: absolute;
          top: 50%; left: 2px;
          height: 3px;
          border-radius: 2px;
          background: var(--gradient);
          transform: translateY(-50%);
          pointer-events: none;
          z-index: 1;
          opacity: 0.7;
        }

        .mono {
          font-family: 'DM Mono', monospace;
          font-weight: 400;
          letter-spacing: -0.5px;
        }

        .sep {
          height: 1px;
          background: rgba(255,255,255,0.035);
          margin: 0;
        }

        .row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 0;
        }

        .bar-track {
          width: 100%;
          height: 5px;
          background: rgba(255,255,255,0.035);
          border-radius: 3px;
          overflow: hidden;
        }
        .bar-fill {
          height: 100%;
          border-radius: 3px;
          background: var(--gradient);
          transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>

      <div className="wrap" style={{ "--ac": c.accent, "--ac-rgb": c.accentRgb, "--gradient": c.gradient }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "5px 14px",
            borderRadius: 100,
            border: `1px solid rgba(${c.accentRgb}, 0.15)`,
            background: `rgba(${c.accentRgb}, 0.04)`,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 1.8,
            color: c.accent,
            textTransform: "uppercase",
            marginBottom: 20,
            transition: "all 0.5s ease",
          }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: c.accent, opacity: 0.8 }} />
            P2P.me
          </div>
          <h1 style={{
            fontSize: 26,
            fontWeight: 700,
            color: "#edf2f7",
            lineHeight: 1.25,
            letterSpacing: -0.8,
          }}>Circle Admin Earnings</h1>
          <p style={{ fontSize: 13, color: "#3a4a5a", marginTop: 10, lineHeight: 1.6 }}>
            Earn 0.15% on all circle volume, passively.<br />
            Plus up to $1,900 in milestone bounties.
          </p>
        </div>

        {/* Country */}
        <div className="glass" style={{ display: "flex", gap: 4, padding: 5, marginBottom: 16 }}>
          {Object.entries(COUNTRIES).map(([key, val]) => (
            <button key={key} className={`country-pill ${country === key ? "on" : ""}`} onClick={() => setCountry(key)}>
              <span style={{ fontSize: 26, display: "block", marginBottom: 6 }}>{val.flag}</span>
              {val.name}
            </button>
          ))}
        </div>

        {/* Scenario */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24 }}>
          {SCENARIOS.map(s => (
            <button key={s.key} className={`sc-chip ${scenario === s.key ? "on" : ""}`} onClick={() => setScenario(s.key)}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Merchants */}
        <div className="glass" style={{ padding: "24px 24px 18px", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 22 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#4a5568", letterSpacing: 0.8 }}>MERCHANTS</div>
              <div style={{ fontSize: 11, color: "#2a3444", marginTop: 3 }}>
                {fmtUSD(calc.avgVol)}/mo avg. each
              </div>
            </div>
            <div className="mono" style={{
              fontSize: 52, lineHeight: 1, letterSpacing: -3,
              color: c.accent,
              textShadow: `0 0 50px rgba(${c.accentRgb}, 0.25)`,
              transition: "all 0.4s ease",
            }}>
              {merchants}
            </div>
          </div>
          <div className="slider-wrap">
            <div className="slider-fill" style={{ width: `calc(${sliderPercent}% - ${sliderPercent * 0.24}px)` }} />
            <input type="range" min={1} max={100} value={merchants} onChange={e => setMerchants(+e.target.value)} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 9, color: "#1e2838", fontFamily: "'DM Mono', monospace" }}>
            <span>1</span><span>25</span><span>50</span><span>75</span><span>100</span>
          </div>
        </div>

        {/* Volume */}
        <div className="glass" style={{ padding: "18px 24px", marginBottom: 16, textAlign: "center" }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: "#3a4a5a", letterSpacing: 1.2 }}>MONTHLY CIRCLE VOLUME</div>
          <div className="mono" style={{ fontSize: 30, color: "#dce4ec", marginTop: 4 }}>
            {fmtUSD(calc.monthlyVolumeUSD)}
          </div>
        </div>

        {/* Earnings */}
        <div className="glass" style={{
          padding: "28px 24px 24px",
          marginBottom: 16,
          borderColor: `rgba(${c.accentRgb}, 0.08)`,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -80, right: -80,
            width: 200, height: 200, borderRadius: "50%",
            background: `radial-gradient(circle, rgba(${c.accentRgb}, 0.045) 0%, transparent 70%)`,
            pointerEvents: "none", transition: "background 0.5s ease",
          }} />

          <div style={{ position: "relative" }}>
            <div style={{
              fontSize: 10, fontWeight: 700, letterSpacing: 2,
              color: c.accent, textTransform: "uppercase",
              marginBottom: 18, transition: "color 0.4s ease",
            }}>YOUR EARNINGS</div>

            <div className="row">
              <span style={{ fontSize: 13, color: "#4a5568" }}>Monthly passive</span>
              <div style={{ textAlign: "right" }}>
                <span className="mono" style={{ fontSize: 17, color: "#b8c8d8" }}>
                  {c.currency} {fmt(calc.monthlyEarnLocal, c.currency)}
                </span>
                <div style={{ fontSize: 10, color: "#2a3444", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>{fmtUSD(calc.monthlyEarnUSD)}</div>
              </div>
            </div>

            <div className="sep" />

            <div className="row">
              <span style={{ fontSize: 13, color: "#4a5568" }}>Annual passive</span>
              <span className="mono" style={{ fontSize: 21, color: "#dce4ec" }}>
                {c.currency} {fmt(calc.annualEarnLocal, c.currency)}
              </span>
            </div>

            <div className="sep" />

            <div className="row">
              <span style={{ fontSize: 13, color: "#4a5568" }}>Milestone bounties</span>
              <div style={{ textAlign: "right" }}>
                <span className="mono" style={{ fontSize: 15, color: "#6a7a8a" }}>
                  {c.currency} {fmt(calc.bountyLocal, c.currency)}
                </span>
                <div style={{ fontSize: 10, color: "#2a3444", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>$1,900</div>
              </div>
            </div>

            {/* Accent divider */}
            <div style={{
              height: 1, margin: "20px 0",
              background: `linear-gradient(90deg, transparent, rgba(${c.accentRgb}, 0.2), transparent)`,
            }} />

            {/* Hero number */}
            <div style={{ textAlign: "center", padding: "4px 0" }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "#3a4a5a", textTransform: "uppercase", marginBottom: 12 }}>
                FIRST-YEAR TOTAL
              </div>
              <div className="mono" style={{
                fontSize: 42, lineHeight: 1,
                background: c.gradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: `drop-shadow(0 4px 30px rgba(${c.accentRgb}, 0.2))`,
                transition: "filter 0.4s ease",
              }}>
                {c.currency} {fmt(calc.firstYearLocal, c.currency)}
              </div>
              <div style={{ fontSize: 12, color: "#2a3444", marginTop: 8, fontFamily: "'DM Mono', monospace" }}>
                {fmtUSD(calc.annualEarnUSD + 1900)} USD
              </div>
            </div>
          </div>
        </div>

        {/* Min Wage */}
        <div className="glass" style={{ padding: "22px 24px 18px", marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#3a4a5a", letterSpacing: 0.8 }}>VS. MIN WAGE</div>
              <div style={{ fontSize: 10, color: "#222e3a", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>
                {c.currency} {c.minWage.toLocaleString()}/mo
              </div>
            </div>
            <div className="mono" style={{
              fontSize: 38, lineHeight: 1, letterSpacing: -1,
              color: calc.minWageMultiple >= 1 ? c.accent : "#ef4444",
              transition: "color 0.3s ease",
            }}>
              {calc.minWageMultiple.toFixed(1)}x
            </div>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${Math.min(calc.minWageMultiple / 6 * 100, 100)}%` }} />
          </div>
          <div style={{
            display: "flex", justifyContent: "space-between",
            marginTop: 8, fontSize: 9, color: "#1a2430",
            fontFamily: "'DM Mono', monospace",
          }}>
            <span>0x</span><span>1x</span><span>2x</span><span>3x</span><span>4x</span><span>5x</span><span>6x+</span>
          </div>
        </div>

        {/* Footer */}
        <p style={{
          textAlign: "center", fontSize: 10, color: "#1a2430",
          lineHeight: 1.7, padding: "0 16px",
          fontFamily: "'DM Mono', monospace",
        }}>
          Projections based on estimated avg. merchant volume.<br />
          Exchange rates approximate. April 2026.
        </p>
      </div>
    </div>
  );
}
