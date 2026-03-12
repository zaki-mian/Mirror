import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface AuthenticityGraphProps {
    data: any; // { response_time: 0.5, language: 0.8, ... }
    score: number;
}

export default function AuthenticityGraph({ data, score }: AuthenticityGraphProps) {
    if (!data) return null;

    // Transform data for Recharts
    const chartData = [
        { subject: 'Speed', A: (data.response_time || 0) * 100, fullMark: 100 },
        { subject: 'Language', A: (data.language || 0) * 100, fullMark: 100 },
        { subject: 'Sacrifice', A: (data.sacrifices || 0) * 100, fullMark: 100 },
        { subject: 'Pressure', A: (data.pressure || 0) * 100, fullMark: 100 },
        { subject: 'Nuance', A: (data.contradictions || 0) * 100, fullMark: 100 }, // "Contradictions" -> Nuance on UI
        { subject: 'Consistent', A: (data.consistency || 0) * 100, fullMark: 100 },
        { subject: 'Recognition', A: (data.recognition || 0) * 100, fullMark: 100 },
        { subject: 'Network', A: (data.network || 0) * 100, fullMark: 100 },
    ];

    return (
        <Card className="border-mirror-800 bg-mirror-900/30 backdrop-blur-md">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-light text-mirror-300 flex justify-between">
                    <span>Authenticity Matrix</span>
                    <span className="text-mirror-gold font-bold">{Math.round(score)}</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                            <PolarGrid stroke="#334155" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar
                                name="Authenticity"
                                dataKey="A"
                                stroke="#fcd34d"
                                strokeWidth={2}
                                fill="#fcd34d"
                                fillOpacity={0.3}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                                itemStyle={{ color: '#fcd34d' }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
