const questions = [
    {
        q: "Which loop runs at least once?",
        
        options: ["for", "While", "do...While","loop"],
        answer: "do...While"
    },
    {
        q: "How to declare constant Variable?",
        
        options: ["const", "let", "var","constant"],
        answer: "const"
    },
    {
        q: "Which method selects element by ID?",
        
        options: ["getElement()", "query", "selectId()","getElementById()"],
        answer: "getElementById()"
    },
    {
        q: "javaScript is used for?",
        
        options: ["styling", "structure", "interactivity","Database"],
        answer: "interactivity"
    }
];

let currentQ = 0;
let score = 0;
let studentName = "";
let selectedAnswer = "";

function startQuiz() {
    studentName = document.getElementById('studentName').value;
    if(studentName === "") {
        alert("Please enter your name");
        return;
    }
    document.getElementById('startScreen').style.display = "none";
    document.getElementById('quizScreen').style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    let q = questions[currentQ];
    document.getElementById('questionNo').innerText = `Question ${currentQ + 1} of ${questions.length}`;
    document.getElementById('questionText').innerText = q.q;

    if(q.img) {
        document.getElementById('questionImg').src = q.img;
        document.getElementById('questionImg').style.display = "block";
    } else {
        document.getElementById('questionImg').style.display = "none";
    }

    let optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = "";
    q.options.forEach(opt => {
        optionsDiv.innerHTML += `
            <label class="option-box">
                <input type="radio" name="option" value="${opt}" onclick="selectedAnswer=this.value"> ${opt}
            </label>
        `;
    });
}

function nextQuestion() {
    if(selectedAnswer === "") {
        alert("Please select an option");
        return;
    }
    if(selectedAnswer === questions[currentQ].answer) {
        score++;
        console.log(score);
    }
    currentQ++;
    selectedAnswer = "";

    if(currentQ < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('quizScreen').style.display = "none";
    document.getElementById('resultScreen').style.display = "block";
    let percentage = Math.round((score / questions.length) * 100);
    document.getElementById('finalScore').innerText = `${studentName}, Your Score: ${score}/${questions.length} = ${percentage}%`;

    let result = { name: studentName, score: percentage };
    let results = JSON.parse(localStorage.getItem('quizResults')) || [];
    results.push(result);
    localStorage.setItem('quizResults', JSON.stringify(results));
}

function restartQuiz() {
    currentQ = 0; score = 0;
    document.getElementById('resultScreen').style.display = "none";
    document.getElementById('startScreen').style.display = "block";
}