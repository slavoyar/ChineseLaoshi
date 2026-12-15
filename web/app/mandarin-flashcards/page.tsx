import type { Metadata } from 'next';

import { FeatureI18n } from '../feature-i18n';
import { InnerLayout } from '../inner-layout';
import styles from '../inner-layout.module.css';
import { TelegramStudyRedirect } from '../telegram-study-redirect';

export const metadata: Metadata = {
  title: 'Mandarin flashcards — Chinese Laoshi',
  description:
    'Drill your own Mandarin cards: character, pinyin, and translation. Pinyin, translation, and mixed quiz modes — free, no app install.',
  alternates: { canonical: 'https://chineselaoshi.slavoyar.tech/mandarin-flashcards' },
};

const flashFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Are Mandarin flashcards free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Custom decks and quiz modes are free in the browser with no app install.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need a built-in HSK list?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. You add the vocabulary you study. That keeps decks aligned with your class or textbook instead of a fixed list you do not use.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is this different from handwriting practice?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Flashcard modes quiz reading and meaning. Handwriting modes train writing strokes and order. Use both on the same word groups when you want full coverage.',
      },
    },
  ],
};

export default function MandarinFlashcardsPage() {
  return (
    <InnerLayout
      before={
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(flashFaqJsonLd) }}
          />
          <TelegramStudyRedirect />
          <FeatureI18n />
        </>
      }
      nav={
        <a className={styles.navLink} href="/" data-i18n="home">
          Home
        </a>
      }
    >
      <div data-reveal>
        <h1 data-i18n="flashTitle">Mandarin flashcards</h1>
        <p className={styles.lead} data-i18n="flashPitch">
          Drill your own cards with character, pinyin, and translation on each card. Choose a quiz
          mode — not a drawing pad.
        </p>
        <a className={styles.cta} href="/app" data-i18n="cta">
          Start practicing
        </a>
      </div>

      <div data-reveal data-reveal-delay="40">
        <h2 data-i18n="flashWhoTitle">Who this is for</h2>
        <p data-i18n="flashWhoBody">
          Flashcard drills help when you need faster recall of readings and meanings. Keep handwriting
          for writing muscle memory; use these modes when you want short quiz rounds on the same
          vocabulary.
        </p>
      </div>

      <div data-reveal data-reveal-delay="50">
        <h2 data-i18n="flashSidesTitle">What is on each card</h2>
        <p data-i18n="flashSidesBody">
          Every card in a word group stores a Chinese character, pinyin, and a translation. You study
          that triple with quiz modes instead of handwriting — the same deck can power both kinds of
          practice.
        </p>
      </div>

      <div data-reveal data-reveal-delay="40">
        <h2 data-i18n="flashModesTitle">Pinyin, translation, and mixed drills</h2>
        <p data-i18n="flashModesBody">
          Pinyin mode asks for the reading. Translation mode asks for the meaning. Mixed mode rotates
          prompts so a session is not the same question type every time.
        </p>
      </div>

      <div data-reveal>
        <h2 data-i18n="flashDecksTitle">Custom decks</h2>
        <p data-i18n="flashDecksBody">
          Build word groups, add cards, then drill only that deck. Organize by textbook chapter, HSK
          band, or topic. Sign up free if you want the same vocabulary on more than one device.
        </p>
      </div>

      <div data-reveal data-reveal-delay="40">
        <h2 data-i18n="flashHowTitle">How a flashcard session works</h2>
        <ol>
          <li data-i18n="flashHow1">
            Create or open a word group with character, pinyin, and translation on each card.
          </li>
          <li data-i18n="flashHow2">Pick pinyin, translation, or mixed quiz mode.</li>
          <li data-i18n="flashHow3">
            Answer prompts for that deck until you want a break or a handwriting round.
          </li>
          <li data-i18n="flashHow4">
            Come back later — signed-in progress stays with your account across devices.
          </li>
        </ol>
      </div>

      <div data-reveal>
        <h2 data-i18n="flashFaqTitle">Flashcards FAQ</h2>
        <dl className={styles.faq}>
          <dt data-i18n="flashFaqFreeQ">Are Mandarin flashcards free?</dt>
          <dd data-i18n="flashFaqFreeA">
            Yes. Custom decks and quiz modes are free in the browser with no app install.
          </dd>
          <dt data-i18n="flashFaqHsKQ">Do I need a built-in HSK list?</dt>
          <dd data-i18n="flashFaqHsKA">
            No. You add the vocabulary you study. That keeps decks aligned with your class or textbook
            instead of a fixed list you do not use.
          </dd>
          <dt data-i18n="flashFaqVsHanziQ">How is this different from handwriting practice?</dt>
          <dd data-i18n="flashFaqVsHanziA">
            Flashcard modes quiz reading and meaning. Handwriting modes train writing strokes and
            order. Use both on the same word groups when you want full coverage.
          </dd>
        </dl>
      </div>

      <nav className={styles.cross} aria-label="More" data-reveal>
        <a href="/hanzi-handwriting-practice" data-i18n="crossHanzi">
          Hanzi handwriting practice
        </a>
        <span aria-hidden="true">·</span>
        <a href="/about" data-i18n="crossAbout">
          About
        </a>
      </nav>
    </InnerLayout>
  );
}
