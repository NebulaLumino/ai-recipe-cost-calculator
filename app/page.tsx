"use client";
import { useState } from "react";

const ACCENT = "green";

export default function RecipeCostPage() {
  const [originalYield, setOriginalYield] = useState("4");
  const [targetYield, setTargetYield] = useState("20");
  const [ingredientList, setIngredientList] = useState("");
  const [unitPrices, setUnitPrices] = useState("");
  const [laborRate, setLaborRate] = useState("$15/hr");
  const [overheadMultiplier, setOverheadMultiplier] = useState("3.0x");
  const [wastePercentage, setWastePercentage] = useState("5%");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalYield, targetYield, ingredientList, unitPrices, laborRate, overheadMultiplier, wastePercentage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  const btnClass = loading
    ? `px-8 py-3 rounded-lg font-semibold text-white bg-${ACCENT}-700 cursor-not-allowed`
    : `px-8 py-3 rounded-lg font-semibold text-white bg-${ACCENT}-600 hover:bg-${ACCENT}-500 transition-all`;

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 bg-gradient-to-r from-${ACCENT}-400 to-${ACCENT}-600 bg-clip-text text-transparent`}>AI Recipe Scaling & Cost Calculator</h1>
        <p className="text-gray-400 text-sm">Generate recipe cost analysis with scaling calculations</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Recipe Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Original Recipe Yield</label>
            <select value={originalYield} onChange={e => setOriginalYield(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500 text-gray-200">
              <option>1</option><option>2</option><option>4</option><option>6</option><option>8</option><option>10</option><option>12</option><option>20</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Target Yield (servings)</label>
            <select value={targetYield} onChange={e => setTargetYield(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500 text-gray-200">
              <option>4</option><option>10</option><option>20</option><option>30</option><option>50</option><option>100</option><option>200</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Labor Rate</label>
            <select value={laborRate} onChange={e => setLaborRate(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500 text-gray-200">
              <option>$10/hr</option><option>$12/hr</option><option>$15/hr</option><option>$18/hr</option><option>$20/hr</option><option>$25/hr</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Overhead Multiplier</label>
            <select value={overheadMultiplier} onChange={e => setOverheadMultiplier(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500 text-gray-200">
              <option>2.5x</option><option>3.0x</option><option>3.5x</option><option>4.0x</option><option>4.5x</option><option>5.0x</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Waste Percentage</label>
            <select value={wastePercentage} onChange={e => setWastePercentage(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500 text-gray-200">
              <option>0%</option><option>2%</option><option>5%</option><option>8%</option><option>10%</option><option>15%</option><option>20%</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-300">Ingredient List (one per line with quantity)</label>
            <textarea value={ingredientList} onChange={e => setIngredientList(e.target.value)} placeholder={"e.g.:\nFlour 500g\nSugar 200g\nButter 150g\nEggs 4\nSalt 10g\nMilk 250ml"} rows={5} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500 text-gray-200" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-300">Unit Prices (optional - one per line matching ingredients)</label>
            <textarea value={unitPrices} onChange={e => setUnitPrices(e.target.value)} placeholder={"e.g.:\nFlour $0.80/kg\nSugar $1.50/kg\nButter $5.00/kg\nEggs $0.30 each\nSalt $0.50/kg\nMilk $1.20/L"} rows={5} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500 text-gray-200" />
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={btnClass}>
          {loading ? "Calculating..." : "Calculate Recipe Costs"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Recipe Cost Analysis</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
