import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface ValueProfileProps {
    profile: any; // The full profile object
}

export default function ValueProfile({ profile }: ValueProfileProps) {
    if (!profile) return null;

    // Extract values, sort by score descending
    const values = Object.entries(profile)
        .filter(([key, val]) => typeof val === 'number' && key !== 'answersAnalyzed' && key !== 'confidence')
        .map(([key, val]) => ({ key, val: val as number }))
        .sort((a, b) => b.val - a.val)
        .slice(0, 5); // Top 5

    return (
        <Card className="border-mirror-800 bg-mirror-900/30 backdrop-blur-md">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-light text-mirror-300">Core Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {values.map((v, i) => (
                    <div key={v.key} className="space-y-1">
                        <div className="flex justify-between text-xs uppercase tracking-wider text-mirror-400">
                            <span>{v.key}</span>
                            <span>{Math.round(v.val * 100)}%</span>
                        </div>
                        <div className="h-2 bg-mirror-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${v.val * 100}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                                className="h-full bg-mirror-100/80 rounded-full"
                            />
                        </div>
                    </div>
                ))}
                {values.length === 0 && (
                    <div className="text-sm text-mirror-500 text-center py-4">
                        Not enough data yet. Keep answering questions.
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
