
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const manifestoContent = `
## I. Core Philosophy: Learn by Building, Teach by Testing

The EXAMULATOR Method is an accelerated learning system designed for mastery in compressed timeframes. It is built on a single, powerful philosophy: instead of passive memorization, the user actively constructs their knowledge by building the very tool they use to study. The system then reinforces this knowledge by continuously testing for deep conceptual understanding, not just recall. This creates a feedback loop where learning, application, and assessment are a single, unified process. This document outlines the four pillars of the method, which serve as the blueprint for creating custom, AI-powered study systems.

---

## II. The Four Pillars

### Pillar 1: Concept Bottleneck Identification

**Principle:** Most learning failures occur at a few critical "bottleneck" concepts—ideas that are notoriously difficult or link multiple topics. Traditional study methods often fail to address these directly.

**Implementation:**
- **Curriculum Analysis:** We analyze the curriculum to identify these high-leverage bottleneck concepts.
- **Dedicated Reference Cards:** We create standalone "Reference Cards" that distill these complex topics into first principles using analogies, comparison tables, and clear definitions.
- **Interlinking:** Mock exam questions are designed to test the connections between these core concepts, forcing lateral thinking, not just linear recall.

**Goal:** To transform the most challenging parts of a curriculum into the most well-understood, creating a solid foundation for all other knowledge.

### Pillar 2: Harder-Than-Real Mock Exams

**Principle:** Practicing under conditions more demanding than the actual test environment builds resilience and makes the real exam feel significantly easier.

**Implementation:**
- **High-Quality Question Bank:** We assemble a question bank from official textbooks, past papers, and reference materials, vetted for accuracy and difficulty.
- **Timed Environment:** All mock exams are timed to simulate real exam pressure, with durations that can be adjusted to be slightly more aggressive than the official limit.
- **Immediate Feedback:** Instant scoring with clear pass/fail indicators based on official grading.

**Goal:** To build true "test fitness"—preparing the user for the pressure, time constraints, and question style of the official exam.

### Pillar 3: AI-Powered Dynamic Questions (The Science)

**Principle:** True understanding is not just knowing the right answer, but knowing *why* the wrong answers are wrong. This is the science of immediate error correction.

**Implementation:**
- **Genkit-Powered Workflow:** A generative AI flow creates new multiple-choice questions on demand.
- **The "Why" Mandate:** The AI is instructed to provide a detailed explanation for **every option**, clarifying why the correct answer is right and why the distractors are incorrect. This prevents the user from reinforcing incorrect knowledge.
- **Source of Truth:** The AI is grounded in official textbook content to ensure accuracy and relevance.

**Goal:** To create a "teaching machine" that doesn't just assess, but actively deepens knowledge with every question, turning every wrong answer into a powerful learning opportunity.

### Pillar 4: Adaptive Knowledge Gap Training

**Principle:** Post-failure study should be targeted and efficient. The system must adapt to a user's specific weak areas.

**Implementation:**
- **Chapter-Based Tagging:** All questions in the static bank are tagged with their relevant chapter.
- **User-Selection UI:** Before an AI quiz, the user selects the specific chapters where they feel weak.
- **Focused AI Prompting:** The user's selection is fed into the AI prompt, instructing it to generate questions focused *only* on those topics.

**Goal:** To transform the AI quiz from a general assessment tool into a personalized, high-intensity training system that directly targets and reinforces a user's specific knowledge gaps.

---

## III. Conclusion

The EXAMULATOR Method is a repeatable system for any curriculum. By combining structured content (Pillars 1 & 2) with dynamic, intelligent reinforcement (Pillars 3 & 4), it creates a learning environment that is more efficient, engaging, and effective than traditional study methods.
`;

// A simple markdown to HTML converter
function markdownToHtml(md: string) {
    // This is a simplified parser. For a real app, a library like 'marked' or 'react-markdown' would be better.
    return md
        .replace(/^##\s+(.*)/gm, '<h2 class="text-2xl font-bold mt-8 mb-4">$1</h2>')
        .replace(/^###\s+(.*)/gm, '<h3 class="text-xl font-semibold mt-6 mb-3">$1</h3>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/^- (.*)/gm, '<li class="ml-6 mb-2">$1</li>')
        .replace(/<\/li>\n<li/g, '</li><li') // Compact list items
        .replace(/(<li.*<\/li>)/gs, '<ul>$1</ul>')
        .replace(/\n/g, '<br />')
        .replace(/<br \/>---<br \/>/g, '<hr class="my-8 border-gray-300" />');
}

export default function WhitepaperPage() {
  return (
    <main className="bg-gray-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
            <Link href="/pitchdeck" passHref>
                <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Pitch Deck
                </Button>
            </Link>
        </div>
        <Card className="shadow-lg">
          <CardHeader className="text-center bg-gray-50 p-8">
            <FileText className="mx-auto h-12 w-12 text-primary" />
            <CardTitle className="font-headline text-3xl md:text-4xl font-extrabold text-gray-900 mt-4">
              The EXAMULATOR Method: A Manifesto
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 md:p-12 prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <div dangerouslySetInnerHTML={{ __html: markdownToHtml(manifestoContent) }} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
