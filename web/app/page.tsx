import type { Metadata } from 'next';

import { homeFontVariables } from './home-fonts';
import { HomeI18n } from './home-i18n';
import { HomeMotion } from './home-motion';
import styles from './home.module.css';
import { SiteBrand } from './site-brand';
import { SiteFooter } from './site-footer';
import { TelegramStudyRedirect } from './telegram-study-redirect';

export const metadata: Metadata = {
  title: 'Free hanzi practice in your browser — Chinese Laoshi',
  description:
    'Write Chinese characters and drill translations with your own flashcards. Free, no app install.',
  alternates: { canonical: 'https://chineselaoshi.slavoyar.tech/' },
};

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Chinese Laoshi',
      alternateName: ['中国老师', 'chineselaoshi.slavoyar.tech'],
      url: 'https://chineselaoshi.slavoyar.tech/',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Chinese Laoshi',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://chineselaoshi.slavoyar.tech/',
    },
  ],
};

export default function HomePage() {
  return (
    <div className={`${styles.root} ${homeFontVariables}`} data-landing-root>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <TelegramStudyRedirect />
      <HomeI18n />
      <HomeMotion />

      <header className={styles.header}>
        <div className={styles.bar}>
          <SiteBrand tone="onDark" className={styles.navBrand} />
          <div className={styles.nav}>
            <a className={styles.navLink} href="/about" data-i18n="about">
              About
            </a>
            <a className={styles.ctaNav} href="/app" data-i18n="cta">
              Start practicing
            </a>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-label="Chinese Laoshi">
          <div className={styles.heroMedia} aria-hidden="true">
            <picture>
              <source media="(max-width: 40rem)" srcSet="/marketing/hero-calligraphy-md.jpg" />
              <img
                src="/marketing/hero-calligraphy.jpg"
                alt=""
                width={1920}
                height={1280}
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className={styles.heroScrim} aria-hidden="true" />
          <p className={styles.heroWatermark} lang="zh-Hans" aria-hidden="true">
            字
          </p>

          <div className={styles.heroInner}>
            <p className={styles.heroBrand} lang="zh-Hans">
              中国老师
            </p>
            <p className={styles.heroBrandEn}>Chinese Laoshi</p>
            <h1 data-i18n="title">Free hanzi practice in your browser</h1>
            <p className={styles.pitch} data-i18n="pitch">
              Chinese Laoshi (中国老师) helps you write Chinese characters online and drill Mandarin
              translations with custom flashcard decks — free, on phone, tablet, or desktop. No app
              install.
            </p>
            <span className={styles.heroStroke} aria-hidden="true" />
            <a className={styles.cta} href="/app" data-i18n="cta">
              Start practicing
            </a>
          </div>
        </section>

        <div className={styles.band}>
          <div className={styles.wide}>
            <p className={styles.sectionEyebrow} data-reveal="fade" data-i18n="eyebrowPractice">
              Practice
            </p>
            <div className={styles.featureGrid}>
              <section className={styles.feature} data-reveal="left">
                <h2>
                  <a
                    className={styles.featureTitleLink}
                    href="/hanzi-handwriting-practice"
                    data-i18n="handwritingTitle"
                  >
                    Hanzi handwriting practice
                  </a>
                </h2>
                <p data-i18n="handwritingBody">
                  Write Chinese characters in your browser with stroke feedback. Draw with your
                  finger on a phone or tablet, or with a mouse on desktop. Stroke-order feedback is
                  part of handwriting practice — no extra app.
                </p>
              </section>

              <section
                className={styles.feature}
                data-reveal="right"
                data-reveal-delay="80"
              >
                <h2>
                  <a
                    className={styles.featureTitleLink}
                    href="/mandarin-flashcards"
                    data-i18n="flashcardsTitle"
                  >
                    Mandarin flashcards
                  </a>
                </h2>
                <p data-i18n="flashcardsBody">
                  Drill Mandarin translations with your own flashcards. Review meanings and
                  strengthen recall with flashcard study modes — character, pinyin, and translation
                  on each card.
                </p>
              </section>
            </div>
          </div>
        </div>

        <section className={styles.modesSection} data-reveal="clip">
          <div className={styles.wide}>
            <p className={styles.sectionEyebrow} data-i18n="eyebrowModes">
              Modes
            </p>
            <h2 data-i18n="modesTitle">Study modes</h2>
            <p data-i18n="modesIntro">
              Pick handwriting, stroke order, pinyin, translation, or mixed practice for all groups.
            </p>
            <dl className={styles.modes} data-reveal="stagger">
              <div>
                <dt data-i18n="modeWrite">Handwriting</dt>
                <dd data-i18n="modeWriteBody">
                  Write Chinese characters with touch or mouse and get stroke feedback.
                </dd>
              </div>
              <div>
                <dt data-i18n="modeStroke">Stroke order</dt>
                <dd data-i18n="modeStrokeBody">
                  Practice stroke order for characters in your word groups.
                </dd>
              </div>
              <div>
                <dt data-i18n="modePinyin">Pinyin</dt>
                <dd data-i18n="modePinyinBody">Pick the pinyin for the character you are studying.</dd>
              </div>
              <div>
                <dt data-i18n="modeTranslation">Translation</dt>
                <dd data-i18n="modeTranslationBody">
                  Pick the translation and strengthen recall with flashcard drills.
                </dd>
              </div>
              <div>
                <dt data-i18n="modeMixed">Mixed</dt>
                <dd data-i18n="modeMixedBody">
                  Mix handwriting, pinyin, and translation practice in one session.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={styles.visualBand}>
          <div className={styles.wide}>
            <div className={styles.visualGrid}>
              <div className={styles.copy} data-reveal="left">
                <p className={styles.sectionEyebrow} data-i18n="eyebrowDecks">
                  Decks
                </p>
                <h2 data-i18n="decksTitle">Custom word groups</h2>
                <p data-i18n="decksBody">
                  Build custom word groups with Chinese characters, pinyin, and translations, then
                  study them with handwriting or translation modes. Organize vocabulary into groups,
                  open a group to add words, and study that deck.
                </p>
                <h2 data-i18n="freeTitle">Free, no app install</h2>
                <p data-i18n="freeBody">
                  Chinese Laoshi is completely free, including handwriting practice, translation
                  drills, and custom flashcard decks. It runs in your web browser on phone, tablet,
                  or desktop — no download or app store required.
                </p>
              </div>
              <div
                className={styles.visualFrame}
                data-reveal="scale"
                data-reveal-delay="100"
                aria-hidden="true"
              >
                <img
                  src="/marketing/practice-calligraphy.jpg"
                  alt=""
                  width={1600}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.how}>
          <div className={styles.wide}>
            <p className={styles.sectionEyebrow} data-reveal="fade" data-i18n="eyebrowSteps">
              Steps
            </p>
            <h2 data-reveal="up" data-i18n="howTitle">
              How it works
            </h2>
            <ol data-reveal="stagger">
              <li data-i18n="how1">Open the app in your browser and try study modes in demo.</li>
              <li data-i18n="how2">Create word groups with characters, pinyin, and translations.</li>
              <li data-i18n="how3">Practice hanzi handwriting or run translation flashcard drills.</li>
              <li data-i18n="how4">Sign up free to save your vocabulary across devices.</li>
            </ol>
          </div>
        </section>

        <section className={styles.faqSection}>
          <div className={styles.wide}>
            <p className={styles.sectionEyebrow} data-reveal="fade" data-i18n="eyebrowFaq">
              FAQ
            </p>
            <h2 data-reveal="up" data-i18n="faqTitle">
              FAQ
            </h2>
            <dl className={styles.faq} data-reveal="stagger">
              <div>
                <dt data-i18n="faqFreeQuestion">Is Chinese Laoshi free?</dt>
                <dd data-i18n="faqFreeAnswer">
                  Yes. Chinese Laoshi is completely free, including handwriting practice, translation
                  drills, and custom flashcard decks.
                </dd>
              </div>
              <div>
                <dt data-i18n="faqInstallQuestion">Do I need to install an app?</dt>
                <dd data-i18n="faqInstallAnswer">
                  No. It runs in your web browser on phone, tablet, or desktop — no download required.
                </dd>
              </div>
              <div>
                <dt data-i18n="faqDecksQuestion">Can I create my own flashcard decks?</dt>
                <dd data-i18n="faqDecksAnswer">
                  Yes. Build custom word groups with Chinese characters, pinyin, and translations,
                  then study them with handwriting or translation modes.
                </dd>
              </div>
              <div>
                <dt data-i18n="faqPhoneQuestion">Does hanzi handwriting practice work on phones?</dt>
                <dd data-i18n="faqPhoneAnswer">
                  Yes. Draw characters with your finger on a phone or tablet, or with a mouse on
                  desktop, and get stroke-order feedback.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={styles.close} data-reveal="scale">
          <h2 data-i18n="closeTitle">Open the study app</h2>
          <p data-i18n="closeBody">
            Start a handwriting or flashcard session in the browser. Free, no install.
          </p>
          <a className={styles.ctaClose} href="/app" data-i18n="cta">
            Start practicing
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
