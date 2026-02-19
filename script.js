// Quiz Questions Database
const quizData = {
    html: {
        easy: [
            { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], correct: 0 },
            { question: "Which HTML tag is used for the largest heading?", options: ["<heading>", "<h6>", "<h1>", "<head>"], correct: 2 },
            { question: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<br>", "<lb>", "<newline>"], correct: 1 },
            { question: "Which character is used to indicate an end tag?", options: ["/", "\\", "<", ">"], correct: 0 },
            { question: "What is the correct HTML for creating a hyperlink?", options: ["<a url='url'>", "<a href='url'>", "<link href='url'>", "<hyperlink>"], correct: 1 }
        ],
        medium: [
            { question: "Which HTML attribute specifies an alternate text for an image?", options: ["title", "alt", "src", "longdesc"], correct: 1 },
            { question: "What is the correct HTML for making a checkbox?", options: ["<input type='check'>", "<checkbox>", "<input type='checkbox'>", "<check>"], correct: 2 },
            { question: "Which HTML element defines the title of a document?", options: ["<meta>", "<head>", "<title>", "<header>"], correct: 2 },
            { question: "What is the correct HTML element for playing video files?", options: ["<movie>", "<video>", "<media>", "<film>"], correct: 1 },
            { question: "Which doctype is correct for HTML5?", options: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!HTML5>", "<DOCTYPE>"], correct: 0 }
        ],
        hard: [
            { question: "Which HTML element is used to specify a footer for a document?", options: ["<bottom>", "<section>", "<footer>", "<foot>"], correct: 2 },
            { question: "What is the correct HTML for making a text area?", options: ["<textarea>", "<input type='textarea'>", "<input type='textbox'>", "<textbox>"], correct: 0 },
            { question: "Which HTML attribute is used to define inline styles?", options: ["class", "style", "styles", "font"], correct: 1 },
            { question: "What is the correct HTML for inserting a background image?", options: ["<background img='bg.jpg'>", "<body bg='bg.jpg'>", "<body style='background-image:url(bg.jpg)'>", "<img background='bg.jpg'>"], correct: 2 },
            { question: "Which HTML element defines navigation links?", options: ["<navigate>", "<nav>", "<navigation>", "<links>"], correct: 1 }
        ]
    },
    css: {
        easy: [
            { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correct: 1 },
            { question: "Which HTML tag is used to define an internal style sheet?", options: ["<style>", "<css>", "<script>", "<styles>"], correct: 0 },
            { question: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "bg-color"], correct: 2 },
            { question: "How do you add a background color for all <h1> elements?", options: ["h1.all {background-color:#FFFFFF;}", "h1 {background-color:#FFFFFF;}", "all.h1 {background-color:#FFFFFF;}", "h1:all {background-color:#FFFFFF;}"], correct: 1 },
            { question: "Which CSS property controls the text size?", options: ["text-size", "font-size", "text-style", "font-style"], correct: 1 }
        ],
        medium: [
            { question: "How do you make each word in a text start with a capital letter?", options: ["text-transform:capitalize", "text-style:capitalize", "transform:capitalize", "text:capitalize"], correct: 0 },
            { question: "Which property is used to change the font of an element?", options: ["font-family", "font-weight", "font-style", "font-type"], correct: 0 },
            { question: "How do you display hyperlinks without an underline?", options: ["a {text-decoration:none;}", "a {decoration:no-underline;}", "a {underline:none;}", "a {text-decoration:no-underline;}"], correct: 0 },
            { question: "How do you make a list that lists its items with squares?", options: ["list-type: square;", "list-style-type: square;", "list: square;", "type: square;"], correct: 1 },
            { question: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "demo", "*demo"], correct: 1 }
        ],
        hard: [
            { question: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], correct: 3 },
            { question: "Which property is used to create space between the element's border and inner content?", options: ["margin", "padding", "spacing", "border-spacing"], correct: 1 },
            { question: "What is the correct CSS syntax for making all <p> elements bold?", options: ["p {text-size:bold;}", "p {font-weight:bold;}", "<p style='text-size:bold'>", "p {text-weight:bold;}"], correct: 1 },
            { question: "How do you make the text bold?", options: ["font:bold;", "style:bold;", "font-weight:bold;", "text:bold;"], correct: 2 },
            { question: "Which CSS property is used to change the text color of an element?", options: ["text-color", "color", "font-color", "text"], correct: 1 }
        ]
    },
    javascript: {
        easy: [
            { question: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], correct: 2 },
            { question: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World');", "alert('Hello World');", "msgBox('Hello World');", "alertBox('Hello World');"], correct: 1 },
            { question: "How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "create myFunction()"], correct: 0 },
            { question: "How do you call a function named 'myFunction'?", options: ["call myFunction()", "myFunction()", "call function myFunction()", "Call.myFunction()"], correct: 1 },
            { question: "How to write an IF statement in JavaScript?", options: ["if i = 5 then", "if i == 5 then", "if (i == 5)", "if i = 5"], correct: 2 }
        ],
        medium: [
            { question: "How does a FOR loop start?", options: ["for (i = 0; i <= 5)", "for (i = 0; i <= 5; i++)", "for i = 1 to 5", "for (i <= 5; i++)"], correct: 1 },
            { question: "How can you add a comment in JavaScript?", options: ["'This is a comment", "//This is a comment", "<!--This is a comment-->", "**This is a comment**"], correct: 1 },
            { question: "What is the correct way to write a JavaScript array?", options: ["var colors = 'red', 'green', 'blue'", "var colors = (1:'red', 2:'green', 3:'blue')", "var colors = ['red', 'green', 'blue']", "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"], correct: 2 },
            { question: "How do you round the number 7.25 to the nearest integer?", options: ["rnd(7.25)", "Math.round(7.25)", "Math.rnd(7.25)", "round(7.25)"], correct: 1 },
            { question: "Which event occurs when the user clicks on an HTML element?", options: ["onchange", "onclick", "onmouseclick", "onmouseover"], correct: 1 }
        ],
        hard: [
            { question: "What is the correct syntax for referring to an external script called 'xxx.js'?", options: ["<script href='xxx.js'>", "<script name='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"], correct: 2 },
            { question: "How do you declare a JavaScript variable?", options: ["var carName;", "variable carName;", "v carName;", "declare carName;"], correct: 0 },
            { question: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], correct: 2 },
            { question: "What will the following code return: Boolean(10 > 9)?", options: ["false", "true", "NaN", "undefined"], correct: 1 },
            { question: "Is JavaScript case-sensitive?", options: ["No", "Yes", "Sometimes", "Depends on browser"], correct: 1 }
        ]
    },
    general: {
        easy: [
            { question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], correct: 2 },
            { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
            { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
            { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"], correct: 2 }
        ],
        medium: [
            { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 },
            { question: "Which element has the chemical symbol 'Au'?", options: ["Silver", "Gold", "Copper", "Aluminum"], correct: 1 },
            { question: "In what year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
            { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], correct: 2 },
            { question: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "Thailand", "South Korea"], correct: 1 }
        ],
        hard: [
            { question: "What is the speed of light?", options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "499,792 km/s"], correct: 0 },
            { question: "Who wrote 'To Kill a Mockingbird'?", options: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"], correct: 0 },
            { question: "What is the largest organ in the human body?", options: ["Heart", "Brain", "Liver", "Skin"], correct: 3 },
            { question: "Which programming language was developed by James Gosling?", options: ["Python", "Java", "C++", "Ruby"], correct: 1 },
            { question: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], correct: 2 }
        ]
    }
};

