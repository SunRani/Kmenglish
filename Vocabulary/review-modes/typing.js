
window.KmReviewModes = window.KmReviewModes || {};

window.KmReviewModes.typing = {

    init({ form, input, onAnswer }) {

        this.form = form;
        this.input = input;
        this.onAnswer = onAnswer;

        // Handle the student's answer.
        this.form.addEventListener("submit", (event) => {

            event.preventDefault();

            const answer = this.input.value;

            if (!answer.trim()) {
                return;
            }

            this.onAnswer(answer);

        });

    },

    showQuestion() {

        // Prepare the input for a new question.
        this.input.value = "";
        this.input.disabled = false;

        this.input.focus();

    },

    prepareRetry() {

        // Clear the input after an incorrect answer.
        this.input.value = "";
        this.input.focus();

    },

    setDisabled(disabled) {

        this.input.disabled = disabled;

    }

};
