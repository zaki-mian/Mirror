import { motion } from 'framer-motion';

const AFFIRMATIONS = [
    { text: 'The version of me that I\'m scared to be is the most authentic one.', theme: 'authenticity' },
    { text: 'Growth doesn\'t require perfection. It requires honesty.', theme: 'growth' },
    { text: 'The discomfort I feel when looking at myself honestly is the price of freedom.', theme: 'courage' },
    { text: 'I am not my patterns. I am the awareness that can change them.', theme: 'awareness' },
    { text: 'Vulnerability is not weakness. It\'s the first act of trust.', theme: 'vulnerability' },
    { text: 'The gap between who I am and who I project is where the real work lives.', theme: 'integrity' },
    { text: 'I don\'t need to be fixed. I need to be understood — by myself.', theme: 'compassion' },
    { text: 'Today I choose truth over comfort. That is enough.', theme: 'truth' },
    { text: 'My shadow isn\'t my enemy. It\'s the missing piece of my wholeness.', theme: 'shadow' },
    { text: 'Connection built on performance is loneliness with company.', theme: 'connection' },
    { text: 'I am allowed to outgrow the version of me that others are comfortable with.', theme: 'evolution' },
    { text: 'The hardest mirror to face is the one that shows me clearly. That\'s why it matters.', theme: 'mirror' },
];

function getTodaysAffirmation() {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return AFFIRMATIONS[dayOfYear % AFFIRMATIONS.length];
}

export function DailyAffirmation() {
    const affirmation = getTodaysAffirmation();

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-white/[0.04] bg-gradient-to-br from-indigo-500/[0.03] to-purple-500/[0.02] p-6 mb-4"
        >
            <div className="flex items-center gap-2 mb-3">
                <span className="text-sm">🪞</span>
                <span className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">Daily Reflection</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed italic font-light">
                "{affirmation.text}"
            </p>
            <p className="text-[9px] text-white/15 mt-2 uppercase tracking-wider">
                #{affirmation.theme}
            </p>
        </motion.div>
    );
}

export default DailyAffirmation;