// State Management
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let userAnswers = [];
let selectedCategory = 'html';
let selectedDifficulty = 'easy';

// Audio Context for Sound Effects
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Sound Effects
const playSound = (frequency, duration, type = 'correct') => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
};

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const reviewScreen = document.getElementById('reviewScreen');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const reviewBtn = document.getElementById('reviewBtn');
const backToResultBtn = document.getElementById('backToResultBtn');
const categorySelect = document.getElementById('categorySelect');
const difficultySelect = document.getElementById('difficultySelect');
const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionEl = document.getElementById('currentQuestion');
const totalQuestionsEl = document.getElementById('totalQuestions');
const timerEl = document.getElementById('timer');
const progressBar = document.getElementById('progressBar');
const highScoreDisplay = document.getElementById('highScoreDisplay');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadHighScore();
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    reviewBtn.addEventListener('click', showReview);
    backToResultBtn.addEventListener('click', backToResult);
});

// Load High Score
const loadHighScore = () => {
    const highScore = localStorage.getItem('quizHighScore') || 0;
    highScoreDisplay.textContent = highScore;
};

// Save High Score
const saveHighScore = (newScore) => {
    const highScore = localStorage.getItem('quizHighScore') || 0;
    if (newScore > highScore) {
        localStorage.setItem('quizHighScore', newScore);
        highScoreDisplay.textContent = newScore;
    }
};

// Shuffle Array
const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

// Start Quiz
const startQuiz = () => {
    selectedCategory = categorySelect.value;
    selectedDifficulty = difficultySelect.value;
    
    currentQuestions = shuffleArray(quizData[selectedCategory][selectedDifficulty]);
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    
    totalQuestionsEl.textContent = currentQuestions.length;
    showQuestion();
};

// Show Question
const showQuestion = () => {
    resetTimer();
    startTimer();
    
    const question = currentQuestions[currentQuestionIndex];
    const shuffledOptions = question.options.map((opt, idx) => ({ text: opt, originalIndex: idx }));
    const randomizedOptions = shuffleArray(shuffledOptions);
    
    questionEl.textContent = question.question;
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    
    optionsContainer.innerHTML = '';
    randomizedOptions.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.classList.add('option');
        optionEl.textContent = option.text;
        optionEl.style.animationDelay = `${index * 0.1}s`;
        optionEl.addEventListener('click', () => selectAnswer(option.originalIndex, optionEl));
        optionsContainer.appendChild(optionEl);
    });
    
    nextBtn.classList.add('hidden');
    updateProgressBar();
};

