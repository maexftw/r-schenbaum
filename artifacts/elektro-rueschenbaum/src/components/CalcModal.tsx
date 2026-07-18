import React, { useState } from "react";
import { X } from "lucide-react";

interface CalcModalProps {
  type: "wallbox" | "pv" | null;
  onClose: () => void;
}

export function CalcModal({ type, onClose }: CalcModalProps) {
  const [kmYear, setKmYear] = useState(15000);
  const [chargePrice, setChargePrice] = useState(0.35);
  const [wallboxKw, setWallboxKw] = useState(11);

  const [roofArea, setRoofArea] = useState(50);
  const [orientationFactor, setOrientationFactor] = useState(1.0);
  const [hasBattery, setHasBattery] = useState(true);

  if (!type) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Wallbox calculation
  const benzinerCosts = kmYear * (7 / 100) * 1.75;
  const evCosts = kmYear * (18 / 100) * chargePrice;
  const wallboxSavings = Math.max(0, benzinerCosts - evCosts);
  const chargeTime = 60 / wallboxKw;
  const chargeTimeHours = Math.floor(chargeTime);
  const chargeTimeMins = Math.round((chargeTime - chargeTimeHours) * 60);

  // PV calculation
  const kwp = Math.floor(roofArea / 5);
  const annualYield = kwp * 950 * orientationFactor;
  const eigenverbrauch = hasBattery ? 0.6 : 0.3;
  const pvSavings = (eigenverbrauch * annualYield * 0.35) + ((1 - eigenverbrauch) * annualYield * 0.08);
  const co2Savings = annualYield * 0.4;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={handleBackdropClick}
    >
      <div className="bg-card border border-border shadow-2xl rounded-2xl w-full max-w-2xl overflow-hidden relative animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {type === "wallbox" && (
          <div className="p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">Wallbox-Rechner</h2>
            
            <div className="space-y-6">
              <div>
                <label className="flex justify-between text-sm font-medium mb-2">
                  <span>Fahrleistung pro Jahr</span>
                  <span className="text-primary">{kmYear.toLocaleString("de-DE")} km</span>
                </label>
                <input 
                  type="range" min={5000} max={40000} step={1000} value={kmYear}
                  onChange={(e) => setKmYear(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Ladestrom-Tarif</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { label: "Netzstrom", price: 0.35 },
                    { label: "Mix mit PV", price: 0.22 },
                    { label: "Eigene PV", price: 0.10 }
                  ].map(option => (
                    <button
                      key={option.label}
                      onClick={() => setChargePrice(option.price)}
                      className={`py-2 px-3 rounded-lg border text-sm transition-colors ${chargePrice === option.price ? 'bg-primary/20 border-primary text-primary' : 'border-border bg-background hover:border-primary/50'}`}
                    >
                      {option.label}<br/><span className="text-xs opacity-70">{option.price.toFixed(2)} €/kWh</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Wallbox-Leistung</label>
                <div className="flex gap-3">
                  {[11, 22].map(kw => (
                    <button
                      key={kw}
                      onClick={() => setWallboxKw(kw)}
                      className={`flex-1 py-2 px-3 rounded-lg border text-sm transition-colors ${wallboxKw === kw ? 'bg-primary/20 border-primary text-primary' : 'border-border bg-background hover:border-primary/50'}`}
                    >
                      {kw} kW
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 bg-background p-6 rounded-xl border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Jährliche Ersparnis vs. Benziner</p>
                  <p className="text-3xl font-heading font-bold text-green-500">~ {wallboxSavings.toLocaleString("de-DE", { maximumFractionDigits: 0 })} €</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Ladezeit (60 kWh Akku)</p>
                  <p className="text-3xl font-heading font-bold text-foreground">{chargeTimeHours}h {chargeTimeMins > 0 ? `${chargeTimeMins}m` : ''}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4 italic">Unverbindliche Schätzung. Individuelle Ergebnisse können abweichen (Angenommen: Benziner 7l/100km à 1.75€, E-Auto 18kWh/100km).</p>
            </div>

            <div className="mt-6">
              <a href="tel:023048499" className="block w-full py-4 bg-primary text-primary-foreground text-center rounded-xl font-bold hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-shadow">
                Jetzt unverbindlich anfragen
              </a>
            </div>
          </div>
        )}

        {type === "pv" && (
          <div className="p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">PV-Planer</h2>
            
            <div className="space-y-6">
              <div>
                <label className="flex justify-between text-sm font-medium mb-2">
                  <span>Dachfläche</span>
                  <span className="text-primary">{roofArea} m²</span>
                </label>
                <input 
                  type="range" min={15} max={120} step={5} value={roofArea}
                  onChange={(e) => setRoofArea(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Ausrichtung</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { label: "Süd", factor: 1.0 },
                    { label: "Ost-West", factor: 0.85 },
                    { label: "Nord", factor: 0.62 }
                  ].map(option => (
                    <button
                      key={option.label}
                      onClick={() => setOrientationFactor(option.factor)}
                      className={`py-2 px-3 rounded-lg border text-sm transition-colors ${orientationFactor === option.factor ? 'bg-primary/20 border-primary text-primary' : 'border-border bg-background hover:border-primary/50'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Speicherlösung</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setHasBattery(true)}
                    className={`flex-1 py-2 px-3 rounded-lg border text-sm transition-colors ${hasBattery ? 'bg-primary/20 border-primary text-primary' : 'border-border bg-background hover:border-primary/50'}`}
                  >
                    Mit Speicher<br/><span className="text-xs opacity-70">~60% Eigenverbrauch</span>
                  </button>
                  <button
                    onClick={() => setHasBattery(false)}
                    className={`flex-1 py-2 px-3 rounded-lg border text-sm transition-colors ${!hasBattery ? 'bg-primary/20 border-primary text-primary' : 'border-border bg-background hover:border-primary/50'}`}
                  >
                    Ohne Speicher<br/><span className="text-xs opacity-70">~30% Eigenverbrauch</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-background p-6 rounded-xl border border-border">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Anlagenleistung</p>
                  <p className="text-xl font-heading font-bold">{kwp} kWp</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Jahresertrag</p>
                  <p className="text-xl font-heading font-bold">~ {Math.floor(annualYield).toLocaleString("de-DE")} kWh</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Jährliche Ersparnis</p>
                  <p className="text-2xl font-heading font-bold text-green-500">~ {Math.floor(pvSavings).toLocaleString("de-DE")} €</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">CO₂-Einsparung</p>
                  <p className="text-2xl font-heading font-bold text-foreground">~ {Math.floor(co2Savings).toLocaleString("de-DE")} kg</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4 italic">Alle Angaben sind Schätzwerte. Individuelle Begebenheiten können das Ergebnis beeinflussen.</p>
            </div>

            <div className="mt-6">
              <a href="tel:023048499" className="block w-full py-4 bg-primary text-primary-foreground text-center rounded-xl font-bold hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-shadow">
                Kostenlose PV-Beratung anfordern
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
