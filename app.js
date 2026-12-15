const vocabulary = window.hanaVocabulary;

const sinoDigits = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
const nativeOnes = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
const nativeTens = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
const translations = {
  en: {
    'sidebar.aria': 'Main navigation', 'brand.aria': 'Hana home', 'brand.tagline': 'Daily Dose of Agung: Hangul', 'sidebar.menu': 'MENU',
    'nav.learn': 'Practice', 'nav.resources': 'Learning resources', 'quote.label': 'A WORD TO KEEP GOING',
    'quote.translation': '“Those who seek death shall live. Those who seek life shall die.”',
    'quote.attribution': 'Yi Sun-sin · Battle of Myeongnyang', 'breadcrumb.home': 'Study space',
    'theme.dark': 'Switch to dark mode', 'theme.light': 'Switch to light mode',
    'avatar.aria': 'Profile', 'learn.title': 'Today’s practice', 'resources.navTitle': 'Learning resources',
    'welcome.eyebrow': 'ANNYEONG, AGUNG!', 'welcome.title': 'A little practice,<br /><span>a lot of progress.</span>',
    'welcome.copy': 'Pick a practice for today. It doesn’t have to be perfect—just begin.', 'welcome.stamp': 'You’ve got this',
    'modes.eyebrow': 'CHOOSE A PRACTICE',
    'modes.title': 'Where shall we start?', 'modes.note': 'Switch modes anytime', 'modes.aria': 'Choose a quiz mode',
    'mode.hangulType.label': 'HANGUL · TYPE', 'mode.hangulType.title': 'Read & write romanization', 'mode.hangulType.description': 'Type the romanization for a Hangul word.',
    'mode.hangulChoice.label': 'HANGUL · CHOOSE', 'mode.hangulChoice.title': 'Choose the romanization', 'mode.hangulChoice.description': 'Recognize the word from multiple choices.',
    'mode.romanizeType.label': 'HANGUL · TYPE', 'mode.romanizeType.title': 'Write it in Hangul', 'mode.romanizeType.description': 'Turn romanization into Hangul.',
    'mode.sino.label': 'NUMBERS · SINO-KOREAN', 'mode.sino.title': 'Sino-Korean numbers', 'mode.sino.description': 'Practice numbers up to the millions.',
    'mode.native.label': 'NUMBERS · NATIVE KOREAN', 'mode.native.title': 'Native Korean numbers', 'mode.native.description': 'Practice native Korean numbers up to 99.',
    'quiz.aria': 'Quiz area', 'quiz.enter': 'Press <kbd>Enter</kbd> to submit', 'quiz.next': 'Next question',
    'quiz.submit': 'Check answer', 'quiz.correct': 'That’s right!', 'quiz.incorrect': 'Not quite.', 'quiz.answer': 'Answer:', 'quiz.meaning': 'Meaning:',
    'quiz.hangulSubtitle': 'Hangul vocabulary', 'quiz.romanSubtitle': 'Romanization · Revised Romanization', 'quiz.numberSubtitle': 'Convert this number',
    'quiz.numberPrompt': 'Choose an answer', 'quiz.romanPrompt': 'Type the romanization', 'quiz.hangulPrompt': 'Type in Hangul',
    'note.label': 'A QUICK NOTE', 'note.title': 'Romanization is a guide, not an exact sound.',
    'note.copy': 'Latin spelling follows the official romanization system, while Korean sounds can shift when letters meet. Notice the meaning and pronunciation, too.',
    'note.link': 'Explore learning resources', 'footer.credit': 'Crafted with 기쁨 사랑 소망',
    'resources.eyebrow': 'LEARN WITH GOOD SOURCES', 'resources.title': 'Resources you<br /><span>can trust.</span>',
    'resources.copy': 'Start with official Korean institutions. TOPIK is a proficiency test, not a complete curriculum—pair it with structured learning materials.',
    'resources.calloutTitle': 'A note about TOPIK',
    'resources.calloutCopy': 'TOPIK assesses Korean proficiency and provides exam guidance and practice materials. For structured learning, also use resources from the King Sejong Institute and official language references.',
    'resource.topik.label': '01 / OFFICIAL EXAM', 'resource.topik.copy': 'The official TOPIK exam website, with exam information, schedules, guides, and preparation materials from the organizer.',
    'resource.sejong.label': '02 / LEARNING', 'resource.sejong.copy': 'A learning platform from the King Sejong Institute Foundation, with Korean-language study materials and services.',
    'resource.dictionary.label': '03 / OFFICIAL DICTIONARY', 'resource.dictionary.copy': 'The official Korean-English learner’s dictionary from NIKL. The quiz vocabulary is sampled from its Elementary-level entries.',
    'resource.nikl.label': '04 / LANGUAGE & STANDARDS', 'resource.nikl.copy': 'A Korean government reference for the language, dictionaries, spelling standards, and language services.',
    'resource.extra.label': 'SUPPLEMENT / PDF MATERIALS', 'resource.extra.copy': 'Independent PDF study materials. This is not a government site or TOPIK organizer; use it as supplementary material and cross-check with official references.',
    'resources.disclaimer': 'Links open external websites. Hana is not affiliated with these organizations.',
  },
};

