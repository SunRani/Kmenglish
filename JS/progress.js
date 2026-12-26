
// ======================================
// KMENGLISH - SHARED PROGRESS SYSTEM
// ======================================

// This is the name used to identify our saved data.
const STORAGE_KEY = "kmenglishProgress";

const a1Lessons = [
    {
        id: "greetings",
        title: "Greetings",
        description: "Learn common English greetings.",
        link: "Vocabulary/A1/greetings.html"
    },
    {
        id: "family",
        title: "Family",
        description: "Learn vocabulary about family members.",
        link: "Vocabulary/A1/family.html"
    },
    {
        id: "numbers",
        title: "Numbers",
        description: "Learn how to count in English.",
        link: "Vocabulary/A1/numbers.html"
    },
    {
        id: "food",
        title: "Food",
        description: "Learn common food vocabulary.",
        link: "Vocabulary/A1/food.html"
    },
    {
        id: "school",
        title: "School",
        description: "Learn vocabulary related to school.",
        link: "Vocabulary/A1/school.html"
    }
];

function getNextLesson() {
    const progress = getProgress();

    return a1Lessons.find(lesson => {
        const lessonProgress = progress.vocabulary[lesson.id];

        return !lessonProgress || !lessonProgress.completed;
    });
}

function displayNextLesson() {
    const nextLesson = getNextLesson();
    const container = document.querySelector("#next-lesson");

    if (!container) return;

    const progress = getProgress();

    // Count completed lessons
    const completedLessons = a1Lessons.filter(lesson => {
        return progress.vocabulary[lesson.id]?.completed;
    }).length;

    const totalLessons = a1Lessons.length;

    // If all lessons are completed
    if (!nextLesson) {
        container.innerHTML = `
            <div class="next-lesson completed-all">
                <div class="next-lesson-content">
                    <span class="next-lesson-label">A1 BEGINNER</span>

                    <h2>Congratulations!</h2>

                    <p>
                        You've completed all ${totalLessons} A1 vocabulary lessons.
                        Great work!
                    </p>

                    <div class="next-lesson-progress">
                        <div class="next-lesson-progress-bar">
                            <div style="width: 100%"></div>
                        </div>

                        <span>${totalLessons} / ${totalLessons} completed</span>
                    </div>
                </div>
            </div>
        `;

        return;
    }

    // Display the next available lesson
    const percentage = (completedLessons / totalLessons) * 100;

    container.innerHTML = `
        <div class="next-lesson">
            <div class="next-lesson-content">

                <span class="next-lesson-label">
                    A1 BEGINNER • CONTINUE LEARNING
                </span>

                <h2>Up Next: ${nextLesson.title}</h2>

                <p>${nextLesson.description}</p>

                <div class="next-lesson-progress">
                    <div class="next-lesson-progress-bar">
                        <div style="width: ${percentage}%"></div>
                    </div>

                    <span>
                        ${completedLessons} / ${totalLessons} lessons completed
                    </span>
                </div>

                <a href="${nextLesson.link}" class="next-lesson-button">
                    Start Lesson <span>→</span>
                </a>

            </div>

            <div class="next-lesson-icon">
                <span>📚</span>
            </div>
        </div>
    `;
}


// 1. GET SAVED PROGRESS

function getProgress() {

    const savedProgress = localStorage.getItem(STORAGE_KEY);

    // Start with an empty object if nothing has been saved.
    let progress = {};

    // Try to load previously saved progress.
    if (savedProgress !== null) {

        try {
            progress = JSON.parse(savedProgress);

        } catch (error) {

            console.error("Error reading progress:", error);

            progress = {};
        }
    }

    // Make sure the required sections exist.
    if (!progress.vocabulary) {
        progress.vocabulary = {};
    }

    if (!progress.review) {
        progress.review = {};
    }

    return progress;
}



// 2. SAVE PROGRESS
function saveProgress(progress) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(progress)
    );
}


// 3. SAVE A QUIZ RESULT
function saveQuizResult(lessonName, score, totalQuestions, passingScore = 8) {
    const progress = getProgress();

    if (!progress.vocabulary) {
        progress.vocabulary = {};
    }

    const previousResult = progress.vocabulary[lessonName];

    const passed = score >= passingScore;

    progress.vocabulary[lessonName] = {
        completed: passed || (previousResult?.completed ?? false),

        score: score,

        highestScore: Math.max(
            score,
            previousResult?.highestScore ?? 0
        ),

        totalQuestions: totalQuestions,

        completedAt: passed
            ? (previousResult?.completedAt ?? new Date().toISOString())
            : (previousResult?.completedAt ?? null)
    };

    saveProgress(progress);
}


// 4. DISPLAY PROGRESS ON THE HOMEPAGE
function updateHomepageProgress() {
    const progress = getProgress();

    // Get the saved progress for all vocabulary lessons.
    const vocabularyProgress = progress.vocabulary || {};

    // Count how many A1 lessons have been completed.
    const completedLessons = a1Lessons.filter(lesson => {
        return vocabularyProgress[lesson.id]?.completed;
    }).length;

    // Get the total number of lessons in the A1 learning path.
    const totalLessons = a1Lessons.length;

    // Calculate overall completion percentage.
    const percentage = totalLessons > 0
        ? (completedLessons / totalLessons) * 100
        : 0;

    // Find the homepage elements.
    const progressText = document.querySelector("#progress-text");
    const progressFill = document.querySelector("#progress-fill");

    // Update the progress text.
    if (progressText) {
        progressText.textContent =
            `${completedLessons} out of ${totalLessons} A1 lessons completed`;
    }

    // Update the progress bar.
    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }

    // Keep the individual Greetings status and score working,
    // if those elements still exist on your homepage.
    const greetings = vocabularyProgress.greetings;

    const greetingsStatus = document.querySelector("#greetings-status");
    const greetingsScore = document.querySelector("#greetings-score");

    if (greetings && greetingsStatus) {
        greetingsStatus.textContent = greetings.completed
            ? "Completed ✓"
            : "Not completed";
    }

    if (greetings && greetingsScore) {
        greetingsScore.textContent =
            `Quiz score: ${greetings.score}/${greetings.totalQuestions}`;
    }
}


// 5. UPDATE THE HOMEPAGE WHEN THE PAGE LOADS
document.addEventListener("DOMContentLoaded", () => {
    updateHomepageProgress();
    displayNextLesson();
});
