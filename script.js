const questions = [
    {
        question: "Which is smallest bird in the world?",
        answers:[
            {text: "Sarus crane", correct:false},
            {text: "Bee Hummingbird", correct:true},
            {text: "Koels", correct:false},
            {text: "Peacock", correct:false},
        ]
    },
    {
        question: "Which is biggest continent in the world?",
        answers:[
            {text: "Australia", correct:false},
            {text: "Europe", correct:false},
            {text: "Asia", correct:true},
            {text: "South America", correct:false},
        ]
    },
    {
        question: "Which is widest island in India?",
        answers:[
            {text: "Great Nicobar Island", correct:true},
            {text: "Greenland", correct:false},
            {text: "Bitra Island", correct:false},
            {text: "Borneo", correct:false},
        ]
    },
    {
        question: "What is the famous food in Maharashtra?",
        answers:[
            {text: "Pizza", correct:false},
            {text: "Pasta", correct:false},
            {text: "Momos", correct:false},
            {text: "Puran Poli", correct:true},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();
