import { z } from 'zod';

// ─── User Schema ───────────────────────────────────────
export const TierSchema = z.enum(['BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'DIAMOND']);

export const UserProfileSchema = z.object({
    id: z.string(),
    name: z.string().min(1),
    initials: z.string().max(3),
    email: z.string().email(),
    avatar: z.string().url().optional(),
    joinedAt: z.string().datetime(),
});

export const UserStatsSchema = z.object({
    score: z.number().min(0).max(100),
    tier: TierSchema,
    streak: z.number().min(0),
    longestStreak: z.number().min(0),
    daysOnMirror: z.number().min(0),
    connections: z.number().min(0),
    reflections: z.number().min(0),
    weeklyGrowth: z.number(),
});

// ─── Journal & Reflection ──────────────────────────────
export const JournalEntrySchema = z.object({
    id: z.string(),
    content: z.string().min(1),
    mood: z.enum(['joyful', 'peaceful', 'reflective', 'anxious', 'sad', 'angry', 'numb', 'grateful']).optional(),
    tags: z.array(z.string()).default([]),
    wordCount: z.number().min(0),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime().optional(),
});

export const ReflectionSchema = z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    depth: z.number().min(0).max(10),
    authenticity: z.number().min(0).max(100),
    createdAt: z.string().datetime(),
});

// ─── Matching ──────────────────────────────────────────
export const MatchSchema = z.object({
    id: z.string(),
    userId: z.string(),
    name: z.string(),
    initials: z.string(),
    compatibilityScore: z.number().min(0).max(100),
    sharedTraits: z.array(z.string()),
    matchType: z.enum(['soul', 'growth', 'mirror', 'shadow']),
    status: z.enum(['pending', 'active', 'dormant']),
    matchedAt: z.string().datetime(),
});

// ─── Achievements ──────────────────────────────────────
export const AchievementSchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    rarity: z.enum(['common', 'rare', 'epic', 'legendary']),
    unlockedAt: z.string().datetime().optional(),
    progress: z.number().min(0).max(100).optional(),
    icon: z.string(),
});

// ─── Settings ──────────────────────────────────────────
export const UserPreferencesSchema = z.object({
    pushNotifications: z.boolean(),
    oracleReminders: z.boolean(),
    weeklyDigest: z.boolean(),
    matchAlerts: z.boolean(),
    milestoneAlerts: z.boolean(),
    aiPersonality: z.enum(['gentle', 'direct', 'philosophical']),
    dailyReminderTime: z.string().regex(/^\d{2}:\d{2}$/),
    theme: z.enum(['dark', 'system']),
});

// ─── API Response Wrapper ──────────────────────────────
export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
    z.object({
        success: z.boolean(),
        data: dataSchema,
        error: z.string().optional(),
        meta: z.object({
            timestamp: z.string().datetime(),
            requestId: z.string().optional(),
        }).optional(),
    });

// ─── Notifications ─────────────────────────────────────
export const NotificationSchema = z.object({
    id: z.string(),
    type: z.enum(['insight', 'match', 'badge', 'journey', 'system', 'streak', 'reminder']),
    title: z.string(),
    message: z.string(),
    read: z.boolean(),
    createdAt: z.string().datetime(),
    actionUrl: z.string().optional(),
});

// ─── Type Exports ──────────────────────────────────────
export type UserProfile = z.infer<typeof UserProfileSchema>;
export type UserStats = z.infer<typeof UserStatsSchema>;
export type JournalEntry = z.infer<typeof JournalEntrySchema>;
export type Reflection = z.infer<typeof ReflectionSchema>;
export type Match = z.infer<typeof MatchSchema>;
export type Achievement = z.infer<typeof AchievementSchema>;
export type UserPreferences = z.infer<typeof UserPreferencesSchema>;
export type Notification = z.infer<typeof NotificationSchema>;
export type Tier = z.infer<typeof TierSchema>;

// ─── Validator Helper ──────────────────────────────────
export function validate<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; error: string } {
    const result = schema.safeParse(data);
    if (result.success) return { success: true, data: result.data };
    return { success: false, error: result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ') };
}
