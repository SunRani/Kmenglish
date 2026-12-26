
/* =================================
   KMENGLISH REVIEW PAGE
================================= */

// Words that are due for review.
let dueWords = KmReview.getDueReviews();

// All registered vocabulary words.
// These are used to generate multiple-choice options.
let allWords = [
    ...new Map(
        Object.values(window.KmLessons)
            .flatMap(lesson => lesson.vocabulary)
            .map(word => [word.id, word])
    ).values()
];


// Current session information.
let currentReviewIndex = 0;
let currentMode = "";
let currentWord = null;
let currentDirection = "";
let attempts = 0;
let correctAnswer = "";


// Track results for the current session.
let sessionStats = {
    firstTry: 0,
    secondTry: 0,
    thirdTry: 0,
    revealed: 0,
    total: 0
};


/* =================================
   HTML ELEMENTS
================================= */

const modeSelection = document.querySelector("#mode-selection");
const reviewArea = document.querySelector("#review-area");
const reviewComplete = document.querySelector("#review-complete");
const noReviews = document.querySelector("#no-reviews");

const typingModeButton = document.querySelector("#typing-mode");
const multipleChoiceModeButton =
    document.querySelector("#multiple-choice-mode");

const reviewCategory = document.querySelector("#review-category");
const reviewDirection = document.querySelector("#review-direction");
const reviewWord = document.querySelector("#review-word");
const reviewPronunciation = document.querySelector("#review-pronunciation");

const typingArea = document.querySelector("#typing-area");
const answerForm = document.querySelector("#answer-form");
const answerInput = document.querySelector("#answer-input");

const multipleChoiceArea =
    document.querySelector("#multiple-choice-area");

const choiceOptions = document.querySelector("#choice-options");

const reviewFeedback = document.querySelector("#review-feedback");

const reviewAnswer = document.querySelector("#review-answer");
const reviewTranslation = document.querySelector("#review-translation");
const continueButton = document.querySelector("#continue-button");

const remainingCount = document.querySelector("#remaining-count");
const backToModesButton = document.querySelector("#back-to-modes");


/* =================================
   REVIEW MODE SETUP
================================= */

// Connect the activity files to the main review page.
const reviewModes = {
    typing: KmReviewModes.typing,
    multipleChoice: KmReviewModes.multipleChoice
};

// The activity currently being used.
let activeMode = null;


// Initialize typing mode.
reviewModes.typing.init({
    form: answerForm,
    input: answerInput,
    onAnswer: submitAnswer
});


// Initialize multiple-choice mode.
reviewModes.multipleChoice.init({
    container: choiceOptions,
    onAnswer: submitAnswer
});


/* =================================
   ANSWER HELPERS
================================= */

// Return possible correct answers for a word.
function getAcceptedAnswers(word, direction) {

    if (direction === "english-to-khmer") {

        return word.acceptedKhmer?.length
            ? word.acceptedKhmer
            : [word.khmer];

    }

    return word.acceptedEnglish?.length
        ? word.acceptedEnglish
        : [word.english];

}


// Normalize answers before comparing them.
function normalizeAnswer(answer, direction) {

    let normalized = answer.normalize("NFC").trim();

    // Treat multiple spaces as one space.
    normalized = normalized.replace(/\s+/g, " ");

    if (direction === "khmer-to-english") {

        // English answers are case-insensitive.
        normalized = normalized.toLowerCase();

        // Ignore common punctuation.
        normalized = normalized.replace(/[.,!?;:]/g, "");

    }

    return normalized;

}


// Check whether the student's answer is correct.
function checkAnswer(studentAnswer) {

    const acceptedAnswers =
        getAcceptedAnswers(currentWord, currentDirection);

    const normalizedStudentAnswer =
        normalizeAnswer(studentAnswer, currentDirection);

    return acceptedAnswers.some(answer => {

        return normalizeAnswer(answer, currentDirection) ===
            normalizedStudentAnswer;

    });

}


/* =================================
   START REVIEW MODE
================================= */

function startReview(mode) {

    currentMode = mode;

    // Select the appropriate activity.
    if (mode === "typing") {

        activeMode = reviewModes.typing;

        typingArea.hidden = false;
        multipleChoiceArea.hidden = true;

    } else if (mode === "multiple-choice") {

        activeMode = reviewModes.multipleChoice;

        typingArea.hidden = true;
        multipleChoiceArea.hidden = false;

    } else {

        return;

    }

    modeSelection.hidden = true;
    reviewArea.hidden = false;

    displayReviewWord();

}


// Typing mode button.
typingModeButton.addEventListener("click", () => {

    startReview("typing");

});


// Multiple-choice mode button.
multipleChoiceModeButton.addEventListener("click", () => {

    startReview("multiple-choice");

});


/* =================================
   DISPLAY CURRENT WORD
================================= */

