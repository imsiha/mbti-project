const questions = [
    {
        question: "친구가 많은가요?",
        answers: [
            { text: "네", type: "E" },
            { text: "아니요", type: "I" }
        ]
    },
    {
        question: "바쁜 일정을 소화하고 드디어 쉬는 날, 어떤 시간을 보내고 싶나요?",
        answers: [
            { text: "밀린 친구들과의 만남", type: "E" },
            { text: "혼자만의 시간", type: "I" }
        ]
    },
        {
        question: "새로운 사람을 만나면?",
        answers: [
            { text: "쉽게 친해질 수 있다", type: "E" },
            { text: "집에 가고싶다", type: "I" }
        ]
    },    
    {
        question: "여행 계획을 세울 때 나는?",
        answers: [
            { text: "분 단위로 일정을 짠다", type: "J" },
            { text: "대충 정하고 즉흥적으로 다닌다", type: "P" }
        ]
    },
    {
        question: "계획이 틀어졌다. 나는?",
        answers: [
            { text: "스트레스를 받는다", type: "J" },
            { text: "괜찮다. 다른 걸 시도한다", type: "P" }
        ]
    },
    {
        question: "평소 나의 모습은?",
        answers: [
            { text: "계획적이고 나만의 루틴이 있다", type: "J" },
            { text: "그때 그때 다르다", type: "P" }
        ]
    },     
    {
        question: "어떤 일상을 선호하시나요?",
        answers: [
            { text: "반복되는 예측 가능한 일상", type: "S" },
            { text: "매일매일 새로운 예측 불가능한 일상", type: "N" }
        ]
    },
        {
        question: "어떤 타입의 사람인가요?",
        answers: [
            { text: "현실적인 사람 ", type: "S" },
            { text: "상상력이 풍부한 사람", type: "N" }
        ]
    },
        {
        question: "복잡해보이는 과제가 있을때",
        answers: [
            { text: "일단 해보면서 파악한다", type: "S" },
            { text: "생각과 걱정이 많아진다", type: "N" }
        ]
    },
    {
        question: "부모님에게 고민상담을 할 때",
        answers: [
            { text: "감정 케어를 받고 싶다", type: "F" },
            { text: "해결책을 얻고 싶다", type: "T" }
        ]
    },
    {
        question: "더 끌리는 단어는?",
        answers: [
            { text: "예의 바른", type: "F" },
            { text: "효율적인", type: "T" }
        ]
    },
    {
        question: "나에게 토론은?",
        answers: [
            { text: "힘들고 피곤하다. 피하고 싶다", type: "F" },
            { text: "흥미롭다. 이기고 싶다", type: "T" }
        ]
    },
    
];

// 각 유형별 점수를 담을 객체
const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
let currentQuestion = 0;

// 질문 출력
function showQuestion() {
    const q = questions[currentQuestion];

    document.querySelector("#question").textContent = q.question;

    const answersDiv = document.querySelector("#answers");
    answersDiv.innerHTML = "";

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.textContent = answer.text;

        btn.onclick = () => {
            selectAnswer(answer.type);
        };

        answersDiv.appendChild(btn);
    });
}

// 답 선택
function selectAnswer(type) {
    scores[type]++;
    currentQuestion++;

    updateProgress();

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// 결과
function showResult() {
    const mbti =
        (scores.E >= scores.I ? "E" : "I") +
        (scores.S >= scores.N ? "S" : "N") +
        (scores.T >= scores.F ? "T" : "F") +
        (scores.J >= scores.P ? "J" : "P");

    const info = descriptions[mbti];

    document.querySelector("#quiz").style.display = "none";

    const resultDiv = document.querySelector("#result");
    resultDiv.style.display = "block";

    resultDiv.innerHTML = `
        <h2>${mbti}</h2>
        <h3>${info.title}</h3>
        <p>${info.desc}</p>
    `;
}

// 진행바
function updateProgress() {
    const percent = (currentQuestion / questions.length) * 100;

    document.querySelector("#progress-fill").style.width = percent + "%";
    document.querySelector("#progress-text").textContent =
        currentQuestion + " / " + questions.length;
}

// 설명 데이터
const descriptions = {
    "ISTJ": { title: "청렴결백한 논리주의자", desc: "책임감이 강하고 체계적인 사람입니다." },
    "ISFJ": { title: "용감한 수호자", desc: "타인을 배려하고 헌신적인 사람입니다." },
    "INFJ": { title: "선의의 옹호자", desc: "깊은 통찰력과 이상을 가진 사람입니다." },
    "INTJ": { title: "용의주도한 전략가", desc: "계획적이고 목표지향적인 사람입니다." },

    "ISTP": { title: "만능 재주꾼", desc: "논리적이고 문제 해결 능력이 뛰어난 사람입니다." },
    "ISFP": { title: "호기심 많은 예술가", desc: "감각적이고 자유로운 사람입니다." },
    "INFP": { title: "열정적인 중재자", desc: "이상과 가치를 중요하게 여기는 사람입니다." },
    "INTP": { title: "논리적인 사색가", desc: "분석적이고 호기심이 많은 사람입니다." },

    "ESTP": { title: "모험을 즐기는 사업가", desc: "즉흥적이고 에너지가 넘치는 사람입니다." },
    "ESFP": { title: "자유로운 영혼의 연예인", desc: "사교적이고 즐거움을 추구하는 사람입니다." },
    "ENFP": { title: "재기발랄한 활동가", desc: "열정적이고 창의적인 사람입니다." },
    "ENTP": { title: "뜨거운 논쟁을 즐기는 변론가", desc: "아이디어가 풍부하고 도전을 즐기는 사람입니다." },

    "ESTJ": { title: "엄격한 관리자", desc: "현실적이고 조직적인 리더입니다." },
    "ESFJ": { title: "사교적인 외교관", desc: "타인과 협력하고 배려하는 사람입니다." },
    "ENFJ": { title: "정의로운 사회운동가", desc: "사람을 이끄는 따뜻한 리더입니다." },
    "ENTJ": { title: "대담한 통솔자", desc: "결단력 있고 목표를 이끄는 리더입니다." }
};
// 시작
showQuestion();
updateProgress();