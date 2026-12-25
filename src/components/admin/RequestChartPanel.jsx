import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { prefersReducedMotion } from '../../utils/motion';

const RANGES = [
    { value: 'today', label: 'Hari ini' },
    { value: 'week', label: '7 hari terakhir' },
    { value: 'month', label: '30 hari terakhir' },
    { value: 'all', label: 'Semua waktu' }
];

function RequestChartPanel({ isActive, chartData, range, onRangeChange }) {
    const rangeLabel = RANGES.find(item => item.value === range).label.toLowerCase();

    return (
        <div className={`content-area ${isActive ? 'active' : ''}`}>
            <p className="greeting">👋 Hey Admin!</p>
            <h2 className="page-title">
                Berikut request makanan {range === 'all' ? 'sejak awal' : rangeLabel}
            </h2>

            <div className="chart-container">
                <select
                    className="date-badge"
                    aria-label="Periode request"
                    value={range}
                    onChange={(e) => onRangeChange(e.target.value)}
                >
                    {RANGES.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                    ))}
                </select>

                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="food" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar
                                dataKey="total"
                                name="Jumlah request"
                                fill="#F0E491"
                                isAnimationActive={!prefersReducedMotion()}
                                animationDuration={900}
                                animationEasing="ease-out"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="chart-empty">
                        Belum ada request {range === 'all' ? 'sama sekali' : rangeLabel}.
                    </p>
                )}
            </div>
        </div>
    );
}

export default RequestChartPanel;
