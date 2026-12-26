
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

    isFlipped = !isFlipped;

    if (isFlipped) {

        // Register the word when the student reveals its translation.
        KmReview.registerWord(
            vocabulary[currentIndex],
            lessonId
        );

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
   INITIALIZE LESSON
================================= */

// Start the shared quiz engine.
KmQuiz.start(lessonData);

// Display the first flashcard.
displayCard();