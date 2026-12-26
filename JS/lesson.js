
/* =================================
   KMENGLISH SHARED LESSON SYSTEM
================================= */

// Get the lesson data supplied by the individual lesson file.
const lessonData = window.KmLessonData;

if (!lessonData || !Array.isArray(lessonData.vocabulary)) {
    throw new Error("Lesson vocabulary data is missing.");
}

const vocabulary = lessonData.vocabulary;
const lessonId = lessonData.id;
const quizQuestions = vocabulary.slice(
    0,
    lessonData.quizCount || 10
);

const passingScore = lessonData.passingScore || 8;


/* =================================
   FLASHCARD ELEMENTS
================================= */

const englishWord = document.querySelector("#english-word");
const translation = document.querySelector("#translation");
const pronunciation = document.querySelector("#pronunciation");
const category = document.querySelector("#card-category");
const cardHint = document.querySelector("#card-hint");

const flipButton = document.querySelector("#flip-button");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const audioButton = document.querySelector("#audio-button");

const progressText = document.querySelector("#lesson-progress-text");
const progressFill = document.querySelector("#lesson-progress-fill");


/* =================================
   FLASHCARD STATE
================================= */

let currentIndex = 0;
let isFlipped = false;


/* =================================
   DISPLAY FLASHCARD
================================= */

function displayCard() {

    const card = vocabulary[currentIndex];

    englishWord.textContent = card.english;
    translation.textContent = card.khmer;
    pronunciation.textContent = card.pronunciation;
    category.textContent = card.category;

    translation.classList.remove("visible");

    isFlipped = false;

    flipButton.textContent = "Show Translation";

    cardHint.textContent =
        "Click the button to reveal the translation.";

    progressText.textContent =
        `${currentIndex + 1} / ${vocabulary.length}`;

    const progress =
        ((currentIndex + 1) / vocabulary.length) * 100;

    progressFill.style.width = `${progress}%`;

    previousButton.disabled = currentIndex === 0;

    nextButton.disabled =
        currentIndex === vocabulary.length - 1;
}


/* =================================
   FLIP FLASHCARD
================================= */

flipButton.addEventListener("click", () => {

    KmReview.registerWord(
        vocabulary[currentIndex],
        lessonId
    );
    

    isFlipped = !isFlipped;

    if (isFlipped) {

        translation.classList.add("visible");

        flipButton.textContent = "Hide Translation";

        cardHint.textContent =
            "Try saying the word in English!";

    } else {

        translation.classList.remove("visible");

        flipButton.textContent = "Show Translation";

        cardHint.textContent =
            "Click the button to reveal the translation.";

    }

});


/* =================================
   FLASHCARD NAVIGATION
================================= */

nextButton.addEventListener("click", () => {

    if (currentIndex < vocabulary.length - 1) {

        currentIndex++;

        displayCard();

    }

});


previousButton.addEventListener("click", () => {

    if (currentIndex > 0) {

        currentIndex--;

        displayCard();

    }

});


/* =================================
   TEXT TO SPEECH
================================= */

audioButton.addEventListener("click", () => {

    if (!("speechSynthesis" in window)) {

        cardHint.textContent =
            "Audio is not supported in this browser.";

        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        vocabulary[currentIndex].english
    );

    speech.lang = "en-US";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);

});


/* =================================
   QUIZ ELEMENTS AND STATE
================================= */

const quizQuestion = document.querySelector("#quiz-question");
const quizOptions = document.querySelector("#quiz-options");
const quizFeedback = document.querySelector("#quiz-feedback");
const quizNext = document.querySelector("#quiz-next");
const questionNumber = document.querySelector("#question-number");

let quizIndex = 0;
let quizScore = 0;
let answered = false;


/* =================================
   SHUFFLE ARRAY
================================= */

function shuffleArray(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

    }

    return shuffled;
}


/* =================================
   DISPLAY QUIZ QUESTION
================================= */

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

    // Find three incorrect answers.
    const wrongAnswers = shuffleArray(
        vocabulary.filter(card => card !== question)
    ).slice(0, 3);

    // Combine correct and incorrect answers.
    const answers = shuffleArray([
        question,
        ...wrongAnswers
    ]);

    // Create an answer button for each option.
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


/* =================================
   CHECK ANSWER
================================= */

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


/* =================================
   QUIZ NAVIGATION
================================= */

quizNext.addEventListener("click", () => {

    if (quizIndex >= quizQuestions.length) {

        // Start a fresh attempt.
        quizIndex = 0;
        quizScore = 0;

    } else {

        quizIndex++;

    }

    displayQuestion();

});


/* =================================
   DISPLAY QUIZ RESULTS
================================= */

function showQuizResults() {

    // Save the result using the lesson's unique ID.
    saveQuizResult(
        lessonId,
        quizScore,
        quizQuestions.length,
        passingScore
    );

    questionNumber.textContent = "Quiz Completed!";

    quizQuestion.textContent =
        `You scored ${quizScore} out of ${quizQuestions.length}!`;

    quizOptions.innerHTML = "";

    quizFeedback.textContent =
        quizScore === quizQuestions.length
            ? "Perfect score! Excellent work!"
            : quizScore >= passingScore
                ? "Great job! You passed this lesson!"
                : "Keep practicing! You can improve your score.";

    quizFeedback.className = "quiz-feedback correct";

    quizNext.textContent = "Try Again";
    quizNext.disabled = false;

}


/* =================================
   INITIALIZE LESSON
================================= */

displayCard();
displayQuestion();
