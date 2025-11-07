
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const manifestoContent = `
## I. Core Philosophy

The EXAMULATOR Method is an accelerated learning system designed to achieve subject matter mastery in compressed timeframes. It is built on a single core philosophy: **"Learn by Building, Teach by Testing."**

Inspired by the Nobel Prize-winning research of cognitive scientists and behavioral economists like **Daniel Kahneman**, this system moves beyond passive memorization. It acknowledges that human beings often make irrational decisions and learn through biased heuristics. Our method is engineered to counter these tendencies. The user actively constructs their knowledge by building the very tool they use to study. The system then reinforces this knowledge by continuously testing for deep conceptual understanding, not just recall. This creates a powerful feedback loop where learning, application, and assessment are a single, unified process.

This document outlines the four pillars of the method, which serve as the blueprint for creating custom, AI-powered study systems.

---

## II. The Four Pillars

### Pillar 1: Concept Bottleneck Identification

**Principle:** Most learning failures occur at a few critical "bottleneck" concepts—ideas that link multiple chapters or are notoriously difficult. Traditional linear study methods often fail to address these bottlenecks directly.

**Implementation:**
- **Curriculum Analysis:** Before development, the curriculum is analyzed to identify these high-leverage bottleneck concepts.
- **Dedicated Reference Cards:** Create standalone, easily accessible "Reference Cards" or "Study Guides" that distill these complex topics into first principles. These guides should use analogies, comparison tables, and clear definitions to deconstruct the bottleneck.
- **Interlinking:** Questions within the mock exams should be designed to test the connections between these core concepts, forcing the user to think laterally, not just linearly.

**Goal:** To transform the most challenging parts of a curriculum into the most well-understood, creating a solid foundation for all other knowledge.

### Pillar 2: Harder-Than-Real Mock Exams

**Principle:** Practicing under conditions that are more demanding than the actual test environment builds resilience and makes the real exam feel significantly easier.

**Implementation:**
- **High-Quality Question Bank:** Assemble a question bank sourced from official textbooks, past papers, and reference materials. Questions should be vetted for accuracy and difficulty.
- **Timed Environment:** All mock exams should be timed, simulating the pressure of the real exam. The duration can be adjusted to be slightly more aggressive than the official time limit.
- **Scoring & Feedback:** Provide immediate scoring upon completion, with clear pass/fail indicators based on official grading.

**Goal:** To move beyond simple content review and build true "test fitness," ensuring the user is prepared for the pressure, time constraints, and question style of the official exam.

### Pillar 3: AI-Powered Dynamic Questions

**Principle:** True understanding is demonstrated not just by knowing the right answer, but by knowing *why* the wrong answers are wrong. Static question banks have limited teaching potential. This is our application of the science of immediate error correction.

**Implementation:**
- **Genkit-Powered Workflow:** Create a generative AI flow (using a framework like Genkit) to dynamically generate new multiple-choice questions on demand.
- **The "Why" Mandate:** The core of the AI prompt must instruct the model to provide a detailed explanation for **every option**, clarifying both why the correct answer is right and why the distractors are incorrect. This is the single most important part of the AI's task.
- **Source of Truth:** The AI flow must be grounded in the official textbook content, which is passed into the prompt as the absolute source of truth to ensure accuracy and relevance.

**Goal:** To create a "teaching machine" that doesn't just assess knowledge but actively deepens it with every question, turning every wrong answer into a learning opportunity.

### Pillar 4: Adaptive Knowledge Gap Training

**Principle:** Post-failure study should be targeted and efficient. After failing an exam, a user knows their weak areas; the system should adapt to this feedback.

**Implementation:**
- **Chapter-Based Tagging:** All questions in the static question bank must be tagged with their relevant chapter or topic.
- **User-Selection UI:** Before initiating a dynamic AI quiz, present the user with a list of all available chapters. Allow them to select the specific areas where they feel weak.
- **Focused AI Prompting:** The user's chapter selection is fed into the AI prompt. The AI is instructed to generate questions focused *only* on the topics within those selected chapters, using the corresponding textbook content as its context.

**Goal:** To transform the AI quiz from a general assessment tool into a personalized, high-intensity training system that directly targets and reinforces a user's specific knowledge gaps.

---

## III. Conclusion

The EXAMULATOR Method is a repeatable system for any academic or professional curriculum. By combining structured content (Pillars 1 & 2) with dynamic, intelligent reinforcement (Pillars 3 & 4), it creates a learning environment that is more efficient, engaging, and effective than traditional study methods.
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

    