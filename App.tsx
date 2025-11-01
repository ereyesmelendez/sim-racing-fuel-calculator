import React, { useState } from 'react';
import { CalculatorInputs, CalculationResults } from './types';
import CalculatorForm from './components/CalculatorForm';
import ResultsDisplay from './components/ResultsDisplay';
import { FuelIcon } from './components/icons';

const App: React.FC = () => {
  const [results, setResults] = useState<CalculationResults | null>(null);

  const handleCalculate = (inputs: CalculatorInputs) => {
    const {
      maxFuel,
      fuelPerLap,
      lapTimeMinutes,
      lapTimeSeconds,
      raceHours,
      raceMinutes,
    } = inputs;

    if (fuelPerLap <= 0 || maxFuel <= 0) {
      // Avoid division by zero and nonsensical results
      setResults(null);
      return;
    }

    const lapTimeInSeconds = lapTimeMinutes * 60 + lapTimeSeconds;
    if (lapTimeInSeconds <= 0) {
      setResults(null);
      return;
    }
    
    const raceDurationInSeconds = raceHours * 3600 + raceMinutes * 60;
    
    const totalLaps = Math.ceil(raceDurationInSeconds / lapTimeInSeconds);
    const totalFuelNeeded = totalLaps * fuelPerLap;
    const lapsPerStint = Math.floor(maxFuel / fuelPerLap);

    if (lapsPerStint <= 0) {
        // This case implies you can't even finish one lap
        setResults({
            totalFuelNeeded,
            totalLaps,
            pitStops: totalLaps > 0 ? totalLaps : 0, // Pit every lap if you have to
            fuelSavingTarget: 0,
            lapsPerStint: 0,
            fuelForLastStint: totalFuelNeeded,
            lapsOnFinalStint: totalLaps,
        });
        return;
    }
    
    const numberOfStints = Math.ceil(totalLaps / lapsPerStint);
    const pitStops = Math.max(0, numberOfStints - 1);
    
    const lapsOnFinalStint = totalLaps - (pitStops * lapsPerStint);
    const fuelForLastStint = lapsOnFinalStint * fuelPerLap;

    const fuelSavingTarget = maxFuel / (lapsPerStint + 1);

    setResults({
      totalFuelNeeded,
      totalLaps,
      pitStops,
      fuelSavingTarget,
      lapsPerStint,
      fuelForLastStint,
      lapsOnFinalStint,
    });
  };

  const handleClear = () => {
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 selection:bg-cyan-500 selection:text-white">
      <main className="w-full max-w-4xl mx-auto transition-all duration-500">
        <div className="bg-gray-800/50 backdrop-blur-sm border border-cyan-500/20 shadow-2xl shadow-cyan-500/10 rounded-2xl overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="flex items-center space-x-4 mb-6">
              <FuelIcon className="w-8 h-8 text-cyan-400" />
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-wider">
                Sim Racing Fuel Calculator
              </h1>
            </div>

            <div className={`transition-all duration-700 ease-in-out ${results ? 'max-h-0 opacity-0 invisible' : 'max-h-[1000px] opacity-100 visible'}`}>
              <CalculatorForm onCalculate={handleCalculate} />
            </div>

            <div className={`transition-all duration-700 ease-in-out ${results ? 'max-h-[1000px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}>
              {results && <ResultsDisplay results={results} onClear={handleClear} />}
            </div>
          </div>
        </div>
        <footer className="text-center mt-6 text-gray-500 text-sm">
          <p>Built for the virtual track. Perfect your strategy.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;