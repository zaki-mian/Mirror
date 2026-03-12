import React from 'react';
import {
    Radar,
    RadarChart as RechartsRadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
    Tooltip
} from 'recharts';
import { motion } from 'framer-motion';

interface AuthenticityScore {
    component: string;
    value: number; // 0-100
    description: string;
}

interface RadarChartProps {
    data: AuthenticityScore[];
    overallScore: number;
    tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND';
}

const TIER_COLORS = {
    BRONZE: '#CD7F32',
    SILVER: '#C0C0C0',
    GOLD: '#FFD700',
    DIAMOND: '#B9F2FF'
};

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 border border-gray-100 shadow-lg rounded-lg">
                <p className="font-semibold text-gray-800">{label}</p>
                <p className="text-gray-600">
                    Score: <span className="font-bold text-blue-600">{payload[0].value}</span>
                </p>
                <p className="text-xs text-gray-400 mt-1 max-w-[200px]">
                    {payload[0].payload.description}
                </p>
            </div>
        );
    }
    return null;
};

export const RadarChart: React.FC<RadarChartProps> = ({ data, overallScore, tier }) => {
    const primaryColor = TIER_COLORS[tier] || '#4F46E5';

    return (
        <div className="relative w-full h-[400px] flex flex-col items-center justify-center">
            {/* Central Score Indicator */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute z-10 flex flex-col items-center justify-center pointer-events-none"
            >
                <div className="text-4xl font-bold text-gray-900">{overallScore}</div>
                <div className={`text-xs tracking-widest font-medium text-${tier.toLowerCase()}-500 opacity-60`}>
                    {tier}
                </div>
            </motion.div>

            <ResponsiveContainer width="100%" height="100%">
                <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis
                        dataKey="component"
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                    />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                        name="Authenticity"
                        dataKey="value"
                        stroke={primaryColor}
                        fill={primaryColor}
                        fillOpacity={0.3}
                    />
                    <Tooltip content={<CustomTooltip />} />
                </RechartsRadarChart>
            </ResponsiveContainer>

            {/* Legend / Info */}
            <div className="absolute top-0 right-0 p-4">
                <div className="flex flex-col gap-2 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        <span>You</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-gray-200"></span>
                        <span>Average</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
