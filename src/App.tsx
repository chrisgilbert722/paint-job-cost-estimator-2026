import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { AdContainer } from './components/AdContainer';
import { calculatePaintCost, type PaintInput } from './logic/paintCalculations';

const App: React.FC = () => {
    const [input, setInput] = useState<PaintInput>({
        projectType: 'interior',
        squareFeet: 1000,
        paintQuality: 'midrange',
        coats: 2,
        surfaceCondition: 'good',
        includeCeiling: false,
        includeTrim: false
    });

    const handleChange = (field: keyof PaintInput, value: string | number | boolean) => {
        setInput(prev => ({ ...prev, [field]: value }));
    };

    const result = useMemo(() => calculatePaintCost(input), [input]);

    return (
        <div className="container">
            <Header />
            <main>
                <InputCard values={input} onChange={handleChange} />
                <ResultsPanel result={result} squareFeet={input.squareFeet} coats={input.coats} />
                <AdContainer slotId="native-mid" />
                <BreakdownTable result={result} />
                <SEOText />
            </main>
            <Footer />
            <AdContainer slotId="sticky-footer" sticky />
        </div>
    );
};

export default App;
