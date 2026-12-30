
window.KmQuizModes = window.KmQuizModes || {};

window.KmQuizModes["number-typing"] = {

    createQuestion({ word, settings }) {

        let direction = settings.direction || "image-to-digit";

        if (direction === "random") {
            direction = Math.random() < 0.5
                ? "image-to-digit"
                : "word-to-digit";
        }

        let prompt;

        if (direction === "image-to-digit") {
            prompt = "How many objects are shown?";
        } else {
            prompt = `What number is "${word.english}"?`;
        }

        return {
            prompt,

            correctAnswer: String(word.number),

            image: word.image,

            direction,

            isCorrect(answer) {

                const cleanedAnswer = String(answer).trim();

                // Only accept numerical digits
                if (!/^\d+$/.test(cleanedAnswer)) {
                    return false;
                }

                return Number(cleanedAnswer) === word.number;
            }
        };
    },

    render({ container, question, onAnswer }) {

        container.innerHTML = "";

        if (question.direction === "image-to-digit") {

            const img = document.createElement("img");

            img.src = question.image;
            img.alt = "Count the objects in this picture";
            img.classList.add("number-typing-image");

            container.appendChild(img);
        }

        const form = document.createElement("form");
        form.classList.add("typing-answer-form");

        const input = document.createElement("input");

        input.type = "text";
        input.inputMode = "numeric";
        input.pattern = "[0-9]*";
        input.placeholder = "Enter the number...";
        input.classList.add("typing-answer-input");
        input.autocomplete = "off";
        input.required = true;

        const button = document.createElement("button");

        button.type = "submit";
        button.classList.add("quiz-option");
        button.textContent = "Submit Answer";

        form.appendChild(input);
        form.appendChild(button);

        form.addEventListener("submit", event => {

            event.preventDefault();

            const answer = input.value.trim();

            if (!answer) {
                input.focus();
                return;
            }

            onAnswer(answer);
        });

        container.appendChild(form);

        input.focus();
    },

    setDisabled(container, disabled) {

        const input = container.querySelector("input");
        const button = container.querySelector("button");

        if (input) input.disabled = disabled;
        if (button) button.disabled = disabled;
    },

    showResult(container, question, selectedAnswer) {

        const input = container.querySelector("input");

        if (!input) return;

        if (question.isCorrect(selectedAnswer)) {
            input.classList.add("correct");
        } else {
            input.classList.add("incorrect");
        }
    }
};