function displayReviewWord() {

    // End the session when all due words are finished.
    if (currentReviewIndex >= dueWords.length) {

        finishReview();
        return;

    }

    currentWord = dueWords[currentReviewIndex];

    // Reset attempts for the new question.
    attempts = 0;

    // Randomly choose the translation direction.
    currentDirection = Math.random() < 0.5
        ? "english-to-khmer"
        : "khmer-to-english";


    // Set the question and correct answer.
    let prompt = "";

    if (currentDirection === "english-to-khmer") {

        prompt = currentWord.english;

        correctAnswer = currentWord.khmer;

        reviewDirection.textContent =
            "Translate English into Khmer";

        reviewPronunciation.textContent =
            currentWord.pronunciation || "";

    } else {

        prompt = currentWord.khmer;

        correctAnswer = currentWord.english;

        reviewDirection.textContent =
            "Translate Khmer into English";

        reviewPronunciation.textContent = "";

    }


    // Display the shared question information.
    reviewWord.textContent = prompt;

    reviewCategory.textContent =
        currentWord.category || currentWord.lessonId.toUpperCase();


    // Reset feedback and revealed answer.
    reviewFeedback.textContent = "";
    reviewAnswer.hidden = true;
    reviewTranslation.textContent = "";


    // Ask the selected activity to display its interface.
    activeMode.showQuestion({

        correctAnswer: correctAnswer,

        allWords: allWords,

        direction: currentDirection,

        currentWordId: currentWord.id

    });


    updateRemainingCount();

}


/* =================================
   UPDATE REMAINING COUNT
================================= */

function updateRemainingCount() {

    const remaining = dueWords.length - currentReviewIndex;

    remainingCount.textContent = remaining;

}


/* =================================
   HANDLE ANSWER SUBMISSION
================================= */

function submitAnswer(studentAnswer) {

    // Prevent answers after the correct answer is revealed.
    if (reviewAnswer.hidden === false) {
        return;
    }

    attempts++;

    const isCorrect = checkAnswer(studentAnswer);

    if (isCorrect) {

        reviewFeedback.textContent =
            `Correct! You answered in ${attempts} attempt(s).`;

        reviewFeedback.className = "correct-feedback";

        finishCurrentWord();

        return;

    }


    // Incorrect answer.
    reviewFeedback.textContent = "Not quite. Try again!";

    reviewFeedback.className = "incorrect-feedback";


    // Four total attempts means three incorrect attempts
    // have already been made.
    if (attempts >= 4) {

        revealCorrectAnswer();

        return;

    }


    // Let the selected activity prepare for another attempt.
    if (activeMode === reviewModes.typing) {

        activeMode.prepareRetry();

    }

}


/* =================================
   REVEAL CORRECT ANSWER
================================= */

function revealCorrectAnswer() {

    reviewAnswer.hidden = false;

    reviewTranslation.textContent = correctAnswer;

    reviewFeedback.textContent =
        "Let's move on. You'll see this word again soon.";

    reviewFeedback.className = "incorrect-feedback";


    // Disable the currently selected activity.
    activeMode.setDisabled(true);

}


/* =================================
   RECORD SESSION RESULT
================================= */

function recordSessionResult(attemptCount) {

    sessionStats.total++;

    if (attemptCount === 1) {

        sessionStats.firstTry++;

    } else if (attemptCount === 2) {

        sessionStats.secondTry++;

    } else if (attemptCount === 3) {

        sessionStats.thirdTry++;

    } else {

        sessionStats.revealed++;

    }

}


/* =================================
   FINISH CURRENT WORD
================================= */

function finishCurrentWord() {

    // Record the result for the session summary.
    recordSessionResult(attempts);

    // Save the result and calculate the next review date.
    KmReview.scheduleFromAttempts(
        currentWord.id,
        attempts
    );


    // Disable the current activity.
    activeMode.setDisabled(true);


    // Move to the next word after a short delay.
    setTimeout(() => {

        currentReviewIndex++;

        displayReviewWord();

    }, 1000);

}


/* =================================
   CONTINUE AFTER REVEAL
================================= */

continueButton.addEventListener("click", () => {

    // The answer was revealed after four attempts.
    recordSessionResult(attempts);

    KmReview.scheduleFromAttempts(
        currentWord.id,
        attempts
    );

    currentReviewIndex++;

    displayReviewWord();

});


/* =================================
   CHANGE PRACTICE MODE
================================= */

backToModesButton.addEventListener("click", () => {

    reviewArea.hidden = true;
    modeSelection.hidden = false;

});


/* =================================
   FINISH REVIEW SESSION
================================= */

function finishReview() {

    reviewArea.hidden = true;
    modeSelection.hidden = true;

    reviewComplete.hidden = false;

    remainingCount.textContent = "0";


    // Display the session statistics.
    document.querySelector("#summary-total").textContent =
        sessionStats.total;

    document.querySelector("#first-try-count").textContent =
        sessionStats.firstTry;

    document.querySelector("#second-try-count").textContent =
        sessionStats.secondTry;

    document.querySelector("#third-try-count").textContent =
        sessionStats.thirdTry;

    document.querySelector("#revealed-count").textContent =
        sessionStats.revealed;

}


/* =================================
   INITIAL PAGE SETUP
================================= */

if (dueWords.length === 0) {

    modeSelection.hidden = true;
    noReviews.hidden = false;

} else {

    remainingCount.textContent = dueWords.length;

}
