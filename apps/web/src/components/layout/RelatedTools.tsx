import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Tool {
    label: string;
    route: string;
    emoji: string;
    description: string;
}

// Full graph of related tools by route
const RELATED_GRAPH: Record<string, Tool[]> = {
    '/psychology-lab': [
        { label: 'Archetypes', route: '/archetypes', emoji: '🎭', description: 'Jungian primary & shadow archetypes' },
        { label: 'EQ Score', route: '/eq-score', emoji: '📊', description: 'Emotional intelligence breakdown' },
        { label: 'Attachment Style', route: '/attachment', emoji: '🔗', description: 'How you bond with others' },
        { label: 'Cognitive Restructuring', route: '/cognitive-restructuring', emoji: '🔄', description: 'CBT thought-pattern reframing' },
    ],
    '/shadow-work': [
        { label: 'Inner Critic', route: '/inner-critic', emoji: '🗣️', description: 'Profiling your inner critic' },
        { label: 'Projection Tracker', route: '/projections', emoji: '📽️', description: 'When you project onto others' },
        { label: 'Archetypes', route: '/archetypes', emoji: '🎭', description: 'Your shadow archetype' },
        { label: 'Forgiveness Lab', route: '/forgiveness', emoji: '💛', description: 'Structured forgiveness process' },
    ],
    '/truth-mirror': [
        { label: 'Self-Sabotage', route: '/self-sabotage', emoji: '⚡', description: 'Unconscious self-undermining' },
        { label: 'Core Beliefs', route: '/core-beliefs', emoji: '💎', description: 'Beliefs that drive everything' },
        { label: 'Behavior Decoder', route: '/behavior-decoder', emoji: '🔍', description: 'AI behavior analysis' },
        { label: 'Psychology Lab', route: '/psychology-lab', emoji: '🧠', description: 'Full psychological profile' },
    ],
    '/dreams': [
        { label: 'Shadow Work', route: '/shadow-work', emoji: '🪞', description: 'Explore the unconscious' },
        { label: 'Archetypes', route: '/archetypes', emoji: '🎭', description: 'Mythological patterns' },
        { label: 'Inner Dialogue', route: '/inner-dialogue', emoji: '💬', description: 'Letters across time' },
        { label: 'Emotional Timeline', route: '/emotional-timeline', emoji: '📈', description: 'Visual mood tracking' },
    ],
    '/breathwork': [
        { label: 'Mindfulness Timer', route: '/mindfulness', emoji: '⏱️', description: 'Present-moment awareness' },
        { label: 'Regulation Toolkit', route: '/regulation', emoji: '🛡️', description: 'DBT skills for crises' },
        { label: 'Somatic Map', route: '/somatic', emoji: '🫁', description: 'Where emotions live in the body' },
        { label: 'Energy Audit', route: '/energy', emoji: '🔋', description: 'What drains vs energizes you' },
    ],
    '/triggers': [
        { label: 'Coping Mechanisms', route: '/coping', emoji: '🧰', description: 'Healthy vs unhealthy strategies' },
        { label: 'Emotional Regulation', route: '/regulation', emoji: '🛡️', description: 'DBT crisis skills' },
        { label: 'Shadow Work', route: '/shadow-work', emoji: '🪞', description: 'Root cause exploration' },
        { label: 'Inner Critic', route: '/inner-critic', emoji: '🗣️', description: 'The voice behind the trigger' },
    ],
    '/gratitude': [
        { label: 'Peak Experiences', route: '/peak-experiences', emoji: '⭐', description: 'Flow & transcendence moments' },
        { label: 'Rituals', route: '/rituals', emoji: '🕯️', description: 'Daily gratitude practice' },
        { label: 'Life Purpose', route: '/life-purpose', emoji: '🧭', description: 'Synthesized personal mission' },
        { label: 'Self-Compassion', route: '/self-compassion', emoji: '💗', description: 'How kind you are to yourself' },
    ],
    '/self-sabotage': [
        { label: 'Truth Mirror', route: '/truth-mirror', emoji: '👁', description: 'Self-perception vs reality' },
        { label: 'Core Beliefs', route: '/core-beliefs', emoji: '💎', description: 'Deep beliefs driving behavior' },
        { label: 'Fear Inventory', route: '/fears', emoji: '😨', description: 'Fears controlling behavior' },
        { label: 'Resistance Journal', route: '/resistance', emoji: '🛡️', description: 'What you resist and why' },
    ],
    '/self-compassion': [
        { label: 'Inner Critic', route: '/inner-critic', emoji: '🗣️', description: 'Profiling the harsh voice' },
        { label: 'Forgiveness Lab', route: '/forgiveness', emoji: '💛', description: 'Self-forgiveness process' },
        { label: 'Self-Sabotage', route: '/self-sabotage', emoji: '⚡', description: 'Self-undermining patterns' },
        { label: 'Vulnerability Index', route: '/vulnerability', emoji: '🔓', description: 'Emotional openness scores' },
    ],
    '/cognitive-restructuring': [
        { label: 'Core Beliefs', route: '/core-beliefs', emoji: '💎', description: 'Root beliefs to restructure' },
        { label: 'Psychology Lab', route: '/psychology-lab', emoji: '🧠', description: 'Cognitive biases detected' },
        { label: 'Trigger Map', route: '/triggers', emoji: '⚡', description: 'Context for distorted thoughts' },
        { label: 'Inner Dialogue', route: '/inner-dialogue', emoji: '💬', description: 'Rewrite inner narratives' },
    ],
    '/archetypes': [
        { label: 'Shadow Work', route: '/shadow-work', emoji: '🪞', description: 'Your shadow archetype' },
        { label: 'Enneagram Profile', route: '/enneagram', emoji: '🔵', description: 'Complementary personality typing' },
        { label: 'Personality DNA', route: '/personality-dna', emoji: '🧬', description: 'Unified identity map' },
        { label: 'Dream Journal', route: '/dreams', emoji: '🌙', description: 'Archetypal dream symbols' },
    ],
    '/eq-score': [
        { label: 'Emotional Vocabulary', route: '/emotional-vocabulary', emoji: '📝', description: 'Expand emotional literacy' },
        { label: 'Self-Compassion', route: '/self-compassion', emoji: '💗', description: 'Self-kindness assessment' },
        { label: 'Relationship Map', route: '/relationships', emoji: '🗺️', description: 'Interpersonal dynamics' },
        { label: 'Coping Mechanisms', route: '/coping', emoji: '🧰', description: 'Emotion management strategies' },
    ],
    '/life-purpose': [
        { label: 'Values Hierarchy', route: '/values', emoji: '🎯', description: 'True priority ranking' },
        { label: 'Peak Experiences', route: '/peak-experiences', emoji: '⭐', description: 'When you feel most alive' },
        { label: 'Fear Inventory', route: '/fears', emoji: '😨', description: 'What fears reveal about purpose' },
        { label: 'Life Scorecard', route: '/life-scorecard', emoji: '📋', description: 'Gap analysis across domains' },
    ],
    '/resistance': [
        { label: 'Self-Sabotage', route: '/self-sabotage', emoji: '⚡', description: 'Unconscious blocking patterns' },
        { label: 'Growth Challenges', route: '/challenges', emoji: '🔥', description: 'Push past resistance' },
        { label: 'Core Beliefs', route: '/core-beliefs', emoji: '💎', description: 'Beliefs behind resistance' },
        { label: 'Fear Inventory', route: '/fears', emoji: '😨', description: 'Fears fueling resistance' },
    ],
    '/regulation': [
        { label: 'Breathwork', route: '/breathwork', emoji: '🧘', description: 'Guided breathing exercises' },
        { label: 'Somatic Map', route: '/somatic', emoji: '🫁', description: 'Body-emotion connection' },
        { label: 'Trigger Map', route: '/triggers', emoji: '⚡', description: 'Know your triggers first' },
        { label: 'Mindfulness Timer', route: '/mindfulness', emoji: '⏱️', description: 'Present-moment grounding' },
    ],
    '/attachment': [
        { label: 'Psychology Lab', route: '/psychology-lab', emoji: '🧠', description: 'Full attachment analysis' },
        { label: 'Relationship Map', route: '/relationships', emoji: '🗺️', description: 'How you relate to types' },
        { label: 'Boundary Map', route: '/boundaries', emoji: '🚧', description: 'Where boundaries are weak' },
        { label: 'Compatibility Dive', route: '/compatibility', emoji: '🔬', description: 'Deep match analysis' },
    ],
    '/inner-critic': [
        { label: 'Self-Compassion', route: '/self-compassion', emoji: '💗', description: 'The antidote to the critic' },
        { label: 'Shadow Work', route: '/shadow-work', emoji: '🪞', description: 'Origins of the critic' },
        { label: 'Core Beliefs', route: '/core-beliefs', emoji: '💎', description: 'The beliefs it enforces' },
        { label: 'Cognitive Restructuring', route: '/cognitive-restructuring', emoji: '🔄', description: 'Reframe critic\'s distortions' },
    ],
    '/forgiveness': [
        { label: 'Self-Compassion', route: '/self-compassion', emoji: '💗', description: 'Self-kindness foundation' },
        { label: 'Inner Critic', route: '/inner-critic', emoji: '🗣️', description: 'Release inner judgment' },
        { label: 'Gratitude Vault', route: '/gratitude', emoji: '🎁', description: 'Gratitude after forgiveness' },
        { label: 'Shadow Work', route: '/shadow-work', emoji: '🪞', description: 'Integrating the wounds' },
    ],
    '/fears': [
        { label: 'Resistance Journal', route: '/resistance', emoji: '🛡️', description: 'Fear-driven resistance' },
        { label: 'Mortality Meditation', route: '/memento-mori', emoji: '💀', description: 'Confronting ultimate fear' },
        { label: 'Growth Challenges', route: '/challenges', emoji: '🔥', description: 'Face fears through action' },
        { label: 'Self-Sabotage', route: '/self-sabotage', emoji: '⚡', description: 'Fear-based self-undermining' },
    ],
    '/enneagram': [
        { label: 'Archetypes', route: '/archetypes', emoji: '🎭', description: 'Complementary type system' },
        { label: 'Personality DNA', route: '/personality-dna', emoji: '🧬', description: 'Unified identity map' },
        { label: 'Psychology Lab', route: '/psychology-lab', emoji: '🧠', description: 'Big Five overlay' },
        { label: 'Relationship Map', route: '/relationships', emoji: '🗺️', description: 'Type-based dynamics' },
    ],
    '/somatic': [
        { label: 'Breathwork', route: '/breathwork', emoji: '🧘', description: 'Body-based regulation' },
        { label: 'Emotional Timeline', route: '/emotional-timeline', emoji: '📈', description: 'Track somatic shifts' },
        { label: 'Trigger Map', route: '/triggers', emoji: '⚡', description: 'Body trigger awareness' },
        { label: 'Regulation Toolkit', route: '/regulation', emoji: '🛡️', description: 'Skills when body reacts' },
    ],
};

