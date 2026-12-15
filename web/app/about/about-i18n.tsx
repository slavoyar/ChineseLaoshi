'use client';

import { useEffect } from 'react';

import { initTelegramWebApp, loadTelegramSdk } from '../load-telegram-sdk';

const copy = {
  en: {
    backToApp: 'Back to app',
    title: 'About Chinese Laoshi',
    intro:
      'Chinese Laoshi (中国老师) helps you write Chinese characters online and drill Mandarin translations with your own flashcards — free, in the browser on phone, tablet, or desktop.',
    introMore:
      'It is built for learners who bring their own vocabulary: class lists, textbook chapters, or words from daily life. You practice handwriting and flashcard drills on the same decks, then optionally sign in so that vocabulary follows you across devices.',
    featuresTitle: 'Features',
    handwritingFeatureLead: 'Handwriting practice',
    handwritingFeatureBody: ' — write Chinese characters with touch or mouse and get stroke feedback.',
    translationFeatureLead: 'Translation drills',
    translationFeatureBody: ' — review meanings and strengthen recall with flashcard study modes.',
    customGroupsFeatureLead: 'Custom word groups',
    customGroupsFeatureBody: ' — build your own card decks with characters, pinyin, and translations.',
    howItWorksTitle: 'How it works',
    howItWorksStep1: 'Open the app in your browser and try study modes in demo.',
    howItWorksStep2: 'Create word groups with characters, pinyin, and translations.',
    howItWorksStep3: 'Practice hanzi handwriting or run translation flashcard drills.',
    howItWorksStep4: 'Sign up free to save your vocabulary across devices.',
    faqTitle: 'FAQ',
    faqFreeQuestion: 'Is Chinese Laoshi free?',
    faqFreeAnswer:
      'Yes. Chinese Laoshi is completely free, including handwriting practice, translation drills, and custom flashcard decks.',
    faqInstallQuestion: 'Do I need to install an app?',
    faqInstallAnswer:
      'No. It runs in your web browser on phone, tablet, or desktop — no download required.',
    faqDecksQuestion: 'Can I create my own flashcard decks?',
    faqDecksAnswer:
      'Yes. Build custom word groups with characters, pinyin, and translations, then study them with handwriting or translation modes.',
    faqPhoneQuestion: 'Does handwriting practice work on phones?',
    faqPhoneAnswer:
      'Yes. Draw characters with your finger on a phone or tablet, or with a mouse on desktop, and get stroke-order feedback.',
    faqHskQuestion: 'Is Chinese Laoshi an HSK course?',
    faqHskAnswer:
      'No. It is a practice tool for vocabulary you choose. You can organize decks by HSK level or any other scheme, but there is no fixed built-in curriculum.',
    openSourceTitle: 'Open source',
    openSourceBody: 'The project is open source on',
    contactTitle: 'Contact',
    emailLabel: 'Email:',
    githubLabel: 'GitHub:',
    appLabel: 'App:',
  },
  ru: {
    backToApp: 'В приложение',
    title: 'О проекте Chinese Laoshi',
    intro:
      'Chinese Laoshi (中国老师) помогает писать иероглифы онлайн и тренировать переводы с собственными карточками — бесплатно в браузере на телефоне, планшете или компьютере.',
    introMore:
      'Сервис для тех, кто приносит свой словарь: списки с занятий, главы учебника или слова из жизни. Письмо и карточки работают на одних и тех же колодах; по желанию войдите в аккаунт, чтобы словарь был на всех устройствах.',
    featuresTitle: 'Возможности',
    handwritingFeatureLead: 'Письмо',
    handwritingFeatureBody: ' — рисуйте иероглифы пальцем или мышью и получайте обратную связь по чертам.',
    translationFeatureLead: 'Перевод',
    translationFeatureBody: ' — повторяйте значения и тренируйте запоминание в режимах карточек.',
    customGroupsFeatureLead: 'Свои группы слов',
    customGroupsFeatureBody: ' — собирайте колоды с иероглифами, пиньинем и переводами.',
    howItWorksTitle: 'Как это работает',
    howItWorksStep1: 'Откройте приложение в браузере и попробуйте режимы обучения в демо.',
    howItWorksStep2: 'Создайте группы слов с иероглифами, пиньинем и переводами.',
    howItWorksStep3: 'Тренируйте письмо иероглифов или переводы в режиме карточек.',
    howItWorksStep4: 'Зарегистрируйтесь бесплатно, чтобы сохранять словарь на всех устройствах.',
    faqTitle: 'Частые вопросы',
    faqFreeQuestion: 'Chinese Laoshi бесплатен?',
    faqFreeAnswer: 'Да. Приложение полностью бесплатное: письмо, переводы и свои колоды карточек.',
    faqInstallQuestion: 'Нужно ли устанавливать приложение?',
    faqInstallAnswer: 'Нет. Всё работает в браузере на телефоне, планшете или компьютере — без загрузки.',
    faqDecksQuestion: 'Можно создавать свои колоды карточек?',
    faqDecksAnswer:
      'Да. Собирайте группы с иероглифами, пиньинем и переводами и учите их в режимах письма или перевода.',
    faqPhoneQuestion: 'Письмо работает на телефоне?',
    faqPhoneAnswer:
      'Да. Рисуйте иероглифы пальцем на телефоне или планшете, или мышью на компьютере — с обратной связью по чертам.',
    faqHskQuestion: 'Chinese Laoshi — это курс HSK?',
    faqHskAnswer:
      'Нет. Это инструмент практики для словаря, который выбираете вы. Колоды можно вести по уровню HSK или как угодно, но встроенной фиксированной программы нет.',
    openSourceTitle: 'Открытый код',
    openSourceBody: 'Проект с открытым исходным кодом на',
    contactTitle: 'Контакты',
    emailLabel: 'Email:',
    githubLabel: 'GitHub:',
    appLabel: 'Приложение:',
  },
} as const;

function applyCopy(tgLang?: string) {
  let lang: keyof typeof copy = tgLang?.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  if (!tgLang && navigator.language.toLowerCase().startsWith('ru')) {
    lang = 'ru';
  }

  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n') as keyof (typeof copy)['en'] | null;
    if (key && copy[lang][key] && el.childElementCount === 0) {
      el.textContent = copy[lang][key];
    }
  });
}

export function AboutI18n() {
  useEffect(() => {
    let cancelled = false;
    let cleanupInsets: (() => void) | undefined;
    applyCopy();

    loadTelegramSdk().then((tg) => {
      if (cancelled || !tg) {
        return;
      }
      applyCopy(tg.initDataUnsafe?.user?.language_code);
      cleanupInsets = initTelegramWebApp(tg);
      if (cancelled) {
        cleanupInsets();
      }
    });

    return () => {
      cancelled = true;
      cleanupInsets?.();
    };
  }, []);

  return null;
}
