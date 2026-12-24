import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { prefersReducedMotion } from '../../utils/motion';

function RequestChartPanel({ isActive, chartData }) {
    return (
        <div className={`content-area ${isActive ? 'active' : ''}`}>
            <p className="greeting">👋 Hey Admin!</p>
            <h2 className="page-title">Berikut request makanan hari ini</h2>

            <div className="chart-container">
                <div className="date-badge">
                    <span>Today <i className="fas fa-caret-down"></i></span>
                </div>

                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="food" />
                        <YAxis />
                        <Tooltip />
                        <Bar
                            dataKey="total"
                            fill="#F0E491"
                            isAnimationActive={!prefersReducedMotion()}
                            animationDuration={900}
                            animationEasing="ease-out"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default RequestChartPanel;