// Select Answer
const selectAnswer = (selectedIndex, selectedEl) => {
    clearInterval(timer);
    
    const question = currentQuestions[currentQuestionIndex];
    const allOptions = document.querySelectorAll('.option');
    
    allOptions.forEach(opt => opt.classList.add('disabled'));
    
    userAnswers.push({
        question: question.question,
        userAnswer: question.options[selectedIndex],
        correctAnswer: question.options[question.correct],
        isCorrect: selectedIndex === question.correct
    });
    
    if (selectedIndex === question.correct) {
        selectedEl.classList.add('correct');
        score++;
        playSound(800, 0.2, 'correct');
    } else {
        selectedEl.classList.add('wrong');
        allOptions.forEach((opt, idx) => {
            if (opt.textContent === question.options[question.correct]) {
                opt.classList.add('correct');
            }
        });
        playSound(200, 0.3, 'wrong');
    }
    
    setTimeout(() => {
        if (currentQuestionIndex < currentQuestions.length - 1) {
            nextQuestion();
        } else {
            showResult();
        }
    }, 1500);
};

// Next Question
const nextQuestion = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
};

// Timer Functions
const startTimer = () => {
    timeLeft = 15;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 5) {
            timerEl.classList.add('warning');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
};

const resetTimer = () => {
    clearInterval(timer);
    timeLeft = 15;
    timerEl.classList.remove('warning');
};

const updateTimerDisplay = () => {
    timerEl.textContent = `⏱️ ${timeLeft}s`;
};

const handleTimeout = () => {
    const question = currentQuestions[currentQuestionIndex];
    userAnswers.push({
        question: question.question,
        userAnswer: 'No answer',
        correctAnswer: question.options[question.correct],
        isCorrect: false
    });
    
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach((opt, idx) => {
        opt.classList.add('disabled');
        if (opt.textContent === question.options[question.correct]) {
            opt.classList.add('correct');
        }
    });
    
    playSound(200, 0.3, 'wrong');
    
    setTimeout(() => {
        if (currentQuestionIndex < currentQuestions.length - 1) {
            nextQuestion();
        } else {
            showResult();
        }
    }, 1500);
};

// Update Progress Bar
const updateProgressBar = () => {
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
};

// Show Result
const showResult = () => {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const percentage = Math.round((score / currentQuestions.length) * 100);
    
    saveHighScore(score);
    
    document.getElementById('scoreNumber').textContent = '0';
    document.getElementById('totalScore').textContent = currentQuestions.length;
    document.getElementById('correctAnswers').textContent = score;
    document.getElementById('wrongAnswers').textContent = currentQuestions.length - score;
    document.getElementById('percentage').textContent = `${percentage}%`;
    
    animateScore();
    animateCircle(percentage);
};

// Animate Score
const animateScore = () => {
    let current = 0;
    const target = score;
    const increment = target / 50;
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counter);
        }
        document.getElementById('scoreNumber').textContent = Math.floor(current);
    }, 30);
};

// Animate Circle
const animateCircle = (percentage) => {
    const circle = document.getElementById('scoreCircle');
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (percentage / 100) * circumference;
    
    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
    }, 100);
};

// Show Review
const showReview = () => {
    resultScreen.classList.add('hidden');
    reviewScreen.classList.remove('hidden');
    
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';
    
    userAnswers.forEach((answer, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-item');
        
        const questionEl = document.createElement('div');
        questionEl.classList.add('review-question');
        questionEl.textContent = `${index + 1}. ${answer.question}`;
        
        const userAnswerEl = document.createElement('div');
        userAnswerEl.classList.add('review-answer');
        
        if (answer.isCorrect) {
            userAnswerEl.classList.add('both-correct');
            userAnswerEl.textContent = `✓ Your answer: ${answer.userAnswer}`;
        } else {
            userAnswerEl.classList.add('user-answer');
            userAnswerEl.textContent = `✗ Your answer: ${answer.userAnswer}`;
            
            const correctAnswerEl = document.createElement('div');
            correctAnswerEl.classList.add('review-answer', 'correct-answer');
            correctAnswerEl.textContent = `✓ Correct answer: ${answer.correctAnswer}`;
            reviewItem.appendChild(questionEl);
            reviewItem.appendChild(userAnswerEl);
            reviewItem.appendChild(correctAnswerEl);
            reviewContainer.appendChild(reviewItem);
            return;
        }
        
        reviewItem.appendChild(questionEl);
        reviewItem.appendChild(userAnswerEl);
        reviewContainer.appendChild(reviewItem);
    });
};

// Back to Result
const backToResult = () => {
    reviewScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
};

// Restart Quiz
const restartQuiz = () => {
    resultScreen.classList.add('hidden');
    reviewScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
};
