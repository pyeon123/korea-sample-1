// JavaScript 로직 시작
const quizzes = [
  // 자음 19개
  {answer:"ㄱ", name:"기역", roman:"giyeok", romanShort:"k"},
  {answer:"ㄴ", name:"니은", roman:"nieun", romanShort:"n"},
  {answer:"ㄷ", name:"디귿", roman:"digeut", romanShort:"d"},
  {answer:"ㄹ", name:"리을", roman:"rieul", romanShort:"r / l"},
  {answer:"ㅁ", name:"미음", roman:"mieum", romanShort:"m"},
  {answer:"ㅂ", name:"비읍", roman:"bieup", romanShort:"b / p"},
  {answer:"ㅅ", name:"시옷", roman:"siot", romanShort:"s"},
  {answer:"ㅇ", name:"이응", roman:"ieung", romanShort:"ng / silent"},
    
  {answer:"ㅈ", name:"지읒", roman:"jieut", romanShort:"j"},
  {answer:"ㅊ", name:"치읓", roman:"chieut", romanShort:"ch"},
  {answer:"ㅋ", name:"키읔", roman:"kieuk", romanShort:"kʰ"},
  {answer:"ㅌ", name:"티읕", roman:"tieut", romanShort:"tʰ"},
  {answer:"ㅍ", name:"피읖", roman:"pieup", romanShort:"pʰ"},
  {answer:"ㅎ", name:"히읗", roman:"hieut", romanShort:"h"},
  {answer:"ㄲ", name:"쌍기역", roman:"ssang-giyeok", romanShort:"kk"},
  {answer:"ㄸ", name:"쌍디귿", roman:"ssang-digeut", romanShort:"tt"},
  {answer:"ㅃ", name:"쌍비읍", roman:"ssang-bieup", romanShort:"pp"},
  {answer:"ㅆ", name:"쌍시옷", roman:"ssang-siot", romanShort:"ss"},
  {answer:"ㅉ", name:"쌍지읒", roman:"ssang-jieut", romanShort:"jj"},
     
  // 모음 21개
  {answer:"ㅏ", name:"아", roman:"a", romanShort:"a"},
  {answer:"ㅐ", name:"애", roman:"ae", romanShort:"ae"},
  {answer:"ㅓ", name:"어", roman:"eo", romanShort:"eo"},
  {answer:"ㅔ", name:"에", roman:"e", romanShort:"e"},
  {answer:"ㅗ", name:"오", roman:"o", romanShort:"o"},
  {answer:"ㅚ", name:"외", roman:"oe", romanShort:"oe"},
  {answer:"ㅜ", name:"우", roman:"u", romanShort:"u"},
  {answer:"ㅟ", name:"위", roman:"wi", romanShort:"wi"},
  {answer:"ㅡ", name:"으", roman:"eu", romanShort:"eu"},
  {answer:"ㅣ", name:"이", roman:"i", romanShort:"i"},
  {answer:"ㅑ", name:"야", roman:"ya", romanShort:"ya"},
  {answer:"ㅒ", name:"얘", roman:"yae", romanShort:"yae"},
  {answer:"ㅕ", name:"여", roman:"yeo", romanShort:"yeo"},
  {answer:"ㅖ", name:"예", roman:"ye", romanShort:"ye"},
  {answer:"ㅘ", name:"와", roman:"wa", romanShort:"wa"},
  {answer:"ㅙ", name:"왜", roman:"wae", romanShort:"wae"},
  {answer:"ㅛ", name:"요", roman:"yo", romanShort:"yo"},
  {answer:"ㅝ", name:"워", roman:"wo", romanShort:"wo"},
  {answer:"ㅞ", name:"웨", roman:"we", romanShort:"we"},
  {answer:"ㅠ", name:"유", roman:"yu", romanShort:"yu"},
  {answer:"ㅢ", name:"의", roman:"ui", romanShort:"ui"}
];
let currentQuiz = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// 퀴즈 순서 무작위화
const shuffledQuizzes = shuffle([...quizzes]);

function loadQuiz() {
  const quiz = shuffledQuizzes[currentQuiz];
  document.getElementById("quiz-letter").innerText = quiz.answer;
  document.getElementById("roman-letter").innerText = "(" + quiz.romanShort + ")";
  document.getElementById("options").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("nextBtn").style.display = "none";
  
  // 정답을 포함한 3개의 옵션을 구성
  let allOptions = shuffle(quizzes).slice(0, 2);
  
  // 정답을 확실히 포함하기 위해 다시 추가하고 무작위 섞기
  allOptions = allOptions.filter(opt => opt.answer !== quiz.answer).slice(0, 2);
  allOptions.push(quiz); 
  let shuffledOptions = shuffle(allOptions);

  shuffledOptions.forEach(opt => {
    let row = document.createElement("div");
    row.classList.add("option-row");

    let answerBtn = document.createElement("button");
    answerBtn.classList.add("answer-btn");
    answerBtn.innerText = opt.name + " (" + opt.roman + ")";
    answerBtn.onclick = () => checkAnswer(opt.answer, opt.name, opt.roman);

    let soundBtn = document.createElement("button");
    soundBtn.classList.add("sound-btn");
    soundBtn.innerText = "🔊";
    soundBtn.onclick = () => playSound(opt.name);

    row.appendChild(answerBtn);
    row.appendChild(soundBtn);
    document.getElementById("options").appendChild(row);
  });
}

function checkAnswer(selected, name, roman) {
  const quiz = shuffledQuizzes[currentQuiz];
  let result = document.getElementById("result");

  if (selected === quiz.answer) {
    result.innerHTML = "✅ Correct! " + name + " (" + roman + ")";
    result.style.color = "green";
    document.getElementById("nextBtn").style.display = "block";
  } else {
    result.innerHTML = "❌ Wrong! Try again.";
    result.style.color = "red";
  }
}

function nextQuiz() {
  currentQuiz++;
  if (currentQuiz < shuffledQuizzes.length) {
    loadQuiz();
  } else {
    document.getElementById("quiz-letter").innerText = "🎉";
    document.getElementById("roman-letter").innerText = "";
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").innerHTML = "You finished all 40 Korean letters!";
    document.getElementById("nextBtn").style.display = "none";
  }
}

function playSound(text) {
  let utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ko-KR";
  speechSynthesis.speak(utterance);
}

// 첫 로드
loadQuiz();
// JavaScript 로직 끝