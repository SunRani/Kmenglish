
/* VOCABULARY DATA */

const greetings = [

    {
        english: "Hello!",
        khmer: "សួស្តី!",
        pronunciation: "/həˈloʊ/",
        category: "Greetings"
    },

    {
        english: "Good morning.",
        khmer: "អរុណសួស្តី។",
        pronunciation: "/ɡʊd ˈmɔːrnɪŋ/",
        category: "Greetings"
    },

    {
        english: "Good afternoon.",
        khmer: "សួស្តីនៅពេលរសៀល។",
        pronunciation: "/ɡʊd ˌæftərˈnuːn/",
        category: "Greetings"
    },

    {
        english: "Good evening.",
        khmer: "សួស្តីនៅពេលល្ងាច។",
        pronunciation: "/ɡʊd ˈiːvnɪŋ/",
        category: "Greetings"
    },

    {
        english: "How are you?",
        khmer: "តើអ្នកសុខសប្បាយជាទេ?",
        pronunciation: "/haʊ ɑːr juː/",
        category: "Basic Conversations"
    },

    {
        english: "I'm fine, thank you.",
        khmer: "ខ្ញុំសុខសប្បាយទេ អរគុណ។",
        pronunciation: "/aɪm faɪn θæŋk juː/",
        category: "Basic Conversations"
    },

    {
        english: "What's your name?",
        khmer: "តើអ្នកឈ្មោះអ្វី?",
        pronunciation: "/wʌts jɔːr neɪm/",
        category: "Introductions"
    },

    {
        english: "My name is...",
        khmer: "ខ្ញុំឈ្មោះ...",
        pronunciation: "/maɪ neɪm ɪz/",
        category: "Introductions"
    },

    {
        english: "Nice to meet you.",
        khmer: "រីករាយដែលបានស្គាល់អ្នក។",
        pronunciation: "/naɪs tə miːt juː/",
        category: "Introductions"
    },

    {
        english: "Where are you from?",
        khmer: "តើអ្នកមកពីណា?",
        pronunciation: "/wer ɑːr juː frʌm/",
        category: "Introductions"
    },

    {
        english: "Thank you.",
        khmer: "អរគុណ។",
        pronunciation: "/θæŋk juː/",
        category: "Polite Expressions"
    },

    {
        english: "Goodbye!",
        khmer: "លាហើយ!",
        pronunciation: "/ɡʊdˈbaɪ/",
        category: "Farewells"
    }

];


/* FLASHCARD ELEMENTS */

const englishWord = document.querySelector("#english-word");
const translation = document.querySelector("#translation");
const pronunciation = document.querySelector("#pronunciation");
const category = document.querySelector("#card-category");
const cardHint = document.querySelector("#card-hint");

const flipButton = document.querySelector("#flip-button");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const audioButton = document.querySelector("#audio-button");

const progressText = document.querySelector("#progress-text");
const progressFill = document.querySelector("#progress-fill");


/* FLASHCARD STATE */

let currentIndex = 0;
let isFlipped = false;


/* DISPLAY FLASHCARD */

function displayCard() {

    const card = greetings[currentIndex];

    englishWord.textContent = card.english;
    pronunciation.textContent = card.pronunciation;
    category.textContent = card.category;

    translation.textContent = card.khmer;

    translation.classList.remove("visible");

    isFlipped = false;

    flipButton.textContent = "Show Translation";

    cardHint.textContent = "Click the button to reveal the translation.";

    progressText.textContent =
        `${currentIndex + 1} / ${greetings.length}`;

    const progress =
        ((currentIndex + 1) / greetings.length) * 100;

    progressFill.style.width = `${progress}%`;

    previousButton.disabled = currentIndex === 0;

    nextButton.disabled =
        currentIndex === greetings.length - 1;

}


/* FLIP CARD */

flipButton.addEventListener("click", () => {

    isFlipped = !isFlipped;

    if (isFlipped) {

        translation.classList.add("visible");

        flipButton.textContent = "Hide Translation";

        cardHint.textContent = "Try saying the phrase in English!";

    } else {

        translation.classList.remove("visible");

        flipButton.textContent = "Show Translation";

        cardHint.textContent = "Click the button to reveal the translation.";

    }

});


/* NEXT CARD */

nextButton.addEventListener("click", () => {

    if (currentIndex < greetings.length - 1) {

        currentIndex++;

        displayCard();

    }

});


