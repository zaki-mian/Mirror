/*
  Warnings:

  - You are about to drop the `AuthenticityLog` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId,questionId]` on the table `Answer` will be added. If there are existing duplicate values, this will fail.
  - Made the column `responseTimeSeconds` on table `Answer` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `dayNumber` to the `Question` table without a default value. This is not possible if the table is not empty.
  - Added the required column `difficulty` to the `Question` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pressureLevel` to the `Question` table without a default value. This is not possible if the table is not empty.
  - Added the required column `reveals` to the `Question` table without a default value. This is not possible if the table is not empty.
  - Made the column `moralDomain` on table `Question` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Answer" DROP CONSTRAINT "Answer_userId_fkey";

-- DropForeignKey
ALTER TABLE "AuthenticityLog" DROP CONSTRAINT "AuthenticityLog_userId_fkey";

-- AlterTable
ALTER TABLE "Answer" ADD COLUMN     "authenticityMarkers" JSONB,
ADD COLUMN     "clientTimezone" TEXT,
ADD COLUMN     "complexityScore" DOUBLE PRECISION,
ADD COLUMN     "sentimentScore" DOUBLE PRECISION,
ALTER COLUMN "responseTimeSeconds" SET NOT NULL;

-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "dayNumber" INTEGER NOT NULL,
ADD COLUMN     "difficulty" INTEGER NOT NULL,
ADD COLUMN     "pressureLevel" INTEGER NOT NULL,
ADD COLUMN     "reveals" JSONB NOT NULL,
ALTER COLUMN "moralDomain" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "lastName" TEXT,
ADD COLUMN     "location" JSONB,
ADD COLUMN     "timezone" TEXT;

-- DropTable
DROP TABLE "AuthenticityLog";

-- CreateTable
CREATE TABLE "UserQuestionState" (
    "userId" TEXT NOT NULL,
    "currentDay" INTEGER NOT NULL DEFAULT 1,
    "lastAnsweredAt" TIMESTAMP(3),
    "nextAvailableAt" TIMESTAMP(3),
    "streakDays" INTEGER NOT NULL DEFAULT 0,
    "totalAnswered" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserQuestionState_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "UserDailyQuestion" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "dayNumber" INTEGER NOT NULL,
    "availableAt" TIMESTAMP(3) NOT NULL,
    "answered" BOOLEAN NOT NULL DEFAULT false,
    "answeredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserDailyQuestion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthenticityScore" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "overallScore" DOUBLE PRECISION NOT NULL,
    "tier" "Tier" NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "responseTimeScore" DOUBLE PRECISION,
    "languageScore" DOUBLE PRECISION,
    "sacrificeScore" DOUBLE PRECISION,
    "contradictionScore" DOUBLE PRECISION,
    "pressureScore" DOUBLE PRECISION,
    "recognitionScore" DOUBLE PRECISION,
    "networkScore" DOUBLE PRECISION,
    "consistencyScore" DOUBLE PRECISION,
    "components" JSONB NOT NULL,
    "flags" JSONB,
    "answersAnalyzed" INTEGER NOT NULL,
    "lastAnalyzedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AuthenticityScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthenticityFlag" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "flagType" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "evidence" JSONB,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuthenticityFlag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnswerAnalysis" (
    "id" TEXT NOT NULL,
    "answerId" TEXT NOT NULL,
    "wordCount" INTEGER,
    "sentenceCount" INTEGER,
    "avgWordLength" DOUBLE PRECISION,
    "uncertaintyMarkers" INTEGER,
    "absoluteMarkers" INTEGER,
    "selfReflectionMarkers" INTEGER,
    "sentimentScore" DOUBLE PRECISION,
    "complexityScore" DOUBLE PRECISION,
    "emotionalIntensity" DOUBLE PRECISION,
    "fleschReadingEase" DOUBLE PRECISION,
    "lexicalDiversity" DOUBLE PRECISION,
    "containsContradiction" BOOLEAN,
    "showsNuance" BOOLEAN,
    "demonstratesGrowth" BOOLEAN,
    "authenticityMarkers" JSONB,
    "analyzedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnswerAnalysis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ValueProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "honesty" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "loyalty" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "altruism" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "justice" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "care" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "fairness" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "authority" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "purity" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "liberty" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "sacrificeWillingness" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "conflictAvoidance" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "empathy" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "pragmatism" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "idealism" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "transparency" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "vulnerabilityComfort" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "reciprocity" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "forgiveness" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "accountability" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "authenticity" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "individualism" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "collectivism" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "tradition" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "progress" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "harmony" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "competition" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "selfAwareness" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "growthOrientation" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "nuanceAppreciation" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "consistency" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "vector" JSONB NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "answersAnalyzed" INTEGER NOT NULL DEFAULT 0,
    "lastUpdated" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ValueProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Match" (
    "id" TEXT NOT NULL,
    "userAId" TEXT NOT NULL,
    "userBId" TEXT NOT NULL,
    "resonanceScore" DOUBLE PRECISION NOT NULL,
    "valueSimilarity" DOUBLE PRECISION NOT NULL,
    "complementarity" DOUBLE PRECISION NOT NULL,
    "authenticityWeight" DOUBLE PRECISION NOT NULL,
    "temporalOverlap" DOUBLE PRECISION NOT NULL,
    "geographicProximity" DOUBLE PRECISION NOT NULL,
    "alignmentDetails" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "revealedByA" BOOLEAN NOT NULL DEFAULT false,
    "revealedByB" BOOLEAN NOT NULL DEFAULT false,
    "revealedAt" TIMESTAMP(3),
    "messagesSent" INTEGER NOT NULL DEFAULT 0,
    "lastMessageAt" TIMESTAMP(3),
    "metAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Match_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MatchNotification" (
    "id" TEXT NOT NULL,
    "matchId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "notifiedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "viewedAt" TIMESTAMP(3),

    CONSTRAINT "MatchNotification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MatchFeedback" (
    "id" TEXT NOT NULL,
    "matchId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "feedbackType" TEXT NOT NULL,
    "matchQuality" INTEGER,
    "authenticityMatch" BOOLEAN,
    "wouldRecommend" BOOLEAN,
    "comments" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MatchFeedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserDailyQuestion_userId_dayNumber_key" ON "UserDailyQuestion"("userId", "dayNumber");

-- CreateIndex
CREATE UNIQUE INDEX "AuthenticityScore_userId_key" ON "AuthenticityScore"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "AnswerAnalysis_answerId_key" ON "AnswerAnalysis"("answerId");

-- CreateIndex
CREATE UNIQUE INDEX "ValueProfile_userId_key" ON "ValueProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Match_userAId_userBId_key" ON "Match"("userAId", "userBId");

-- CreateIndex
CREATE UNIQUE INDEX "MatchNotification_matchId_userId_key" ON "MatchNotification"("matchId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "MatchFeedback_matchId_userId_feedbackType_key" ON "MatchFeedback"("matchId", "userId", "feedbackType");

-- CreateIndex
CREATE UNIQUE INDEX "Answer_userId_questionId_key" ON "Answer"("userId", "questionId");

-- AddForeignKey
ALTER TABLE "Answer" ADD CONSTRAINT "Answer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserQuestionState" ADD CONSTRAINT "UserQuestionState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserDailyQuestion" ADD CONSTRAINT "UserDailyQuestion_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserDailyQuestion" ADD CONSTRAINT "UserDailyQuestion_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthenticityScore" ADD CONSTRAINT "AuthenticityScore_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnswerAnalysis" ADD CONSTRAINT "AnswerAnalysis_answerId_fkey" FOREIGN KEY ("answerId") REFERENCES "Answer"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ValueProfile" ADD CONSTRAINT "ValueProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_userAId_fkey" FOREIGN KEY ("userAId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_userBId_fkey" FOREIGN KEY ("userBId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatchNotification" ADD CONSTRAINT "MatchNotification_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatchNotification" ADD CONSTRAINT "MatchNotification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatchFeedback" ADD CONSTRAINT "MatchFeedback_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatchFeedback" ADD CONSTRAINT "MatchFeedback_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