// Fallback: generic popular tools
const FALLBACK_TOOLS: Tool[] = [
    { label: 'Psychology Lab', route: '/psychology-lab', emoji: '🧠', description: 'Full psychological profile' },
    { label: 'Shadow Work', route: '/shadow-work', emoji: '🪞', description: 'Jungian shadow integration' },
    { label: 'Life Purpose', route: '/life-purpose', emoji: '🧭', description: 'Your personal mission' },
    { label: 'Breathwork', route: '/breathwork', emoji: '🧘', description: 'Guided breathing exercises' },
];

export function RelatedTools() {
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    const tools = RELATED_GRAPH[currentPath] || FALLBACK_TOOLS;

    // Don't show on pages that aren't feature pages
    const excludedPaths = ['/', '/login', '/onboarding', '/dashboard', '/explore', '/admin', '/settings'];
    if (excludedPaths.includes(currentPath)) return null;

    // Filter out self-references
    const filtered = tools.filter(t => t.route !== currentPath).slice(0, 4);
    if (filtered.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 mb-12 mx-auto max-w-3xl px-6 md:px-12"
        >
            <div className="flex items-center gap-2 mb-4">
                <div className="flex-1 h-px bg-white/[0.03]" />
                <span className="text-[10px] text-white/15 uppercase tracking-[0.3em] font-medium">Continue Exploring</span>
                <div className="flex-1 h-px bg-white/[0.03]" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {filtered.map((tool) => (
                    <motion.button
                        key={tool.route}
                        whileHover={{ y: -3, scale: 1.02 }}
                        onClick={() => navigate(tool.route)}
                        className="text-left p-4 rounded-2xl border border-white/[0.04] bg-white/[0.015] hover:bg-white/[0.03] transition-all group"
                    >
                        <span className="text-xl block mb-2">{tool.emoji}</span>
                        <span className="text-xs font-medium text-white block mb-1 flex items-center gap-1">
                            {tool.label}
                            <ChevronRight className="w-3 h-3 text-white/15 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                        <p className="text-[10px] text-white/15 leading-relaxed">{tool.description}</p>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}