/* PREVIOUS CARD */

previousButton.addEventListener("click", () => {

    if (currentIndex > 0) {

        currentIndex--;

        displayCard();

    }

});


/* TEXT TO SPEECH */

audioButton.addEventListener("click", () => {

    if (!("speechSynthesis" in window)) {
        cardHint.textContent = "Audio is not supported in this browser.";
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        greetings[currentIndex].english
    );

    speech.lang = "en-US";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);

});


/* QUIZ DATA */

const quizQuestions = greetings.slice(0, 10);

let quizIndex = 0;
let quizScore = 0;
let answered = false;


/* QUIZ ELEMENTS */

const quizQuestion = document.querySelector("#quiz-question");
const quizOptions = document.querySelector("#quiz-options");
const quizFeedback = document.querySelector("#quiz-feedback");
const quizNext = document.querySelector("#quiz-next");
const questionNumber = document.querySelector("#question-number");


/* SHUFFLE ARRAY */

function shuffleArray(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


/* DISPLAY QUIZ QUESTION */

function displayQuestion() {

    if (quizIndex >= quizQuestions.length) {

        showQuizResults();

        return;

    }

    answered = false;

    const question = quizQuestions[quizIndex];

    questionNumber.textContent =
        `Question ${quizIndex + 1} of ${quizQuestions.length}`;

    quizQuestion.textContent =
        `What does "${question.english}" mean?`;

    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";

    quizNext.disabled = true;

    quizNext.textContent = "Next Question →";

    quizOptions.innerHTML = "";

    // Get three incorrect answers.

    const wrongAnswers = shuffleArray(
        greetings.filter(card => card !== question)
    ).slice(0, 3);

    // Add the correct answer.

    const answers = shuffleArray([
        question,
        ...wrongAnswers
    ]);

    // Create answer buttons.

    answers.forEach(answer => {

        const button = document.createElement("button");

        button.classList.add("quiz-option");

        button.textContent = answer.khmer;

        button.addEventListener("click", () => {

            checkAnswer(button, answer, question);

        });

        quizOptions.appendChild(button);

    });

}


/* CHECK ANSWER */

function checkAnswer(button, answer, question) {

    if (answered) return;

    answered = true;

    const buttons =
        document.querySelectorAll(".quiz-option");

    buttons.forEach(option => {

        option.disabled = true;

        if (option.textContent === question.khmer) {
            option.classList.add("correct");
        }

    });

    if (answer === question) {

        quizScore++;

        quizFeedback.textContent = "Correct! Great job!";

        quizFeedback.classList.add("correct");

    } else {

        button.classList.add("incorrect");

        quizFeedback.textContent =
            `Not quite! The correct answer is: ${question.khmer}`;

        quizFeedback.classList.add("incorrect");

    }

    quizNext.disabled = false;

}


/* NEXT QUIZ QUESTION */

quizNext.addEventListener("click", () => {

    if (quizIndex >= quizQuestions.length) {

        quizIndex = 0;
        quizScore = 0;

    } else {

        quizIndex++;

    }

    displayQuestion();

});


function showQuizResults() {

    questionNumber.textContent = "Quiz Completed!";

    quizQuestion.textContent =
        `You scored ${quizScore} out of ${quizQuestions.length}!`;

    quizOptions.innerHTML = "";

    quizFeedback.textContent =
        quizScore === quizQuestions.length
            ? "Perfect score! Excellent work!"
            : "Keep practicing! You can improve your score.";

    quizFeedback.className = "quiz-feedback correct";

    quizNext.textContent = "Try Again";

    quizNext.disabled = false;

}


/* QUIZ RESULTS */

function showQuizResults() {

    questionNumber.textContent = "Quiz Completed!";

    quizQuestion.textContent =
        `You scored ${quizScore} out of ${quizQuestions.length}!`;

    quizOptions.innerHTML = "";

    quizFeedback.textContent =
        quizScore === quizQuestions.length
            ? "Perfect score! Excellent work!"
            : "Keep practicing! You can improve your score.";

    quizFeedback.className = "quiz-feedback correct";

    quizNext.textContent = "Try Again";

    quizNext.disabled = false;

    quizNext.onclick = () => {

        quizIndex = 0;

        quizScore = 0;

        quizNext.onclick = null;

        displayQuestion();

    };

}


/* INITIALIZE PAGE */

displayCard();

displayQuestion();
