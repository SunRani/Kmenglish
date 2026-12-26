
/* =====================================
   KMENGLISH - MULTIPLE CHOICE ACTIVITY
===================================== */

window.KmQuizModes = window.KmQuizModes || {};

window.KmQuizModes["multiple-choice"] = {

    // Create a question using the supplied vocabulary.
    createQuestion({ word, vocabulary, settings, shuffle }) {

        const direction =
            settings.direction || "english-to-khmer";

        let correctAnswer;
        let prompt;

        // Determine which direction the question uses.
        if (direction === "english-to-khmer") {

            correctAnswer = word.khmer;

            prompt = `What does "${word.english}" mean?`;

        } else {

            correctAnswer = word.english;

            prompt = `What is the English word for "${word.khmer}"?`;

        }

        // Find incorrect answers.
        const wrongAnswers = shuffle(
            vocabulary
                .filter(item => item.id !== word.id)
                .map(item => direction === "english-to-khmer"
                    ? item.khmer
                    : item.english
                )
                .filter(answer => answer !== correctAnswer)
        );

        // Remove duplicate answers.
        const uniqueWrongAnswers = [
            ...new Set(wrongAnswers)
        ].slice(0, 3);

        // Combine and shuffle the options.
        const options = shuffle([
            correctAnswer,
            ...uniqueWrongAnswers
        ]);

        return {
            prompt,
            correctAnswer,
            options,

            isCorrect(answer) {
                return answer === correctAnswer;
            }
        };
    },


    // Display the answer buttons.
    render({ container, question, onAnswer }) {

        container.innerHTML = "";

        question.options.forEach(answer => {

            const button = document.createElement("button");

            button.type = "button";
            button.classList.add("quiz-option");
            button.textContent = answer;

            button.addEventListener("click", () => {
                onAnswer(answer);
            });

            container.appendChild(button);

        });

    },


    // Disable the options after an answer.
    setDisabled(container, disabled) {

        container.querySelectorAll("button").forEach(button => {
            button.disabled = disabled;
        });

    },


    // Show which answer was correct.
    showResult(container, question, selectedAnswer) {

        container.querySelectorAll("button").forEach(button => {

            if (button.textContent === question.correctAnswer) {
                button.classList.add("correct");
            }

            if (
                button.textContent === selectedAnswer &&
                selectedAnswer !== question.correctAnswer
            ) {
                button.classList.add("incorrect");
            }

        });

    }

};
