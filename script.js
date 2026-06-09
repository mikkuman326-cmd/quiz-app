const questions = [
  {
    text: '日本の国鳥はどれですか？',
    choices: ['タンチョウ', 'キジ', 'トキ', 'ウグイス'],
    correct: 1,
    explanation: '日本の国鳥は「キジ」です。1947年に日本鳥学会が選定しました。',
  },
  {
    text: '世界で最も長い川はどれですか？',
    choices: ['アマゾン川', 'ミシシッピ川', 'ナイル川', '長江'],
    correct: 2,
    explanation: '世界最長の川は「ナイル川」で、全長は約6,650kmです。',
  },
  {
    text: '日本の都道府県の数は全部でいくつですか？',
    choices: ['44', '46', '47', '48'],
    correct: 2,
    explanation: '日本の都道府県は「47」です。1都・1道・2府・43県で構成されています。',
  },
  {
    text: '元素記号「Au」が表す元素はどれですか？',
    choices: ['銀', '銅', '鉄', '金'],
    correct: 3,
    explanation: '「Au」はラテン語の「Aurum」に由来し、「金（Gold）」を表します。',
  },
  {
    text: '光が1秒間に進む距離はおよそどのくらいですか？',
    choices: ['約3万km', '約30万km', '約300万km', '約3,000km'],
    correct: 1,
    explanation: '光の速さは真空中で約「30万km/秒」（正確には約299,792km/秒）です。',
  },
  {
    text: '日本で最も大きな湖はどれですか？',
    choices: ['霞ヶ浦', '諏訪湖', '浜名湖', '琵琶湖'],
    correct: 3,
    explanation: '日本最大の湖は「琵琶湖」で、滋賀県に位置し面積は約670km²です。',
  },
  {
    text: '太陽系で最も大きな惑星はどれですか？',
    choices: ['土星', '天王星', '木星', '海王星'],
    correct: 2,
    explanation: '太陽系最大の惑星は「木星」です。直径は地球の約11倍にもなります。',
  },
  {
    text: '富士山の標高として正しいものはどれですか？',
    choices: ['3,567m', '3,993m', '4,121m', '3,776m'],
    correct: 3,
    explanation: '富士山の標高は「3,776m」で、日本で最も高い山です。',
  },
  {
    text: '日本の初代内閣総理大臣は誰ですか？',
    choices: ['大隈重信', '伊藤博文', '板垣退助', '山県有朋'],
    correct: 1,
    explanation: '初代内閣総理大臣は「伊藤博文」です。1885年に就任しました。',
  },
  {
    text: '円周率（π）の値はおよそいくつですか？',
    choices: ['2.71', '3.41', '3.14', '4.13'],
    correct: 2,
    explanation: '円周率は「3.14159…」と続く無理数で、一般的に「3.14」と近似されます。',
  },
];

const state = {
  currentIndex: 0,
  score: 0,
  answered: false,
};

const questionNumberEl = document.getElementById('question-number');
const progressFillEl = document.getElementById('progress-fill');
const questionTextEl = document.getElementById('question-text');
const choicesEl = document.getElementById('choices');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const scoreTextEl = document.getElementById('score-text');
const scoreCommentEl = document.getElementById('score-comment');
const retryBtn = document.getElementById('retry-btn');

function loadQuestion() {
  const q = questions[state.currentIndex];
  const questionNum = state.currentIndex + 1;

  state.answered = false;
  feedbackEl.className = 'feedback hidden';
  feedbackEl.textContent = '';
  nextBtn.classList.add('hidden');

  questionNumberEl.textContent = `問題 ${questionNum} / ${questions.length}`;
  progressFillEl.style.width = `${(questionNum / questions.length) * 100}%`;
  questionTextEl.textContent = q.text;

  choicesEl.innerHTML = '';
  q.choices.forEach((choice, index) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.dataset.index = index;
    btn.addEventListener('click', () => selectAnswer(index));
    li.appendChild(btn);
    choicesEl.appendChild(li);
  });
}

function selectAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = questions[state.currentIndex];
  const allBtns = choicesEl.querySelectorAll('.choice-btn');

  allBtns.forEach((btn) => {
    btn.disabled = true;
    const i = parseInt(btn.dataset.index, 10);
    if (i === q.correct) {
      btn.classList.add('correct');
    } else if (i === selectedIndex) {
      btn.classList.add('incorrect');
    }
  });

  const isCorrect = selectedIndex === q.correct;
  if (isCorrect) state.score++;

  feedbackEl.textContent = (isCorrect ? '✓ 正解！　' : '✗ 不正解　') + q.explanation;
  feedbackEl.className = `feedback ${isCorrect ? 'correct-feedback' : 'incorrect-feedback'}`;

  const isLastQuestion = state.currentIndex === questions.length - 1;
  nextBtn.textContent = isLastQuestion ? '結果を見る' : '次の問題へ →';
  nextBtn.classList.remove('hidden');
}

function showResult() {
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');

  scoreTextEl.textContent = `${questions.length}問中 ${state.score}問正解`;

  const ratio = state.score / questions.length;
  let comment;
  if (ratio === 1) {
    comment = '素晴らしい！全問正解です！';
  } else if (ratio >= 0.8) {
    comment = 'とても良い成績です！';
  } else if (ratio >= 0.6) {
    comment = 'まずまずの結果です。復習してみましょう。';
  } else {
    comment = 'もう一度チャレンジしてみましょう！';
  }
  scoreCommentEl.textContent = comment;
}

function resetQuiz() {
  state.currentIndex = 0;
  state.score = 0;
  state.answered = false;

  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  loadQuestion();
}

nextBtn.addEventListener('click', () => {
  if (state.currentIndex < questions.length - 1) {
    state.currentIndex++;
    loadQuestion();
  } else {
    showResult();
  }
});

retryBtn.addEventListener('click', resetQuiz);

loadQuestion();
