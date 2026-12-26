
const KmReview = (() => {

    // Review intervals, measured in days.
    // Box 0 = 10 minutes.
    const reviewIntervals = [
        10 / 1440,
        1,
        3,
        7,
        14,
        30
    ];

    // Add a vocabulary word to the review system.
    function registerWord(word, lessonId) {

        if (!word.id) {
            console.error("Vocabulary word is missing an ID:", word);
            return;
        }

        const progress = getProgress();

        // Don't register the same word twice.
        if (progress.review[word.id]) {
            return;
        }

        progress.review[word.id] = {
            id: word.id,
            english: word.english,
            khmer: word.khmer,
            acceptedKhmer: word.acceptedKhmer || [],
            acceptedEnglish: word.acceptedEnglish || [],
            pronunciation: word.pronunciation,
            category: word.category,
            lessonId: lessonId,
            box: 0,
            reviews: 0,
            introducedAt: new Date().toISOString(),
            lastReviewed: null,
            nextReview: new Date().toISOString()
        };

        saveProgress(progress);
    }

    // Schedule the next review based on the number of attempts.
    function scheduleFromAttempts(wordId, attempts) {

        const progress = getProgress();
        const word = progress.review[wordId];

        if (!word) {
            console.error("Word has not been registered:", wordId);
            return;
        }

        let newBox = word.box;

        if (attempts === 1) {
            newBox = Math.min(5, word.box + 2);
        } else if (attempts === 2) {
            newBox = Math.min(5, word.box + 1);
        } else if (attempts === 3) {
            newBox = word.box;
        } else {
            newBox = 0;
        }

        const intervalDays = reviewIntervals[newBox];
        const now = new Date();

        const nextReview = new Date(
            now.getTime() + intervalDays * 24 * 60 * 60 * 1000
        );

        word.box = newBox;
        word.reviews = (word.reviews || 0) + 1;
        word.lastAttempts = attempts;
        word.lastReviewed = now.toISOString();
        word.nextReview = nextReview.toISOString();

        saveProgress(progress);
    }


// Return every word registered in the review system.
function getAllReviews() {

    const progress = getProgress();

    return Object.entries(progress.review).map(([id, word]) => ({
        id,
        ...word
    }));
}

    // Return words that are ready to be reviewed.
    function getDueReviews() {

        const progress = getProgress();
        const now = Date.now();

        return Object.entries(progress.review)
            .filter(([id, word]) => {
                return new Date(word.nextReview).getTime() <= now;
            })
            .map(([id, word]) => ({
                id,
                ...word
            }));
    }

    // Get the review progress for one word.
    function getWordProgress(wordId) {

        const progress = getProgress();

        return progress.review[wordId] || null;
    }

    return {
    registerWord,
    scheduleFromAttempts,
    getDueReviews,
    getAllReviews,
    getWordProgress
};

})();