const modeDetailsEn = {
  'hangul-type': { kicker: 'HANGUL · TYPE', title: 'What’s the romanization?', symbol: '가', prompt: 'Type the romanization', kind: 'text' },
  'hangul-choice': { kicker: 'HANGUL · CHOOSE', title: 'Choose the correct romanization', symbol: 'ㄱ', prompt: 'Choose an answer', kind: 'choice' },
  'romanize-type': { kicker: 'HANGUL · TYPE', title: 'Write it in Hangul', symbol: 'Aa', prompt: 'Type in Hangul', kind: 'text' },
  'sino-number': { kicker: 'NUMBERS · SINO-KOREAN', title: 'How do you say this in Sino-Korean?', symbol: '數', prompt: 'Choose an answer', kind: 'choice' },
  'native-number': { kicker: 'NUMBERS · NATIVE KOREAN', title: 'How do you say this in native Korean?', symbol: '숫', prompt: 'Choose an answer', kind: 'choice' },
};
const vocabularyEn = {
  '가방': { meaning: 'bag', note: 'This follows Revised Romanization. Korean consonants do not always sound exactly like their Latin equivalents.' },
  '학교': { meaning: 'school', note: '학교 is romanized hakgyo. Romanization is a reading guide, not an exact phonetic transcription.' },
  '학생': { meaning: 'student', note: 'The ending -생 appears in 학생, meaning student.' },
  '친구': { meaning: 'friend', note: '친구 is a common word for a friend.' },
  '물': { meaning: 'water', note: 'Notice the final consonant ㄹ (받침) in 물.' },
  '책': { meaning: 'book', note: '책 ends with the final consonant ㄱ.' },
  '밥': { meaning: 'rice / meal', note: 'Depending on context, 밥 can mean rice or a meal.' },
  '사랑': { meaning: 'love', note: '사랑 also appears in 사랑하다, “to love.”' },
  '사람': { meaning: 'person', note: '사람 means a person or human being.' },
  '한국어': { meaning: 'Korean language', note: '한국어 means the Korean language; sounds may shift when syllables connect.' },
  '고양이': { meaning: 'cat', note: '고양이 is the Korean word for cat.' },
  '맛있어요': { meaning: 'delicious (polite)', note: 'A polite everyday form of 맛있다, “to be delicious.”' },
  '감사합니다': { meaning: 'thank you (formal)', note: 'A formal expression of thanks.' },
  '안녕하세요': { meaning: 'hello (polite)', note: 'A common polite greeting.' },
  '가다': { meaning: 'to go', note: '가다 is the dictionary form of the verb “to go.”' },
  '먹다': { meaning: 'to eat', note: '먹다 is the dictionary form of the verb “to eat.”' },
};
function readSavedTheme() {
  try { return window.localStorage.getItem('hana-theme') === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
}
const state = { mode: 'hangul-type', question: null, currentStreak: 0, maxStreak: 0, correctAnswers: 0, wrongAttempts: 0, wordsPlayed: 0, lastKey: '', questionAnswered: false, userAnswer: '', currentInput: '', lastCorrect: false, theme: readSavedTheme(), view: 'learn' };
const $ = (selector) => document.querySelector(selector);
const questionArea = $('#question-area');
const feedback = $('#feedback');
const nextButton = $('#next-button');
const quizLayout = $('.quiz-layout');
const quizPopoutToggle = $('#quiz-popout-toggle');
const quizColumn = $('#quiz-column');
const sidebar = $('#sidebar-menu');
const mobileMenuToggle = $('#mobile-menu-toggle');
const mobileNavBackdrop = $('#mobile-nav-backdrop');
const quoteCard = $('.quote-card');
const quoteViewport = window.matchMedia('(max-width:760px)');
const $quiz = (selector) => quizColumn.querySelector(selector);
const themeIconMarkup = {
  moon: '<svg viewBox="0 0 24 24" focusable="false"><path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
};
const quizIconMarkup = {
  open: '<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M14 4h6v6"/><path d="m20 4-9 9"/><path d="M18 13v6H5V6h6"/></svg>',
  dock: '<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M10 14 4 20"/><path d="M4 14v6h6"/><path d="m20 4-8 8"/></svg>',
};
let pipWindow = null;
let quizHomePlaceholder = null;
function setMobileNavOpen(isOpen) {
  sidebar.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('mobile-nav-open', isOpen);
  mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
  const label = isOpen ? 'Close navigation menu' : 'Open navigation menu';
  mobileMenuToggle.setAttribute('aria-label', label);
  mobileMenuToggle.title = label;
  mobileMenuToggle.querySelector('.mobile-menu-icon').textContent = isOpen ? '×' : '☰';
  mobileNavBackdrop.hidden = !isOpen;
  if (isOpen) sidebar.querySelector('.nav-link.is-active')?.focus({ preventScroll: true });
  else mobileMenuToggle.focus({ preventScroll: true });
}
function syncQuoteDisclosure(viewport) {
  quoteCard.open = !viewport.matches;
}
syncQuoteDisclosure(quoteViewport);
quoteViewport.addEventListener('change', syncQuoteDisclosure);
function randomItem(items) { return items[Math.floor(Math.random() * items.length)]; }
function shuffle(items) { return [...items].sort(() => Math.random() - 0.5); }
function numberToSinoUnderMan(number) {
  let remainder = number;
  let result = '';
  for (const [unit, hangul] of [[1000, '천'], [100, '백'], [10, '십']]) {
    const digit = Math.floor(remainder / unit);
    if (digit) result += `${digit === 1 ? '' : sinoDigits[digit]}${hangul}`;
    remainder %= unit;
  }
  if (remainder) result += sinoDigits[remainder];
  return result;
}
function numberToSino(number) {
  if (number === 0) return '영';
  if (number < 10000) return numberToSinoUnderMan(number);
  const man = Math.floor(number / 10000);
  const remainder = number % 10000;
  const manPart = man === 1 ? '' : numberToSinoUnderMan(man);
  return `${manPart}만${remainder ? numberToSinoUnderMan(remainder) : ''}`;
}
function numberToNative(number) {
  const tens = Math.floor(number / 10);
  const ones = number % 10;
  return `${nativeTens[tens]}${nativeOnes[ones]}`;
}
function randomInteger(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}
function randomSinoNumber() {
  const roll = Math.random();
  const equalBand = 0.7 / 3;
  let minimum;
  let maximum;
  if (roll < 0.1) {
    [minimum, maximum] = [1, 99];
  } else if (roll < 0.1 + equalBand) {
    [minimum, maximum] = [100, 999];
  } else if (roll < 0.1 + equalBand * 2) {
    [minimum, maximum] = [1_000, 9_999];
  } else if (roll < 0.8) {
    [minimum, maximum] = [10_000, 99_999];
  } else if (roll < 0.9) {
    [minimum, maximum] = [100_000, 999_999];
  } else {
    [minimum, maximum] = [1_000_000, 9_999_999];
  }
  return randomInteger(minimum, maximum);
}
function newNumberQuestion() {
  const maximum = state.mode === 'sino-number' ? 9_999_999 : 99;
  let number;
  do {
    number = state.mode === 'sino-number' ? randomSinoNumber() : randomInteger(1, maximum);
  } while (`${state.mode}-${number}` === state.lastKey);
  const answer = state.mode === 'sino-number' ? numberToSino(number) : numberToNative(number);
  const choices = new Set([answer]);
  while (choices.size < 4) {
    const candidate = randomInteger(1, maximum);
    if (candidate !== number) choices.add(state.mode === 'sino-number' ? numberToSino(candidate) : numberToNative(candidate));
  }
  const note = state.mode === 'sino-number'
    ? 'Sino-Korean numbers are commonly used for dates, minutes, phone numbers, and prices.'
    : 'Native Korean numbers are commonly used for counting objects and telling the hour. Forms can change before counters (for example, 하나 → 한 개).';
  return { key: `${state.mode}-${number}`, value: number, prompt: number.toLocaleString('en-US'), answer, choices: shuffle([...choices]), meaning: '', note };
}
function newVocabQuestion() {
  let word = randomItem(vocabulary);
  while (vocabulary.length > 1 && word.hangul === state.lastKey) word = randomItem(vocabulary);
  const prompt = state.mode === 'romanize-type' ? word.roman : word.hangul;
  const choices = state.mode === 'hangul-choice'
    ? [word.roman, ...shuffle(vocabulary.filter((item) => item.hangul !== word.hangul).map((item) => item.roman)).slice(0, 3)]
    : [];
  const translated = vocabularyEn[word.hangul] || { meaning: word.meaning, note: '' };
  return { key: word.hangul, prompt, answer: state.mode === 'romanize-type' ? word.hangul : word.roman, accepted: state.mode === 'romanize-type' ? [word.hangul] : word.accepted, choices, meaning: translated.meaning, note: translated.note, hangul: word.hangul, roman: word.roman };
}
function nextQuestion() {
  state.question = state.mode.includes('number') ? newNumberQuestion() : newVocabQuestion();
  if (state.question.key === state.lastKey && state.mode.includes('number')) state.question = newNumberQuestion();
  state.lastKey = state.question.key;
  state.questionAnswered = false;
  state.userAnswer = '';
  state.currentInput = '';
  state.lastCorrect = false;
  renderQuestion();
}
function normalizeAnswer(value) {
  return value.trim().toLocaleLowerCase('en').replace(/[\s-]/g, '');
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}
function isCorrect(value) {
  const accepted = state.question.accepted || [state.question.answer];
  return accepted.some((answer) => normalizeAnswer(answer) === normalizeAnswer(value));
}
function renderQuestion({ focusInput = true } = {}) {
  const details = modeDetailsEn[state.mode];
  $quiz('#quiz-kicker').textContent = details.kicker;
  $quiz('#quiz-title').textContent = details.title;
  $quiz('#quiz-symbol').textContent = details.symbol;
  $quiz('#keyboard-hint').hidden = details.kind === 'choice';
  $quiz('#keyboard-hint').innerHTML = translations.en['quiz.enter'];
  nextButton.innerHTML = `${translations.en['quiz.next']} <span>→</span>`;
  feedback.hidden = true;
  feedback.textContent = '';
  nextButton.hidden = true;
  const question = state.question;
  const wordClass = 'question-word';
  const subtitle = state.mode === 'romanize-type' ? translations.en['quiz.romanSubtitle'] : state.mode.includes('number') ? translations.en['quiz.numberSubtitle'] : translations.en['quiz.hangulSubtitle'];
  const prompt = `<div class="${wordClass}" lang="ko">${question.prompt}</div><div class="question-subtitle">${subtitle}</div>`;
  if (details.kind === 'choice') {
    questionArea.innerHTML = `${prompt}<div class="choice-grid">${shuffle(question.choices).map((choice, index) => `<button class="choice-button" type="button" data-choice="${index}">${choice}</button>`).join('')}</div>`;
    [...questionArea.querySelectorAll('.choice-button')].forEach((button) => {
      button.addEventListener('click', () => answer(button.textContent, button));
    });
  } else {
    questionArea.innerHTML = `${prompt}<form class="answer-row" id="answer-form"><input class="answer-input" id="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${details.prompt}" placeholder="${details.prompt}…" /><button class="submit-button" type="submit">${translations.en['quiz.submit']}</button></form>`;
    $quiz('#answer-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const input = $quiz('#answer-input');
      if (input.value.trim()) answer(input.value, input);
      else input.focus();
    });
    $quiz('#answer-input').value = state.currentInput;
    $quiz('#answer-input').addEventListener('input', (event) => { state.currentInput = event.currentTarget.value; });
    if (focusInput && !state.questionAnswered) $quiz('#answer-input').focus({ preventScroll: true });
  }
  if (state.questionAnswered) restoreAnsweredState();
}
function answer(value, selectedElement) {
  if (!state.question || !feedback.hidden) return;
  const correct = isCorrect(value);
  state.questionAnswered = true;
  state.userAnswer = value;
  state.currentInput = value;
  state.lastCorrect = correct;
  if (!state.mode.includes('number')) state.wordsPlayed += 1;
  if (correct) {
    state.correctAnswers += 1;
    state.currentStreak += 1;
    state.maxStreak = Math.max(state.maxStreak, state.currentStreak);
  } else {
    state.wrongAttempts += 1;
    state.currentStreak = 0;
  }
  updateStats();
  displayFeedback(correct);
  if (selectedElement?.classList.contains('choice-button')) {
    questionArea.querySelectorAll('.choice-button').forEach((button) => {
      button.disabled = true;
      if (button.textContent === state.question.answer) button.classList.add('correct-choice');
      else if (button === selectedElement && !correct) button.classList.add('wrong-choice');
    });
  } else {
    const input = $quiz('#answer-input');
    const submit = questionArea.querySelector('.submit-button');
    input.disabled = true;
    submit.disabled = true;
    submit.textContent = correct ? 'Correct ✓' : 'Done';
  }
  nextButton.hidden = false;
  nextButton.focus({ preventScroll: true });
}
function displayFeedback(correct) {
  const words = translations.en;
  const meaning = state.question.meaning ? ` <strong>${words['quiz.meaning']}</strong> ${escapeHtml(state.question.meaning)}.` : '';
  const note = state.question.note ? ` ${escapeHtml(state.question.note)}` : '';
  feedback.hidden = false;
  feedback.className = `feedback ${correct ? 'good' : 'bad'}`;
  feedback.innerHTML = `<strong>${words[correct ? 'quiz.correct' : 'quiz.incorrect']}</strong> ${words['quiz.answer']} <strong lang="ko">${state.question.answer}</strong>.${meaning}${note}`;
}
function restoreAnsweredState() {
  const selected = normalizeAnswer(state.userAnswer);
  if (modeDetailsEn[state.mode].kind === 'choice') {
    questionArea.querySelectorAll('.choice-button').forEach((button) => {
      button.disabled = true;
      if (button.textContent === state.question.answer) button.classList.add('correct-choice');
      else if (normalizeAnswer(button.textContent) === selected && !state.lastCorrect) button.classList.add('wrong-choice');
    });
  } else {
    const input = $quiz('#answer-input');
    input.value = state.userAnswer;
    input.disabled = true;
    const submit = questionArea.querySelector('.submit-button');
    submit.disabled = true;
    submit.textContent = state.lastCorrect ? 'Correct ✓' : 'Done';
  }
  displayFeedback(state.lastCorrect);
  nextButton.hidden = false;
}
function updateStats() {
  const attempts = state.correctAnswers + state.wrongAttempts;
  const winRate = attempts ? Math.round((state.correctAnswers / attempts) * 100) : 0;
  $quiz('#current-streak-value').textContent = state.currentStreak;
  $quiz('#max-streak-value').textContent = state.maxStreak;
  $quiz('#correct-answers-value').textContent = state.correctAnswers;
  $quiz('#wrong-attempts-value').textContent = state.wrongAttempts;
  $quiz('#words-played-value').textContent = state.wordsPlayed;
  $quiz('#win-rate-value').textContent = `${winRate}%`;
}
function setQuizPopout(isFloating) {
  quizLayout.classList.toggle('is-floating', isFloating);
  if (!isFloating) {
    quizColumn.style.removeProperty('left');
    quizColumn.style.removeProperty('top');
    quizColumn.style.removeProperty('right');
    quizColumn.style.removeProperty('bottom');
  }
  quizPopoutToggle.setAttribute('aria-pressed', String(isFloating));
  const label = isFloating
    ? 'Dock quiz in page'
    : window.documentPictureInPicture ? 'Open quiz in Picture-in-Picture' : 'Pop out and drag quiz';
  quizPopoutToggle.setAttribute('aria-label', label);
  quizPopoutToggle.title = label;
  quizPopoutToggle.innerHTML = isFloating ? quizIconMarkup.dock : quizIconMarkup.open;
}
function setPictureInPictureButton(isOpen) {
  const label = isOpen
    ? 'Return quiz to page'
    : window.documentPictureInPicture ? 'Open quiz in Picture-in-Picture' : 'Pop out and drag quiz';
  quizPopoutToggle.setAttribute('aria-pressed', String(isOpen));
  quizPopoutToggle.setAttribute('aria-label', label);
  quizPopoutToggle.title = label;
  quizPopoutToggle.innerHTML = isOpen ? quizIconMarkup.dock : quizIconMarkup.open;
}
function restoreQuizFromPiP(closeWindow = true) {
  if (!pipWindow) return;
  const currentPipWindow = pipWindow;
  pipWindow = null;
  if (quizHomePlaceholder?.parentNode) quizHomePlaceholder.replaceWith(quizColumn);
  else quizLayout.prepend(quizColumn);
  quizHomePlaceholder = null;
  quizColumn.classList.remove('is-pip');
  quizColumn.style.removeProperty('width');
  setPictureInPictureButton(false);
  if (closeWindow && !currentPipWindow.closed) currentPipWindow.close();
  quizPopoutToggle.focus({ preventScroll: true });
}
async function openQuizInPiP() {
  if (!window.documentPictureInPicture) {
    setQuizPopout(true);
    return;
  }
  try {
    if (quizLayout.classList.contains('is-floating')) setQuizPopout(false);
    const pipWidth = 460;
    const contentHeight = quizColumn.scrollHeight || quizColumn.getBoundingClientRect().height;
    const pipHeight = Math.min(560, Math.max(360, Math.ceil(contentHeight + 20)));
    const newPipWindow = await window.documentPictureInPicture.requestWindow({ width: pipWidth, height: pipHeight });
    pipWindow = newPipWindow;
    const pipDocument = pipWindow.document;
    pipDocument.title = 'hana. Quiz';
    pipDocument.documentElement.dataset.theme = state.theme;
    pipDocument.documentElement.dataset.pipWindow = 'true';
    const viewport = pipDocument.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1';
    pipDocument.head.append(viewport);
    document.querySelectorAll('link[rel="stylesheet"]').forEach((sourceLink) => {
      const link = pipDocument.createElement('link');
      link.rel = 'stylesheet';
      link.href = sourceLink.href;
      pipDocument.head.append(link);
    });
    pipDocument.body.style.cssText = 'box-sizing:border-box;margin:0;padding:10px;min-width:0';
    quizHomePlaceholder = document.createComment('quiz column home position');
    quizColumn.parentNode.insertBefore(quizHomePlaceholder, quizColumn);
    quizColumn.classList.add('is-pip');
    quizColumn.style.width = '100%';
    pipDocument.body.append(quizColumn);
    setPictureInPictureButton(true);
    pipWindow.addEventListener('pagehide', () => restoreQuizFromPiP(false), { once: true });
    pipDocument.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') restoreQuizFromPiP();
    });
  } catch {
    if (pipWindow) restoreQuizFromPiP();
    else setQuizPopout(true);
  }
}
function enableQuizDragging() {
  const handle = $quiz('.quiz-card-top');
  let drag = null;
  handle.addEventListener('pointerdown', (event) => {
    if (!quizLayout.classList.contains('is-floating') || event.target.closest('button') || event.button !== 0) return;
    const bounds = quizColumn.getBoundingClientRect();
    drag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: bounds.left, top: bounds.top };
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  handle.addEventListener('pointermove', (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const left = Math.max(0, Math.min(window.innerWidth - quizColumn.offsetWidth, drag.left + event.clientX - drag.x));
    const top = Math.max(0, Math.min(window.innerHeight - quizColumn.offsetHeight, drag.top + event.clientY - drag.y));
    quizColumn.style.left = `${left}px`;
    quizColumn.style.top = `${top}px`;
    quizColumn.style.right = 'auto';
    quizColumn.style.bottom = 'auto';
  });
  const endDrag = (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
    drag = null;
  };
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);
}
function setMode(mode) {
  state.mode = mode;
  document.querySelectorAll('.mode-card').forEach((card) => {
    const selected = card.dataset.mode === mode;
    card.classList.toggle('selected', selected);
    card.setAttribute('aria-pressed', String(selected));
  });
  nextQuestion();
  $quiz('.quiz-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function setView(view) {
  state.view = view;
  const isResources = view === 'resources';
  $('#learn-view').hidden = isResources;
  $('#resources-view').hidden = !isResources;
  $('#topbar-title').textContent = translations.en[isResources ? 'resources.navTitle' : 'learn.title'];
  document.querySelectorAll('.nav-link').forEach((button) => {
    const selected = button.dataset.view === view;
    button.classList.toggle('is-active', selected);
    if (selected) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initializeEnglish() {
  document.documentElement.lang = 'en';
  document.querySelectorAll('[data-l10n]').forEach((element) => {
    const translated = translations.en[element.dataset.l10n];
    if (translated) element.innerHTML = translated;
  });
  document.querySelectorAll('[data-l10n-aria]').forEach((element) => {
    const translated = translations.en[element.dataset.l10nAria];
    if (translated) element.setAttribute('aria-label', translated);
  });
  document.querySelectorAll('.nav-link').forEach((button) => {
    const key = button.dataset.view === 'resources' ? 'nav.resources' : 'nav.learn';
    const icon = button.dataset.view === 'resources' ? '▤' : '◉';
    button.innerHTML = `<span class="nav-icon">${icon}</span> ${translations.en[key]} <span class="nav-arrow">›</span>`;
  });
  document.querySelector('#today-label').textContent = new Intl.DateTimeFormat('en-US', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date());
  document.title = 'hana.';
  setView(state.view);
}
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  try {
    if (pipWindow && !pipWindow.closed) pipWindow.document.documentElement.dataset.theme = theme;
  } catch {
    pipWindow = null;
  }
  try { window.localStorage.setItem('hana-theme', theme); } catch { /* Theme still applies when storage is unavailable. */ }
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#171c19' : '#f6f7f3';
  const darkEnabled = theme === 'dark';
  const label = translations.en[darkEnabled ? 'theme.light' : 'theme.dark'];
  $('#theme-toggle').setAttribute('aria-label', label);
  $('#theme-toggle').title = label;
  $('#theme-icon').innerHTML = darkEnabled ? themeIconMarkup.sun : themeIconMarkup.moon;
}

document.querySelectorAll('.mode-card').forEach((card) => card.addEventListener('click', () => setMode(card.dataset.mode)));
document.querySelectorAll('.nav-link').forEach((button) => button.addEventListener('click', () => {
  setView(button.dataset.view);
  if (mobileMenuToggle.getAttribute('aria-expanded') === 'true') setMobileNavOpen(false);
}));
sidebar.querySelector('.brand').addEventListener('click', () => {
  if (mobileMenuToggle.getAttribute('aria-expanded') === 'true') setMobileNavOpen(false);
});
mobileMenuToggle.addEventListener('click', () => setMobileNavOpen(mobileMenuToggle.getAttribute('aria-expanded') !== 'true'));
mobileNavBackdrop.addEventListener('click', () => setMobileNavOpen(false));
document.querySelector('[data-go-resources]').addEventListener('click', () => setView('resources'));
nextButton.addEventListener('click', nextQuestion);
quizPopoutToggle.addEventListener('click', () => {
  if (pipWindow) restoreQuizFromPiP();
  else if (window.documentPictureInPicture) openQuizInPiP();
  else setQuizPopout(!quizLayout.classList.contains('is-floating'));
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (mobileMenuToggle.getAttribute('aria-expanded') === 'true') setMobileNavOpen(false);
  else if (pipWindow) restoreQuizFromPiP();
  else if (quizLayout.classList.contains('is-floating')) setQuizPopout(false);
});
$('#theme-toggle').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
enableQuizDragging();
setPictureInPictureButton(false);
initializeEnglish();
applyTheme(state.theme);
updateStats();
nextQuestion();
