
window.KmQuizModes = window.KmQuizModes || {};

window.KmQuizModes["number-image-matching"] = {

    createQuestion({ word, vocabulary, shuffle }) {

        const wrongAnswers = shuffle(
            vocabulary.filter(item =>
                item.id !== word.id && item.image
            )
        ).slice(0, 3);

        const options = shuffle([
            word,
            ...wrongAnswers
        ]);

        return {
            prompt: `Which picture shows ${word.english.toLowerCase()}?`,

            correctAnswer: word.id,

            options,

            isCorrect(answer) {
                return answer === word.id;
            }
        };
    },

    render({ container, question, onAnswer }) {

        container.innerHTML = "";

        const grid = document.createElement("div");
        grid.classList.add("number-image-grid");

        question.options.forEach(option => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("number-image-option");
            button.dataset.answer = option.id;

            const img = document.createElement("img");
            img.src = option.image;
            img.alt = "Picture showing a quantity of objects";

            button.appendChild(img);

            button.addEventListener("click", () => {
                onAnswer(option.id);
            });

            grid.appendChild(button);
        });

        container.appendChild(grid);
    },

    setDisabled(container, disabled) {

        container.querySelectorAll("button").forEach(button => {
            button.disabled = disabled;
        });
    },

    showResult(container, question, selectedAnswer) {

        container.querySelectorAll("button").forEach(button => {

            const answer = button.dataset.answer;

            if (answer === question.correctAnswer) {
                button.classList.add("correct");
            }

            if (
                answer === selectedAnswer &&
                selectedAnswer !== question.correctAnswer
            ) {
                button.classList.add("incorrect");
            }
        });
    }
};
