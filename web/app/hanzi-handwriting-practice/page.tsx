import type { Metadata } from 'next';

import { FeatureI18n } from '../feature-i18n';
import { InnerLayout } from '../inner-layout';
import styles from '../inner-layout.module.css';
import { TelegramStudyRedirect } from '../telegram-study-redirect';

export const metadata: Metadata = {
  title: 'Hanzi handwriting practice — Chinese Laoshi',
  description:
    'Draw Chinese characters in the browser with stroke feedback. Stroke-order practice, finger or mouse — free, no app install.',
  alternates: { canonical: 'https://chineselaoshi.slavoyar.tech/hanzi-handwriting-practice' },
};

const hanziFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is hanzi handwriting practice free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Handwriting and stroke-order modes are free in the browser, including on phone and tablet.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need a separate writing app?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Chinese Laoshi runs in your browser. You draw with touch or mouse on the same site as your flashcards.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I practice only my own characters?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Build word groups with the characters you care about, then open handwriting mode for that deck.',
      },
    },
  ],
};

export default function HanziHandwritingPracticePage() {
  return (
    <InnerLayout
      before={
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(hanziFaqJsonLd) }}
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
        <h1 data-i18n="hanziTitle">Hanzi handwriting practice</h1>
        <p className={styles.lead} data-i18n="hanziPitch">
          Draw Chinese characters in the browser and get stroke feedback as you write. Finger on a
          phone or tablet, mouse on desktop — no extra app.
        </p>
        <a className={styles.cta} href="/app" data-i18n="cta">
          Start practicing
        </a>
      </div>

      <div data-reveal data-reveal-delay="40">
        <h2 data-i18n="hanziWhoTitle">Who this is for</h2>
        <p data-i18n="hanziWhoBody">
          Use handwriting practice when you already know a character on a card but still hesitate when
          writing it. It fits HSK homework, textbook lists, and personal vocabulary you add yourself —
          not a one-size-fits-all course.
        </p>
      </div>

      <div data-reveal data-reveal-delay="50">
        <h2 data-i18n="hanziStrokeTitle">Stroke feedback</h2>
        <p data-i18n="hanziStrokeBody">
          Handwriting mode watches each stroke you draw. Use it to train muscle memory for characters
          in your word groups, not just to recognize them on a card.
        </p>
      </div>

      <div data-reveal data-reveal-delay="40">
        <h2 data-i18n="hanziOrderTitle">Stroke order</h2>
        <p data-i18n="hanziOrderBody">
          Stroke-order practice walks through the sequence for each character in a group. It is a
          separate study mode from flashcard quizzes, so you can focus on writing before you quiz
          readings or meanings.
        </p>
      </div>

      <div data-reveal>
        <h2 data-i18n="hanziDevicesTitle">Phone, tablet, or desktop</h2>
        <p data-i18n="hanziDevicesBody">
          Draw with your finger on a touch screen or with a mouse on a computer. The same handwriting
          pad runs in the browser on all of them — nothing to install from an app store.
        </p>
      </div>

      <div data-reveal data-reveal-delay="40">
        <h2 data-i18n="hanziHowTitle">How a handwriting session works</h2>
        <ol>
          <li data-i18n="hanziHow1">Open the study app and pick a word group (or try the demo).</li>
          <li data-i18n="hanziHow2">Choose handwriting or stroke-order mode for that group.</li>
          <li data-i18n="hanziHow3">Draw each character; use the feedback to correct strokes and order.</li>
          <li data-i18n="hanziHow4">
            Switch to pinyin or translation drills when you want recognition practice.
          </li>
        </ol>
      </div>

      <div data-reveal>
        <h2 data-i18n="hanziFaqTitle">Handwriting FAQ</h2>
        <dl className={styles.faq}>
          <dt data-i18n="hanziFaqFreeQ">Is hanzi handwriting practice free?</dt>
          <dd data-i18n="hanziFaqFreeA">
            Yes. Handwriting and stroke-order modes are free in the browser, including on phone and
            tablet.
          </dd>
          <dt data-i18n="hanziFaqAppQ">Do I need a separate writing app?</dt>
          <dd data-i18n="hanziFaqAppA">
            No. Chinese Laoshi runs in your browser. You draw with touch or mouse on the same site as
            your flashcards.
          </dd>
          <dt data-i18n="hanziFaqGroupsQ">Can I practice only my own characters?</dt>
          <dd data-i18n="hanziFaqGroupsA">
            Yes. Build word groups with the characters you care about, then open handwriting mode for
            that deck.
          </dd>
        </dl>
      </div>

      <nav className={styles.cross} aria-label="More" data-reveal>
        <a href="/mandarin-flashcards" data-i18n="crossFlash">
          Mandarin flashcards
        </a>
        <span aria-hidden="true">·</span>
        <a href="/about" data-i18n="crossAbout">
          About
        </a>
      </nav>
    </InnerLayout>
  );
}
