export interface PaintInput {
    projectType: 'interior' | 'exterior';
    squareFeet: number;
    paintQuality: 'basic' | 'midrange' | 'premium';
    coats: 1 | 2 | 3;
    surfaceCondition: 'good' | 'minor' | 'major';
    includeCeiling: boolean;
    includeTrim: boolean;
}

export interface PaintResult {
    totalLow: number;
    totalHigh: number;
    paintCostLow: number;
    paintCostHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    prepCostLow: number;
    prepCostHigh: number;
    addonCostLow: number;
    addonCostHigh: number;
    costPerSqFtLow: number;
    costPerSqFtHigh: number;
    projectTypeLabel: string;
    qualityLabel: string;
}

export function calculatePaintCost(input: PaintInput): PaintResult {
    const sqFt = Math.max(1, input.squareFeet);

    // Paint material costs per sq ft per coat
    const paintCosts: Record<string, { low: number; high: number }> = {
        'basic': { low: 0.30, high: 0.60 },
        'midrange': { low: 0.60, high: 1.00 },
        'premium': { low: 1.00, high: 2.00 }
    };

    // Labor costs per sq ft
    const laborCosts: Record<string, { low: number; high: number }> = {
        'interior': { low: 1.50, high: 3.50 },
        'exterior': { low: 2.50, high: 5.50 }
    };

    // Surface prep costs per sq ft
    const prepCosts: Record<string, { low: number; high: number }> = {
        'good': { low: 0, high: 0 },
        'minor': { low: 0.50, high: 1.25 },
        'major': { low: 1.50, high: 3.00 }
    };

    // Get base costs
    const paint = paintCosts[input.paintQuality];
    const labor = laborCosts[input.projectType];
    const prep = prepCosts[input.surfaceCondition];

    // Calculate paint material cost (× coats)
    const paintCostLow = Math.round(paint.low * sqFt * input.coats);
    const paintCostHigh = Math.round(paint.high * sqFt * input.coats);

    // Calculate labor cost
    const laborCostLow = Math.round(labor.low * sqFt);
    const laborCostHigh = Math.round(labor.high * sqFt);

    // Calculate prep cost
    const prepCostLow = Math.round(prep.low * sqFt);
    const prepCostHigh = Math.round(prep.high * sqFt);

    // Calculate base subtotal before add-ons
    const baseLow = paintCostLow + laborCostLow + prepCostLow;
    const baseHigh = paintCostHigh + laborCostHigh + prepCostHigh;

    // Calculate add-on percentages
    let addonMultiplierLow = 0;
    let addonMultiplierHigh = 0;

    if (input.includeCeiling) {
        addonMultiplierLow += 0.10;
        addonMultiplierHigh += 0.15;
    }
    if (input.includeTrim) {
        addonMultiplierLow += 0.10;
        addonMultiplierHigh += 0.20;
    }

    const addonCostLow = Math.round(baseLow * addonMultiplierLow);
    const addonCostHigh = Math.round(baseHigh * addonMultiplierHigh);

    // Calculate totals
    const totalLow = baseLow + addonCostLow;
    const totalHigh = baseHigh + addonCostHigh;

    // Cost per sq ft
    const costPerSqFtLow = Math.round((totalLow / sqFt) * 100) / 100;
    const costPerSqFtHigh = Math.round((totalHigh / sqFt) * 100) / 100;

    // Labels
    const projectLabels: Record<string, string> = {
        'interior': 'Interior Painting',
        'exterior': 'Exterior Painting'
    };

    const qualityLabels: Record<string, string> = {
        'basic': 'Basic Paint',
        'midrange': 'Mid-Range Paint',
        'premium': 'Premium Paint'
    };

    return {
        totalLow,
        totalHigh,
        paintCostLow,
        paintCostHigh,
        laborCostLow,
        laborCostHigh,
        prepCostLow,
        prepCostHigh,
        addonCostLow,
        addonCostHigh,
        costPerSqFtLow,
        costPerSqFtHigh,
        projectTypeLabel: projectLabels[input.projectType],
        qualityLabel: qualityLabels[input.paintQuality]
    };
}
