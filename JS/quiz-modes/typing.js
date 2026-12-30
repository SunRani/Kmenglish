
window.KmQuizModes = window.KmQuizModes || {};

window.KmQuizModes["typing"] = {

    // Build a question from a vocabulary record
    createQuestion({ word, settings }) {

        const direction = settings.direction === "random"
    ? (Math.random() < 0.5
        ? "english-to-khmer"
        : "khmer-to-english")
    : settings.direction || "english-to-khmer";

        let prompt;
        let correctAnswer;
        let acceptedAnswers;

        if (direction === "english-to-khmer") {

            prompt = `What is the Khmer translation of "${word.english}"?`;

            correctAnswer = word.khmer;

            acceptedAnswers = [
                word.khmer,
                ...(word.acceptedKhmer || [])
            ];

        } else {

            prompt = `What is the English word for "${word.khmer}"?`;

            correctAnswer = word.english;

            acceptedAnswers = [
                word.english,
                ...(word.acceptedEnglish || [])
            ];

        }

        // Normalize answers before comparing them
        function normalizeAnswer(answer) {
            return String(answer)
                .normalize("NFC")
                .trim()
                .replace(/\s+/g, " ")
                .toLowerCase();
        }

        const normalizedAnswers = acceptedAnswers.map(normalizeAnswer);

        return {
            prompt,
            correctAnswer,

            isCorrect(answer) {
                return normalizedAnswers.includes(
                    normalizeAnswer(answer)
                );
            }
        };
    },


    // Display the typing input
    render({ container, question, onAnswer }) {

        container.innerHTML = "";

        const form = document.createElement("form");
        form.classList.add("typing-answer-form");

        const input = document.createElement("input");

        input.type = "text";
        input.classList.add("typing-answer-input");
        input.placeholder = "Type your answer...";
        input.autocomplete = "off";
        input.autocapitalize = "off";
        input.spellcheck = false;
        input.required = true;

        const submitButton = document.createElement("button");

        submitButton.type = "submit";
        submitButton.classList.add("quiz-option");
        submitButton.textContent = "Submit Answer";

        form.appendChild(input);
        form.appendChild(submitButton);

        form.addEventListener("submit", function(event) {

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


    // Disable the input after the student answers
    setDisabled(container, disabled) {

        const input = container.querySelector("input");
        const button = container.querySelector("button");

        if (input) input.disabled = disabled;
        if (button) button.disabled = disabled;
    },


    // Show whether the submitted answer was correct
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
