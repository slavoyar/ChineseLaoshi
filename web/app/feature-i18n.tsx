'use client';

import { useEffect } from 'react';

const copy = {
  en: {
    home: 'Home',
    cta: 'Start practicing',
    hanziTitle: 'Hanzi handwriting practice',
    hanziPitch:
      'Draw Chinese characters in the browser and get stroke feedback as you write. Finger on a phone or tablet, mouse on desktop — no extra app.',
    hanziWhoTitle: 'Who this is for',
    hanziWhoBody:
      'Use handwriting practice when you already know a character on a card but still hesitate when writing it. It fits HSK homework, textbook lists, and personal vocabulary you add yourself — not a one-size-fits-all course.',
    hanziStrokeTitle: 'Stroke feedback',
    hanziStrokeBody:
      'Handwriting mode watches each stroke you draw. Use it to train muscle memory for characters in your word groups, not just to recognize them on a card.',
    hanziOrderTitle: 'Stroke order',
    hanziOrderBody:
      'Stroke-order practice walks through the sequence for each character in a group. It is a separate study mode from flashcard quizzes, so you can focus on writing before you quiz readings or meanings.',
    hanziDevicesTitle: 'Phone, tablet, or desktop',
    hanziDevicesBody:
      'Draw with your finger on a touch screen or with a mouse on a computer. The same handwriting pad runs in the browser on all of them — nothing to install from an app store.',
    hanziHowTitle: 'How a handwriting session works',
    hanziHow1: 'Open the study app and pick a word group (or try the demo).',
    hanziHow2: 'Choose handwriting or stroke-order mode for that group.',
    hanziHow3: 'Draw each character; use the feedback to correct strokes and order.',
    hanziHow4: 'Switch to pinyin or translation drills when you want recognition practice.',
    hanziFaqTitle: 'Handwriting FAQ',
    hanziFaqFreeQ: 'Is hanzi handwriting practice free?',
    hanziFaqFreeA:
      'Yes. Handwriting and stroke-order modes are free in the browser, including on phone and tablet.',
    hanziFaqAppQ: 'Do I need a separate writing app?',
    hanziFaqAppA:
      'No. Chinese Laoshi runs in your browser. You draw with touch or mouse on the same site as your flashcards.',
    hanziFaqGroupsQ: 'Can I practice only my own characters?',
    hanziFaqGroupsA:
      'Yes. Build word groups with the characters you care about, then open handwriting mode for that deck.',
    flashTitle: 'Mandarin flashcards',
    flashPitch:
      'Drill your own cards with character, pinyin, and translation on each card. Choose a quiz mode — not a drawing pad.',
    flashWhoTitle: 'Who this is for',
    flashWhoBody:
      'Flashcard drills help when you need faster recall of readings and meanings. Keep handwriting for writing muscle memory; use these modes when you want short quiz rounds on the same vocabulary.',
    flashSidesTitle: 'What is on each card',
    flashSidesBody:
      'Every card in a word group stores a Chinese character, pinyin, and a translation. You study that triple with quiz modes instead of handwriting — the same deck can power both kinds of practice.',
    flashModesTitle: 'Pinyin, translation, and mixed drills',
    flashModesBody:
      'Pinyin mode asks for the reading. Translation mode asks for the meaning. Mixed mode rotates prompts so a session is not the same question type every time.',
    flashDecksTitle: 'Custom decks',
    flashDecksBody:
      'Build word groups, add cards, then drill only that deck. Organize by textbook chapter, HSK band, or topic. Sign up free if you want the same vocabulary on more than one device.',
    flashHowTitle: 'How a flashcard session works',
    flashHow1: 'Create or open a word group with character, pinyin, and translation on each card.',
    flashHow2: 'Pick pinyin, translation, or mixed quiz mode.',
    flashHow3: 'Answer prompts for that deck until you want a break or a handwriting round.',
    flashHow4: 'Come back later — signed-in progress stays with your account across devices.',
    flashFaqTitle: 'Flashcards FAQ',
    flashFaqFreeQ: 'Are Mandarin flashcards free?',
    flashFaqFreeA:
      'Yes. Custom decks and quiz modes are free in the browser with no app install.',
    flashFaqHsKQ: 'Do I need a built-in HSK list?',
    flashFaqHsKA:
      'No. You add the vocabulary you study. That keeps decks aligned with your class or textbook instead of a fixed list you do not use.',
    flashFaqVsHanziQ: 'How is this different from handwriting practice?',
    flashFaqVsHanziA:
      'Flashcard modes quiz reading and meaning. Handwriting modes train writing strokes and order. Use both on the same word groups when you want full coverage.',
    crossHanzi: 'Hanzi handwriting practice',
    crossFlash: 'Mandarin flashcards',
    crossAbout: 'About',
  },
  ru: {
    home: 'Главная',
    cta: 'Начать практику',
    hanziTitle: 'Письмо иероглифов',
    hanziPitch:
      'Рисуйте иероглифы в браузере и получайте обратную связь по чертам. Пальцем на телефоне или планшете, мышью на компьютере — без отдельного приложения.',
    hanziWhoTitle: 'Для кого это',
    hanziWhoBody:
      'Письмо полезно, когда иероглиф уже узнаёте на карточке, но ещё сомневаетесь, когда пишете. Подходит для ДЗ по HSK, списков из учебника и своего словаря — это не готовый курс «для всех».',
    hanziStrokeTitle: 'Обратная связь по чертам',
    hanziStrokeBody:
      'Режим письма следит за каждой чертой. Так тренируется моторная память для иероглифов в ваших группах, а не только узнавание на карточке.',
    hanziOrderTitle: 'Порядок черт',
    hanziOrderBody:
      'Режим порядка черт проводит по последовательности для каждого иероглифа в группе. Это отдельный режим, не викторина по карточкам: сначала письмо, потом чтение или значение.',
    hanziDevicesTitle: 'Телефон, планшет или компьютер',
    hanziDevicesBody:
      'Рисуйте пальцем на сенсорном экране или мышью на компьютере. Одна и та же панель письма работает в браузере везде — ничего ставить из магазина приложений не нужно.',
    hanziHowTitle: 'Как проходит сессия письма',
    hanziHow1: 'Откройте учебное приложение и выберите группу слов (или демо).',
    hanziHow2: 'Включите режим письма или порядка черт для этой группы.',
    hanziHow3: 'Рисуйте каждый иероглиф и правьте черты и порядок по обратной связи.',
    hanziHow4: 'Переключайтесь на пиньинь или перевод, когда нужна тренировка узнавания.',
    hanziFaqTitle: 'Вопросы про письмо',
    hanziFaqFreeQ: 'Письмо иероглифов бесплатно?',
    hanziFaqFreeA:
      'Да. Режимы письма и порядка черт бесплатны в браузере, в том числе на телефоне и планшете.',
    hanziFaqAppQ: 'Нужно отдельное приложение для письма?',
    hanziFaqAppA:
      'Нет. Chinese Laoshi работает в браузере. Пишете пальцем или мышью на том же сайте, где карточки.',
    hanziFaqGroupsQ: 'Можно тренировать только свои иероглифы?',
    hanziFaqGroupsA:
      'Да. Соберите группы с нужными знаками и откройте режим письма для этой колоды.',
    flashTitle: 'Карточки мандарина',
    flashPitch:
      'Тренируйте свои карточки с иероглифом, пиньинем и переводом. Выберите режим викторины — не панель для письма.',
    flashWhoTitle: 'Для кого это',
    flashWhoBody:
      'Карточки помогают быстрее вспоминать чтение и значение. Письмо оставляйте для моторики; эти режимы — для коротких викторин по тому же словарю.',
    flashSidesTitle: 'Что на карточке',
    flashSidesBody:
      'У каждой карточки в группе есть иероглиф, пиньинь и перевод. Эту тройку вы учите в режимах викторины, а не письмом — одна колода может питать оба типа практики.',
    flashModesTitle: 'Пиньинь, перевод и смешанные тренировки',
    flashModesBody:
      'Режим пиньиня спрашивает чтение. Режим перевода — значение. Смешанный режим чередует подсказки, чтобы сессия не была одним типом вопроса.',
    flashDecksTitle: 'Свои колоды',
    flashDecksBody:
      'Соберите группы слов, добавьте карточки и тренируйте только эту колоду. По главе учебника, уровню HSK или теме. Зарегистрируйтесь бесплатно, чтобы словарь был на нескольких устройствах.',
    flashHowTitle: 'Как проходит сессия карточек',
    flashHow1: 'Создайте или откройте группу с иероглифом, пиньинем и переводом на каждой карточке.',
    flashHow2: 'Выберите режим пиньиня, перевода или смешанный.',
    flashHow3: 'Отвечайте на подсказки по этой колоде, пока не захотите паузу или раунд письма.',
    flashHow4: 'Позже продолжите — с аккаунтом прогресс сохраняется на разных устройствах.',
    flashFaqTitle: 'Вопросы про карточки',
    flashFaqFreeQ: 'Карточки мандарина бесплатны?',
    flashFaqFreeA:
      'Да. Свои колоды и режимы викторины бесплатны в браузере без установки приложения.',
    flashFaqHsKQ: 'Нужен встроенный список HSK?',
    flashFaqHsKA:
      'Нет. Вы добавляете тот словарь, который учите. Колоды совпадают с вашим классом или учебником, а не с чужим фиксированным списком.',
    flashFaqVsHanziQ: 'Чем это отличается от письма иероглифов?',
    flashFaqVsHanziA:
      'Карточки проверяют чтение и значение. Режимы письма тренируют черты и порядок. На одних и тех же группах можно делать и то и другое.',
    crossHanzi: 'Письмо иероглифов',
    crossFlash: 'Карточки мандарина',
    crossAbout: 'О проекте',
  },
} as const;

export function FeatureI18n() {
  useEffect(() => {
    const tgLang = (
      window as Window & {
        Telegram?: { WebApp?: { initDataUnsafe?: { user?: { language_code?: string } } } };
      }
    ).Telegram?.WebApp?.initDataUnsafe?.user?.language_code;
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
  }, []);

  return null;
}
