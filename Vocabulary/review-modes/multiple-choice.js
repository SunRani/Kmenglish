
window.KmReviewModes = window.KmReviewModes || {};

window.KmReviewModes.multipleChoice = {

    init({ container, onAnswer }) {

        this.container = container;
        this.onAnswer = onAnswer;

    },

    showQuestion({
        correctAnswer,
        allWords,
        direction,
        currentWordId
    }) {

        // Clear the previous question's choices.
        this.container.innerHTML = "";

        // Get possible incorrect answers from other words.
        const otherOptions = allWords
            .filter(word => word.id !== currentWordId)
            .map(word => {

                if (direction === "english-to-khmer") {
                    return word.acceptedKhmer?.[0] || word.khmer;
                }

                return word.acceptedEnglish?.[0] || word.english;

            })
            .filter(answer => answer && answer !== correctAnswer);

        // Remove duplicate choices.
        const uniqueOptions = [...new Set(otherOptions)];

        // Shuffle the incorrect answers.
        uniqueOptions.sort(() => Math.random() - 0.5);

        // Add three incorrect answers and the correct answer.
        const choices = [
            correctAnswer,
            ...uniqueOptions.slice(0, 3)
        ];

        // Shuffle all the choices.
        choices.sort(() => Math.random() - 0.5);

        // Create the answer buttons.
        choices.forEach(choice => {

            const button = document.createElement("button");

            button.textContent = choice;
            button.type = "button";

            button.addEventListener("click", () => {

                this.onAnswer(choice);

            });

            this.container.appendChild(button);

        });

    },

    setDisabled(disabled) {

        this.container.querySelectorAll("button").forEach(button => {

            button.disabled = disabled;

        });

    }

};
