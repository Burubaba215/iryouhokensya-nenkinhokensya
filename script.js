const quizItems = [
  {
    mode: "基礎確認",
    question: "医療保険者の説明として正しいものはどれ？",
    choices: [
      "病気やけがの医療保険を運営し、第2号被保険者の介護保険料徴収にも関係する",
      "65歳以上の介護保険を必ず直接運営する",
      "老齢年金、障害年金、遺族年金だけを給付する",
      "介護サービス計画を作成する専門職である"
    ],
    answer: 0,
    explanation: "医療保険者は健康保険組合、協会けんぽ、市町村など。40〜64歳の第2号被保険者では、医療保険料とあわせて介護保険料を徴収する点が重要です。"
  },
  {
    mode: "基礎確認",
    question: "年金保険者と関係が深い介護保険料の徴収方法はどれ？",
    choices: [
      "普通徴収",
      "特別徴収",
      "利用者負担",
      "現物給付"
    ],
    answer: 1,
    explanation: "65歳以上の第1号被保険者では、年金から天引きされる特別徴収が出題ポイントです。年金保険者という言葉はここで混ざりやすいです。"
  },
  {
    mode: "第2号被保険者",
    question: "介護保険の第2号被保険者になる条件として正しいものはどれ？",
    choices: [
      "40〜64歳で医療保険に加入していること",
      "40〜64歳なら医療保険の加入に関係なく対象になること",
      "65歳以上で市町村に住所があること",
      "20歳以上で年金保険料を納めていること"
    ],
    answer: 0,
    explanation: "第2号被保険者は、40歳以上65歳未満の医療保険加入者です。「医療保険に入っている人だけ」がキーワードです。"
  },
  {
    mode: "徴収",
    question: "会社員で40〜64歳の人の介護保険料は、一般に何とあわせて徴収される？",
    choices: [
      "固定資産税",
      "医療保険料",
      "住民票発行手数料",
      "介護サービス利用料"
    ],
    answer: 1,
    explanation: "第2号被保険者の介護保険料は、加入している医療保険の保険料と一体的に徴収されます。"
  },
  {
    mode: "保険者の区別",
    question: "介護保険を運営する保険者として正しいものはどれ？",
    choices: [
      "市町村および特別区",
      "健康保険組合だけ",
      "日本年金機構だけ",
      "ケアマネジャー個人"
    ],
    answer: 0,
    explanation: "介護保険の保険者は市町村および特別区です。徴収の窓口として医療保険者や年金が出てくる点と分けて覚えます。"
  },
  {
    mode: "混乱ポイント",
    question: "「医療保険者」と「介護保険者」の関係として最も適切なのはどれ？",
    choices: [
      "同じ意味であり、常に市町村を指す",
      "医療保険者は第2号被保険者の保険料徴収に関わり、介護保険者は介護保険を運営する",
      "医療保険者は65歳以上の年金天引きだけを担当する",
      "介護保険者は病院代だけを負担する"
    ],
    answer: 1,
    explanation: "試験では「運営する主体」と「徴収の窓口」を分けると整理しやすいです。介護保険者は市町村・特別区、医療保険者は第2号被保険者の徴収に関係します。"
  },
  {
    mode: "代表例",
    question: "医療保険者の代表例として適切でないものはどれ？",
    choices: [
      "健康保険組合",
      "全国健康保険協会",
      "市町村国民健康保険",
      "指定居宅介護支援事業者"
    ],
    answer: 3,
    explanation: "指定居宅介護支援事業者はケアプラン作成などに関わる事業者で、医療保険者の代表例ではありません。"
  },
  {
    mode: "第1号被保険者",
    question: "65歳以上の第1号被保険者の介護保険料について正しいものはどれ？",
    choices: [
      "医療保険者が必ず医療保険料と一緒に徴収する",
      "市町村が徴収し、年金からの特別徴収が行われる場合がある",
      "介護サービスを使うまで一切発生しない",
      "勤務先の健康保険組合だけが決定する"
    ],
    answer: 1,
    explanation: "65歳以上では市町村が徴収します。一定の場合、年金から天引きされる特別徴収になります。"
  },
  {
    mode: "ひっかけ",
    question: "「年金保険者」はケアマネ試験では何と結びつけると覚えやすい？",
    choices: [
      "40代・50代の医療保険料との一括徴収",
      "65歳以上の年金天引き",
      "介護認定調査の実施",
      "要介護認定の主治医意見書作成"
    ],
    answer: 1,
    explanation: "年金保険者は、65歳以上の介護保険料の特別徴収と関連づけると整理しやすいです。"
  },
  {
    mode: "総仕上げ",
    question: "次のうち、最も正しい整理はどれ？",
    choices: [
      "医療保険者は65歳以上の介護保険料だけを徴収する",
      "年金保険者は第2号被保険者の医療保険料を徴収する",
      "第2号被保険者は医療保険者、第1号被保険者は市町村・年金天引きとの関係で整理する",
      "介護保険では医療保険者も年金保険者も出題されない"
    ],
    answer: 2,
    explanation: "第2号被保険者は医療保険加入が前提で、介護保険料は医療保険料とあわせて徴収。第1号被保険者は市町村が徴収し、特別徴収では年金天引きが関係します。"
  }
];

