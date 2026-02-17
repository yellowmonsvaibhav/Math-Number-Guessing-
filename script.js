document.addEventListener('DOMContentLoaded', () => {
    function createIfMissing(id, tag = 'div') {
        let el = document.getElementById(id);
        if (!el) {
            el = document.createElement(tag);
            el.id = id;
            document.body.appendChild(el);
        }
        return el;
    }

    const questionEl = createIfMissing('question', 'div');
    const answerInput = createIfMissing('userAnswer', 'input');
    answerInput.type = 'number';
    const submitButton = createIfMissing('submitAnswer', 'button');
    submitButton.textContent = submitButton.textContent || 'Submit';
    const resultElement = createIfMissing('resultMessage', 'div');

    function setNewQuestion() {
        const randomNumber1 = Math.floor(Math.random() * 10) + 1;
        const randomNumber2 = Math.floor(Math.random() * 10) + 1;
        questionEl.textContent = `What is ${randomNumber1} + ${randomNumber2}?`;
        // store correct answer on element for simplicity
        questionEl.dataset.answer = String(randomNumber1 + randomNumber2);
        resultElement.textContent = '';
        answerInput.value = '';
    }

    submitButton.addEventListener('click', () => {
        const userAnswer = parseInt(answerInput.value, 10);
        const correctAnswer = parseInt(questionEl.dataset.answer, 10);
        if (Number.isNaN(userAnswer)) {
            resultElement.textContent = 'Please enter a number.';
            return;
        }
        if (userAnswer === correctAnswer) {
            resultElement.textContent = 'Correct!';
        } else {
            resultElement.textContent = `Incorrect. The correct answer is ${correctAnswer}.`;
        }
    });

    // initialize first question
    setNewQuestion();
});