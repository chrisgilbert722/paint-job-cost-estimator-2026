import React from 'react';
import type { PaintInput } from '../logic/paintCalculations';

interface InputCardProps {
    values: PaintInput;
    onChange: (field: keyof PaintInput, value: string | number | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="projectType">Project Type</label>
                    <select
                        id="projectType"
                        value={values.projectType}
                        onChange={(e) => onChange('projectType', e.target.value)}
                    >
                        <option value="interior">Interior</option>
                        <option value="exterior">Exterior</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="squareFeet">Area Size (sq ft)</label>
                    <input
                        type="number"
                        id="squareFeet"
                        value={values.squareFeet}
                        onChange={(e) => onChange('squareFeet', parseInt(e.target.value) || 0)}
                        min="1"
                        max="50000"
                    />
                </div>

                <div>
                    <label htmlFor="paintQuality">Paint Quality</label>
                    <select
                        id="paintQuality"
                        value={values.paintQuality}
                        onChange={(e) => onChange('paintQuality', e.target.value)}
                    >
                        <option value="basic">Basic</option>
                        <option value="midrange">Mid-Range</option>
                        <option value="premium">Premium</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="coats">Number of Coats</label>
                    <select
                        id="coats"
                        value={values.coats}
                        onChange={(e) => onChange('coats', parseInt(e.target.value))}
                    >
                        <option value="1">1 Coat</option>
                        <option value="2">2 Coats</option>
                        <option value="3">3 Coats</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="surfaceCondition">Surface Condition</label>
                    <select
                        id="surfaceCondition"
                        value={values.surfaceCondition}
                        onChange={(e) => onChange('surfaceCondition', e.target.value)}
                    >
                        <option value="good">Good - Ready to paint</option>
                        <option value="minor">Minor Repairs Needed</option>
                        <option value="major">Major Repairs Needed</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="includeCeiling">Include Ceiling</label>
                    <select
                        id="includeCeiling"
                        value={values.includeCeiling ? 'yes' : 'no'}
                        onChange={(e) => onChange('includeCeiling', e.target.value === 'yes')}
                    >
                        <option value="no">No</option>
                        <option value="yes">Yes (+10-15%)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="includeTrim">Include Trim</label>
                    <select
                        id="includeTrim"
                        value={values.includeTrim ? 'yes' : 'no'}
                        onChange={(e) => onChange('includeTrim', e.target.value === 'yes')}
                    >
                        <option value="no">No</option>
                        <option value="yes">Yes (+10-20%)</option>
                    </select>
                </div>
            </div>
        </div>
    );
};
