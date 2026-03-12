import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Route-based title mapping for dynamic document titles.
 * Falls back to 'Mirror' for unmapped routes.
 */
const ROUTE_TITLES: Record<string, string> = {
    '/': 'Mirror — Where Trust Is Earned, Not Curated',
    '/login': 'Login — Mirror',
    '/onboarding': 'Get Started — Mirror',
    '/welcome': 'Welcome — Mirror',
    '/dashboard': 'Dashboard — Mirror',
    '/explore': 'Explore Tools — Mirror',
    '/profile': 'Profile — Mirror',
    '/settings': 'Settings — Mirror',
    '/daily': 'Daily Question — Mirror',
    '/daily-sync': 'Oracle Sync — Mirror',
    '/daily-ritual': 'Daily Ritual — Mirror',
    '/daily-insight': 'Daily Insight — Mirror',
    '/matches': 'Soul Matches — Mirror',
    '/network': 'Trust Network — Mirror',
    '/match-profile': 'Match Profile — Mirror',
    '/notifications': 'Notifications — Mirror',
    '/activity': 'Activity Feed — Mirror',
    '/achievements': 'Achievements — Mirror',
    '/leaderboard': 'Leaderboard — Mirror',
    '/vouch': 'Vouch — Mirror',
    '/truth-mirror': 'Truth Mirror — Mirror',
    '/truth-journal': 'Truth Journal — Mirror',
    '/soul-letters': 'Soul Letters — Mirror',
    '/rituals': 'Rituals — Mirror',
    '/moral-compass': 'Moral Compass — Mirror',
    '/trust-score': 'Trust Score — Mirror',
    '/connection-depth': 'Connection Depth — Mirror',
    '/insights': 'Behavioral Insights — Mirror',
    '/weekly-digest': 'Weekly Digest — Mirror',
    '/psychology-lab': 'Psychology Lab — Mirror',
    '/philosophy-garden': 'Philosophy Garden — Mirror',
    '/behavior-decoder': 'Behavior Decoder — Mirror',
    '/shadow-work': 'Shadow Work — Mirror',
    '/values': 'Values Hierarchy — Mirror',
    '/community': 'Community — Mirror',
    '/challenges': 'Growth Challenges — Mirror',
    '/relationships': 'Relationship Map — Mirror',
    '/life-chapters': 'Life Chapters — Mirror',
    '/breathwork': 'Breathwork — Mirror',
    '/compatibility': 'Compatibility Dive — Mirror',
    '/memento-mori': 'Memento Mori — Mirror',
    '/inner-dialogue': 'Inner Dialogue — Mirror',
    '/forgiveness': 'Forgiveness Lab — Mirror',
    '/cognitive-restructuring': 'Cognitive Restructuring — Mirror',
    '/archetypes': 'Archetypes — Mirror',
    '/eq-score': 'EQ Score — Mirror',
    '/dreams': 'Dream Journal — Mirror',
    '/gratitude': 'Gratitude Vault — Mirror',
    '/personality-dna': 'Personality DNA — Mirror',
    '/habits': 'Habit Tracker — Mirror',
    '/vulnerability': 'Vulnerability Index — Mirror',
    '/self-sabotage': 'Self-Sabotage — Mirror',
    '/attachment': 'Attachment Style — Mirror',
    '/energy': 'Energy Audit — Mirror',
    '/boundaries': 'Boundary Map — Mirror',
    '/life-scorecard': 'Life Scorecard — Mirror',
    '/fears': 'Fear Inventory — Mirror',
    '/mindfulness': 'Mindfulness — Mirror',
    '/enneagram': 'Enneagram — Mirror',
    '/weekly-review': 'Weekly Review — Mirror',
    '/somatic': 'Somatic Map — Mirror',
    '/inner-critic': 'Inner Critic — Mirror',
    '/peak-experiences': 'Peak Experiences — Mirror',
    '/emotional-vocabulary': 'Emotional Vocabulary — Mirror',
    '/emotional-timeline': 'Emotional Timeline — Mirror',
    '/projections': 'Projection Tracker — Mirror',
    '/coping': 'Coping Mechanisms — Mirror',
    '/core-beliefs': 'Core Beliefs — Mirror',
    '/triggers': 'Trigger Map — Mirror',
    '/regulation': 'Emotional Regulation — Mirror',
    '/life-purpose': 'Life Purpose — Mirror',
    '/resistance': 'Resistance Journal — Mirror',
    '/self-compassion': 'Self-Compassion — Mirror',
    '/help': 'Help Center — Mirror',
    '/admin': 'Admin — Mirror',
};

export function useDocumentTitle() {
    const { pathname } = useLocation();

    useEffect(() => {
        document.title = ROUTE_TITLES[pathname] || 'Mirror';
    }, [pathname]);
}

export default useDocumentTitle;
