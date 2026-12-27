import { ArrowRight, BookOpen, Keyboard, Lock, Repeat, Shuffle } from 'lucide-react';
import Link from 'next/link';

import { IS_SIGN_UP_ENABLED } from '@/app/auth/const';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';

import { DemoFlashcard } from './components/demo-flashcard';

// The proxy sends signed-out visitors to the auth page, and signed-in users straight to their books
const APP_PATH = '/books';
const CTA_LABEL = IS_SIGN_UP_ENABLED ? 'Get started' : 'Sign in';

const STEPS = [
  {
    title: 'Create a book',
    description: 'Keep related words together, with one book for a course, an exam, or a trip.',
  },
  {
    title: 'Add your words',
    description: 'Save each word with a front and a back, plus a memo for examples or hints.',
  },
  {
    title: 'Study with flashcards',
    description: 'Flip through the deck, mark what you know, and keep going until it sticks.',
  },
];

const FEATURES = [
  {
    icon: Repeat,
    title: 'Review what you missed',
    description: 'After each round, restart with only the words you are still learning.',
  },
  {
    icon: Shuffle,
    title: 'Shuffle the deck',
    description: 'Mix up the order so you learn the word, not its position in the list.',
  },
  {
    icon: Keyboard,
    title: 'Study from the keyboard',
    description: 'Press Space to flip a card and the arrow keys to move between cards.',
  },
  {
    icon: Lock,
    title: 'Private to your account',
    description: 'Only you can see the books and words you create.',
  },
];

/**
 * Home page
 */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <BookOpen className="size-5" aria-hidden />
          Vocarow
        </Link>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href={APP_PATH}>Sign in</Link>
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div className="grid justify-items-start gap-6">
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Your vocabulary, one card at a time.
            </h1>
            <p className="max-w-prose text-lg text-muted-foreground">
              Build your own vocabulary books and study them with flashcards, so you spend your time
              on the words you have not learned yet.
            </p>
            <Button asChild size="lg">
              <Link href={APP_PATH}>
                {CTA_LABEL}
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <DemoFlashcard />
        </section>

        <section className="bg-muted">
          <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="mb-8 text-2xl font-bold tracking-tight">How it works</h2>
            <ol className="grid gap-8 md:grid-cols-3">
              {STEPS.map(({ title, description }, index) => (
                <li key={title} className="grid content-start gap-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    Step {index + 1}
                  </span>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
          <h2 className="mb-8 text-2xl font-bold tracking-tight">Built for regular practice</h2>
          <ul className="grid gap-8 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
                <div className="grid content-start gap-1">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-6 px-4 py-12 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight">Start your first book.</h2>
            <Button asChild size="lg" variant="secondary">
              <Link href={APP_PATH}>
                {CTA_LABEL}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-4 py-6 text-sm text-muted-foreground sm:px-6">
        Vocarow
      </footer>
    </div>
  );
}