const questionText = document.querySelector("#questionText");
const choicesEl = document.querySelector("#choices");
const feedbackEl = document.querySelector("#feedback");
const nextButton = document.querySelector("#nextButton");
const restartButton = document.querySelector("#restartButton");
const scoreEl = document.querySelector("#score");
const answeredEl = document.querySelector("#answered");
const questionCountEl = document.querySelector("#questionCount");
const modeLabelEl = document.querySelector("#modeLabel");
const progressBar = document.querySelector("#progressBar");

let order = [];
let currentIndex = 0;
let score = 0;
let answered = 0;
let selected = false;

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function startQuiz() {
  order = shuffle(quizItems);
  currentIndex = 0;
  score = 0;
  answered = 0;
  selected = false;
  updateStats();
  renderQuestion();
}

function renderQuestion() {
  const item = order[currentIndex];
  selected = false;
  questionText.textContent = item.question;
  questionCountEl.textContent = `${currentIndex + 1} / ${order.length}`;
  modeLabelEl.textContent = item.mode;
  feedbackEl.textContent = "選択肢を選ぶと解説が表示されます。";
  nextButton.disabled = true;
  nextButton.textContent = currentIndex === order.length - 1 ? "結果を見る" : "次の問題";
  choicesEl.replaceChildren();

  item.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => selectAnswer(index));
    choicesEl.append(button);
  });

  updateProgress();
}

function selectAnswer(index) {
  if (selected) return;
  selected = true;

  const item = order[currentIndex];
  const buttons = [...choicesEl.querySelectorAll(".choice")];
  const isCorrect = index === item.answer;

  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === item.answer) button.classList.add("correct");
    if (buttonIndex === index && !isCorrect) button.classList.add("wrong");
  });

  if (isCorrect) score += 1;
  answered += 1;
  updateStats();

  feedbackEl.innerHTML = `<strong>${isCorrect ? "正解" : "不正解"}</strong><br>${item.explanation}`;
  nextButton.disabled = false;
}

function showResult() {
  const rate = Math.round((score / order.length) * 100);
  questionText.textContent = `結果：${score}問正解 / ${order.length}問中`;
  questionCountEl.textContent = "完了";
  modeLabelEl.textContent = `${rate}%`;
  choicesEl.replaceChildren();
  feedbackEl.innerHTML = resultMessage(rate);
  nextButton.disabled = true;
  progressBar.style.width = "100%";
}

function resultMessage(rate) {
  if (rate >= 90) {
    return "<strong>かなり安定しています。</strong><br>ひっかけ対策として、第1号・第2号、医療保険者・年金保険者・市町村の役割を言葉で説明できるか確認しましょう。";
  }
  if (rate >= 70) {
    return "<strong>合格ラインに近い理解です。</strong><br>第2号被保険者は医療保険者、65歳以上は市町村と特別徴収、という軸をもう一度固めましょう。";
  }
  return "<strong>整理し直す価値があります。</strong><br>まずは「医療保険者＝40〜64歳の徴収窓口」「年金保険者＝65歳以上の年金天引き」と覚えるところから始めましょう。";
}

function updateStats() {
  scoreEl.textContent = score;
  answeredEl.textContent = answered;
}

function updateProgress() {
  progressBar.style.width = `${(currentIndex / order.length) * 100}%`;
}

nextButton.addEventListener("click", () => {
  if (currentIndex === order.length - 1) {
    showResult();
    return;
  }
  currentIndex += 1;
  renderQuestion();
});

restartButton.addEventListener("click", startQuiz);

startQuiz();
