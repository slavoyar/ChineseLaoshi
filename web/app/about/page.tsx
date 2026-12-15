import type { Metadata } from 'next';

import { InnerLayout } from '../inner-layout';
import layout from '../inner-layout.module.css';
import { AboutI18n } from './about-i18n';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About Chinese Laoshi',
  description:
    'Chinese Laoshi is a free browser app for hanzi handwriting and Mandarin flashcards. Open source, no install.',
  alternates: { canonical: 'https://chineselaoshi.slavoyar.tech/about' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Chinese Laoshi',
      alternateName: ['中国老师', 'chineselaoshi.slavoyar.tech'],
      url: 'https://chineselaoshi.slavoyar.tech/',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is Chinese Laoshi free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Chinese Laoshi is completely free to use, including handwriting practice, translation drills, and custom flashcard decks.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need to install an app?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Chinese Laoshi runs in your web browser on phone, tablet, or desktop — no download or app store required.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I create my own flashcard decks?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Build custom word groups with Chinese characters, pinyin, and translations, then study them with handwriting or translation modes.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does hanzi handwriting practice work on phones?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Draw characters with your finger on a phone or tablet, or with a mouse on desktop, and get stroke-order feedback.',
          },
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <InnerLayout
      before={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
          <AboutI18n />
        </>
      }
      nav={
        <a className={layout.navLink} href="/app" data-i18n="backToApp" data-testid="about-back-link">
          Back to app
        </a>
      }
    >
      <div data-reveal>
        <h1 data-i18n="title" data-testid="about-heading">
          About Chinese Laoshi
        </h1>
        <p data-i18n="intro">
          Chinese Laoshi (中国老师) helps you write Chinese characters online and drill Mandarin
          translations with your own flashcards — free, in the browser on phone, tablet, or desktop.
        </p>
      </div>

      <div data-reveal data-reveal-delay="60">
        <h2 data-i18n="featuresTitle">Features</h2>
        <ul>
          <li>
            <strong className={styles.strong} data-i18n="handwritingFeatureLead">
              Handwriting practice
            </strong>
            <span data-i18n="handwritingFeatureBody">
              {' — write Chinese characters with touch or mouse and get stroke feedback.'}
            </span>
          </li>
          <li>
            <strong className={styles.strong} data-i18n="translationFeatureLead">
              Translation drills
            </strong>
            <span data-i18n="translationFeatureBody">
              {' — review meanings and strengthen recall with flashcard study modes.'}
            </span>
          </li>
          <li>
            <strong className={styles.strong} data-i18n="customGroupsFeatureLead">
              Custom word groups
            </strong>
            <span data-i18n="customGroupsFeatureBody">
              {' — build your own card decks with characters, pinyin, and translations.'}
            </span>
          </li>
        </ul>
      </div>

      <div data-reveal data-reveal-delay="40">
        <h2 data-i18n="howItWorksTitle">How it works</h2>
        <ol>
          <li data-i18n="howItWorksStep1">Open the app in your browser and try study modes in demo.</li>
          <li data-i18n="howItWorksStep2">Create word groups with characters, pinyin, and translations.</li>
          <li data-i18n="howItWorksStep3">Practice hanzi handwriting or run translation flashcard drills.</li>
          <li data-i18n="howItWorksStep4">Sign up free to save your vocabulary across devices.</li>
        </ol>
      </div>

      <div data-reveal>
        <h2 data-i18n="faqTitle" data-testid="about-faq">
          FAQ
        </h2>
        <dl className={styles.faq}>
          <dt data-i18n="faqFreeQuestion">Is Chinese Laoshi free?</dt>
          <dd data-i18n="faqFreeAnswer">
            Yes. Chinese Laoshi is completely free, including handwriting practice, translation drills,
            and custom flashcard decks.
          </dd>
          <dt data-i18n="faqInstallQuestion">Do I need to install an app?</dt>
          <dd data-i18n="faqInstallAnswer">
            No. It runs in your web browser on phone, tablet, or desktop — no download required.
          </dd>
          <dt data-i18n="faqDecksQuestion">Can I create my own flashcard decks?</dt>
          <dd data-i18n="faqDecksAnswer">
            Yes. Build custom word groups with characters, pinyin, and translations, then study them
            with handwriting or translation modes.
          </dd>
          <dt data-i18n="faqPhoneQuestion">Does handwriting practice work on phones?</dt>
          <dd data-i18n="faqPhoneAnswer">
            Yes. Draw characters with your finger on a phone or tablet, or with a mouse on desktop, and
            get stroke-order feedback.
          </dd>
        </dl>
      </div>

      <div data-reveal>
        <h2 data-i18n="openSourceTitle">Open source</h2>
        <p>
          <span data-i18n="openSourceBody">The project is open source on</span>{' '}
          <a href="https://github.com/slavoyar/ChineseLaoshi">GitHub</a>.
        </p>
      </div>

      <div className={styles.panel} data-reveal>
        <p>
          <strong data-i18n="contactTitle">Contact</strong>
        </p>
        <p>
          <span data-i18n="emailLabel">Email:</span>{' '}
          <a href="mailto:slavoyarmc@gmail.com">slavoyarmc@gmail.com</a>
        </p>
        <p>
          <span data-i18n="githubLabel">GitHub:</span>{' '}
          <a href="https://github.com/slavoyar/ChineseLaoshi">github.com/slavoyar/ChineseLaoshi</a>
        </p>
        <p>
          <span data-i18n="appLabel">App:</span>{' '}
          <a href="https://chineselaoshi.slavoyar.tech/app">chineselaoshi.slavoyar.tech/app</a>
        </p>
      </div>
    </InnerLayout>
  );
}
