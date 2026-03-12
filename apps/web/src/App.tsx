import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { RelatedTools } from './components/layout/RelatedTools';
import { PageTransition } from './components/layout/PageTransition';
import { Footer } from './components/layout/Footer';
import { AnimatePresence } from 'framer-motion';
import { ToastProvider } from './components/ToastProvider';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { MobileNav } from './components/layout/MobileNav';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { UserProvider, useUser } from './contexts/UserContext';
import { AuthGuard } from './components/AuthGuard';

// ─── LAZY-LOADED PAGES ─── Code-split for performance ───
const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Onboarding = lazy(() => import('./pages/Onboarding'));
const WelcomeFlow = lazy(() => import('./pages/WelcomeFlow'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Explore = lazy(() => import('./pages/Explore'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));

// ─── DAILY & RITUAL ───
const DailyQuestion = lazy(() => import('./pages/DailyQuestion'));
const OracleSync = lazy(() => import('./pages/OracleSync'));
const DailyRitual = lazy(() => import('./pages/DailyRitual'));
const DailyInsight = lazy(() => import('./pages/DailyInsight'));

// ─── SOCIAL & MATCHING ───
const Matches = lazy(() => import('./pages/Matches'));
const Network = lazy(() => import('./pages/Network'));
const MatchProfile = lazy(() => import('./pages/MatchProfile'));
const Notifications = lazy(() => import('./pages/Notifications'));
const Vouch = lazy(() => import('./pages/Vouch'));
const CommunityReflections = lazy(() => import('./pages/CommunityReflections'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const Achievements = lazy(() => import('./pages/Achievements'));
const SoulLetters = lazy(() => import('./pages/SoulLetters'));

// ─── CORE TRUST MECHANISM ───
const MoralCompass = lazy(() => import('./pages/MoralCompass'));
const TrustScore = lazy(() => import('./pages/TrustScore'));
const ConnectionDepth = lazy(() => import('./pages/ConnectionDepth'));
const InsightsDashboard = lazy(() => import('./pages/InsightsDashboard'));
const TruthJournal = lazy(() => import('./pages/TruthJournal'));
const WeeklyDigest = lazy(() => import('./pages/WeeklyDigest'));
const ActivityFeed = lazy(() => import('./pages/ActivityFeed'));
const HelpCenter = lazy(() => import('./pages/HelpCenter'));
const JourneyMap = lazy(() => import('./pages/JourneyMap'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));

// ─── PSYCHOLOGY ───
const PsychologyLab = lazy(() => import('./pages/PsychologyLab'));
const ShadowWork = lazy(() => import('./pages/ShadowWork'));
const BehaviorDecoder = lazy(() => import('./pages/BehaviorDecoder'));
const CognitiveRestructuring = lazy(() => import('./pages/CognitiveRestructuring'));
const InnerDialogue = lazy(() => import('./pages/InnerDialogue'));
const InnerCritic = lazy(() => import('./pages/InnerCritic'));
const SelfSabotage = lazy(() => import('./pages/SelfSabotage'));
const SelfCompassion = lazy(() => import('./pages/SelfCompassion'));
const ProjectionTracker = lazy(() => import('./pages/ProjectionTracker'));
const CopingMechanisms = lazy(() => import('./pages/CopingMechanisms'));
const CoreBeliefs = lazy(() => import('./pages/CoreBeliefs'));
const TriggerMap = lazy(() => import('./pages/TriggerMap'));
const AttachmentStylePage = lazy(() => import('./pages/AttachmentStyle'));
const ArchetypesPage = lazy(() => import('./pages/Archetypes'));

// ─── EMOTIONAL INTELLIGENCE ───
const EQScore = lazy(() => import('./pages/EQScore'));
const EmotionalTimeline = lazy(() => import('./pages/EmotionalTimeline'));
const EmotionalVocabulary = lazy(() => import('./pages/EmotionalVocabulary'));
const EmotionalRegulation = lazy(() => import('./pages/EmotionalRegulation'));
const VulnerabilityIndex = lazy(() => import('./pages/VulnerabilityIndex'));

// ─── SELF-DISCOVERY ───
const PersonalityDNA = lazy(() => import('./pages/PersonalityDNA'));
const ValuesHierarchy = lazy(() => import('./pages/ValuesHierarchy'));
const EnneagramProfile = lazy(() => import('./pages/EnneagramProfile'));
const LifePurpose = lazy(() => import('./pages/LifePurpose'));
const LifeChapters = lazy(() => import('./pages/LifeChapters'));
const LifeScorecard = lazy(() => import('./pages/LifeScorecard'));
const PeakExperiences = lazy(() => import('./pages/PeakExperiences'));
const FearInventory = lazy(() => import('./pages/FearInventory'));
const EnergyAudit = lazy(() => import('./pages/EnergyAudit'));
const BoundaryMap = lazy(() => import('./pages/BoundaryMap'));

// ─── PRACTICES & TOOLS ───
const Breathwork = lazy(() => import('./pages/Breathwork'));
const MindfulnessTimer = lazy(() => import('./pages/MindfulnessTimer'));
const DreamJournal = lazy(() => import('./pages/DreamJournal'));
const GratitudeVault = lazy(() => import('./pages/GratitudeVault'));
const HabitTracker = lazy(() => import('./pages/HabitTracker'));
const Rituals = lazy(() => import('./pages/Rituals'));
const ResistanceJournal = lazy(() => import('./pages/ResistanceJournal'));
const GrowthChallenges = lazy(() => import('./pages/GrowthChallenges'));
const WeeklyReview = lazy(() => import('./pages/WeeklyReview'));

// ─── BODY & WELLNESS ───
const SomaticMap = lazy(() => import('./pages/SomaticMap'));
const MortalityMeditation = lazy(() => import('./pages/MortalityMeditation'));
const ForgivenessLab = lazy(() => import('./pages/ForgivenessLab'));
const CompatibilityDive = lazy(() => import('./pages/CompatibilityDive'));
const RelationshipMap = lazy(() => import('./pages/RelationshipMap'));
const TruthMirror = lazy(() => import('./pages/TruthMirror'));
const PhilosophyGarden = lazy(() => import('./pages/PhilosophyGarden'));

// ─── NEW EXPERIENCES ───
const MoodBoard = lazy(() => import('./pages/MoodBoard'));
const MirrorSession = lazy(() => import('./pages/MirrorSession'));
const ConnectionChat = lazy(() => import('./pages/ConnectionChat'));
const PersonalNarrative = lazy(() => import('./pages/PersonalNarrative'));
const ComparisonView = lazy(() => import('./pages/ComparisonView'));
const TimeCapsule = lazy(() => import('./pages/TimeCapsule'));
const EmotionalWeather = lazy(() => import('./pages/EmotionalWeather'));
const InsightCards = lazy(() => import('./pages/InsightCards'));
const MicroJournal = lazy(() => import('./pages/MicroJournal'));
const NinetyDayJourney = lazy(() => import('./pages/NinetyDayJourney'));

// ─── ADMIN ───
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const NotFound = lazy(() => import('./pages/NotFound'));

// ─── LOGOUT REDIRECT ───
function LogoutRedirect() {
    const { logout } = useUser();
    useEffect(() => {
        // Aggressively clear all auth state
        logout();
        localStorage.removeItem('mirror:auth-token');
        // Clear any useLocalStorage-persisted state
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('mirror:') || key.startsWith('user-state')) {
                localStorage.removeItem(key);
            }
        });
        // Small delay to ensure state propagates before redirect
        setTimeout(() => {
            window.location.href = '/login';
        }, 100);
    }, [logout]);
    return null;
}

function AppContent() {
  useDocumentTitle();
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <CommandPalette />
      <Suspense fallback={<LoadingSkeleton />}>
        <AnimatePresence mode="wait">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/logout" element={<LogoutRedirect />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/welcome" element={<WelcomeFlow />} />
              <Route path="/daily" element={<DailyQuestion />} />
              <Route path="/daily-sync" element={<OracleSync />} />
              <Route path="/daily-ritual" element={<DailyRitual />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/vouch" element={<Vouch />} />
              <Route path="/truth-mirror" element={<TruthMirror />} />
              <Route path="/daily-insight" element={<DailyInsight />} />
              <Route path="/soul-letters" element={<SoulLetters />} />
              <Route path="/rituals" element={<Rituals />} />
              <Route path="/emotional-timeline" element={<EmotionalTimeline />} />
              <Route path="/psychology-lab" element={<PsychologyLab />} />
              <Route path="/philosophy-garden" element={<PhilosophyGarden />} />
              <Route path="/behavior-decoder" element={<BehaviorDecoder />} />
              <Route path="/shadow-work" element={<ShadowWork />} />
              <Route path="/values" element={<ValuesHierarchy />} />
              <Route path="/community" element={<CommunityReflections />} />
              <Route path="/challenges" element={<GrowthChallenges />} />
              <Route path="/relationships" element={<RelationshipMap />} />
              <Route path="/life-chapters" element={<LifeChapters />} />
              <Route path="/breathwork" element={<Breathwork />} />
              <Route path="/compatibility" element={<CompatibilityDive />} />
              <Route path="/memento-mori" element={<MortalityMeditation />} />
              <Route path="/inner-dialogue" element={<InnerDialogue />} />
              <Route path="/forgiveness" element={<ForgivenessLab />} />
              <Route path="/cognitive-restructuring" element={<CognitiveRestructuring />} />
              <Route path="/archetypes" element={<ArchetypesPage />} />
              <Route path="/eq-score" element={<EQScore />} />
              <Route path="/dreams" element={<DreamJournal />} />
              <Route path="/gratitude" element={<GratitudeVault />} />
              <Route path="/personality-dna" element={<PersonalityDNA />} />
              <Route path="/habits" element={<HabitTracker />} />
              <Route path="/vulnerability" element={<VulnerabilityIndex />} />
              <Route path="/self-sabotage" element={<SelfSabotage />} />
              <Route path="/attachment" element={<AttachmentStylePage />} />
              <Route path="/energy" element={<EnergyAudit />} />
              <Route path="/boundaries" element={<BoundaryMap />} />
              <Route path="/life-scorecard" element={<LifeScorecard />} />
              <Route path="/fears" element={<FearInventory />} />
              <Route path="/mindfulness" element={<MindfulnessTimer />} />
              <Route path="/enneagram" element={<EnneagramProfile />} />
              <Route path="/weekly-review" element={<WeeklyReview />} />
              <Route path="/somatic" element={<SomaticMap />} />
              <Route path="/inner-critic" element={<InnerCritic />} />
              <Route path="/peak-experiences" element={<PeakExperiences />} />
              <Route path="/emotional-vocabulary" element={<EmotionalVocabulary />} />
              <Route path="/projections" element={<ProjectionTracker />} />
              <Route path="/coping" element={<CopingMechanisms />} />
              <Route path="/core-beliefs" element={<CoreBeliefs />} />
              <Route path="/triggers" element={<TriggerMap />} />
              <Route path="/regulation" element={<EmotionalRegulation />} />
              <Route path="/life-purpose" element={<LifePurpose />} />
              <Route path="/resistance" element={<ResistanceJournal />} />
              <Route path="/self-compassion" element={<SelfCompassion />} />
              <Route path="/matches" element={<Matches />} />
              <Route path="/network" element={<Network />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/moral-compass" element={<MoralCompass />} />
              <Route path="/trust-score" element={<TrustScore />} />
              <Route path="/connection-depth" element={<ConnectionDepth />} />
              <Route path="/weekly-digest" element={<WeeklyDigest />} />
              <Route path="/match-profile" element={<MatchProfile />} />
              <Route path="/insights" element={<InsightsDashboard />} />
              <Route path="/truth-journal" element={<TruthJournal />} />
              <Route path="/activity" element={<ActivityFeed />} />
              <Route path="/help" element={<HelpCenter />} />
              <Route path="/journey" element={<JourneyMap />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/mood-board" element={<MoodBoard />} />
              <Route path="/mirror-session" element={<MirrorSession />} />
              <Route path="/chat" element={<ConnectionChat />} />
              <Route path="/narrative" element={<PersonalNarrative />} />
              <Route path="/comparison" element={<ComparisonView />} />
              <Route path="/time-capsule" element={<TimeCapsule />} />
              <Route path="/emotional-weather" element={<EmotionalWeather />} />
              <Route path="/insight-cards" element={<InsightCards />} />
              <Route path="/micro-journal" element={<MicroJournal />} />
              <Route path="/90-day-journey" element={<NinetyDayJourney />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </Suspense>
      <RelatedTools />
      <Footer />
      <MobileNav />
    </>
  );
}

function App() {
  return (
    <Router>
      <UserProvider>
        <ErrorBoundary>
          <ToastProvider>
            <AuthGuard>
              <AppContent />
            </AuthGuard>
          </ToastProvider>
        </ErrorBoundary>
      </UserProvider>
    </Router>
  );
}

export default App;

