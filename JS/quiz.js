
/* =====================================
   KMENGLISH - SHARED QUIZ ENGINE
===================================== */

window.KmQuiz = (() => {

    let lessonData;
    let vocabulary;
    let quizConfig;

    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let answered = false;
    let currentQuestion = null;
    let currentMode = null;

    // HTML elements.
    const questionNumber =
        document.querySelector("#question-number");

    const quizQuestion =
        document.querySelector("#quiz-question");

    const quizOptions =
        document.querySelector("#quiz-options");

    const quizFeedback =
        document.querySelector("#quiz-feedback");

    const quizNext =
        document.querySelector("#quiz-next");


    /* =====================================
       HELPER FUNCTIONS
    ===================================== */

    function shuffle(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];

        }

        return shuffled;
    }


    function selectActivity() {

        const activities = quizConfig.activities;

        // Select an activity based on its weight.
        const totalWeight = activities.reduce(
            (total, activity) => total + activity.weight,
            0
        );

        let random = Math.random() * totalWeight;

        for (const activity of activities) {

            random -= activity.weight;

            if (random < 0) {
                return activity;
            }

        }

        return activities[activities.length - 1];
    }


    /* =====================================
       DISPLAY QUESTION
    ===================================== */

    function displayQuestion() {

        if (currentIndex >= questions.length) {

            showResults();
            return;

        }

        answered = false;

        const questionData = questions[currentIndex];

        // Select the activity for this question.
        const activity = selectActivity();

        currentMode = window.KmQuizModes[activity.type];

        if (!currentMode) {
            throw new Error(
                `Quiz activity not found: ${activity.type}`
            );
        }

        // Create the question.
        currentQuestion = currentMode.createQuestion({

            word: questionData,
            vocabulary,
            settings: activity.settings || {},
            shuffle

        });

        // Update the question heading.
        questionNumber.textContent =
            `Question ${currentIndex + 1} of ${questions.length}`;

        quizQuestion.textContent =
            currentQuestion.prompt;

        quizFeedback.textContent = "";
        quizFeedback.className = "quiz-feedback";

        quizNext.disabled = true;
        quizNext.textContent = "Next Question →";

        // Render the activity.
        currentMode.render({

            container: quizOptions,
            question: currentQuestion,
            onAnswer: checkAnswer

        });

    }


    /* =====================================
       CHECK ANSWER
    ===================================== */

    function checkAnswer(answer) {

        if (answered) return;

        answered = true;

        const correct = currentQuestion.isCorrect(answer);

        if (correct) {

            score++;

            quizFeedback.textContent =
                "Correct! Great job!";

            quizFeedback.classList.add("correct");

        } else {

            quizFeedback.textContent =
                `Not quite! The correct answer is: ${currentQuestion.correctAnswer}`;

            quizFeedback.classList.add("incorrect");

        }

        currentMode.setDisabled(quizOptions, true);

        currentMode.showResult(
            quizOptions,
            currentQuestion,
            answer
        );

        quizNext.disabled = false;

    }


    /* =====================================
       QUIZ NAVIGATION
    ===================================== */

    function nextQuestion() {

        if (currentIndex >= questions.length) {

            start(lessonData);
            return;

        }

        currentIndex++;

        displayQuestion();

    }


    /* =====================================
       DISPLAY RESULTS
    ===================================== */

    function showResults() {

        const totalQuestions = questions.length;
        const passingScore = quizConfig.passingScore;

        // Save the result using the existing progress system.
        saveQuizResult(
            lessonData.id,
            score,
            totalQuestions,
            passingScore
        );

        questionNumber.textContent = "Quiz Completed!";

        quizQuestion.textContent =
            `You scored ${score} out of ${totalQuestions}!`;

        quizOptions.innerHTML = "";

        quizFeedback.textContent =
            score === totalQuestions
                ? "Perfect score! Excellent work!"
                : score >= passingScore
                    ? "Great job! You passed this lesson!"
                    : "Keep practicing! You can improve your score.";

        quizFeedback.className =
            score >= passingScore
                ? "quiz-feedback correct"
                : "quiz-feedback incorrect";

        quizNext.textContent = "Try Again";
        quizNext.disabled = false;

    }


    /* =====================================
       START QUIZ
    ===================================== */

    function start(data) {

        lessonData = data;
        vocabulary = lessonData.vocabulary;

        // Support both the new configuration and old lesson data.
        quizConfig = lessonData.quiz || {

            questionCount: lessonData.quizCount || 10,

            passingScore: lessonData.passingScore ?? 8,

            activities: [
                {
                    type: "multiple-choice",
                    weight: 1,
                    settings: {
                        direction: "english-to-khmer"
                    }
                }
            ]

        };

        if (
            !Array.isArray(quizConfig.activities) ||
            quizConfig.activities.length === 0
        ) {
            throw new Error(
                "The lesson must have at least one quiz activity."
            );
        }

        // Check that every requested activity exists.
        quizConfig.activities.forEach(activity => {

            if (!window.KmQuizModes[activity.type]) {
                throw new Error(
                    `Unknown quiz activity: ${activity.type}`
                );
            }

        });

        // Prepare a randomized question list.
        const questionCount = Math.min(
            quizConfig.questionCount,
            vocabulary.length
        );

        questions = shuffle(vocabulary).slice(0, questionCount);

        currentIndex = 0;
        score = 0;
        answered = false;

        quizNext.disabled = true;

        displayQuestion();

    }


    // Attach the Next Question button.
    quizNext.addEventListener("click", nextQuestion);


    return {
        start
    };

})();
