document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const rightAnswers = [
        'onclick',
        'JSON.stringify()',
        'A programming API for HTML and XML documents'
    ];


    const questionsEls = document.querySelectorAll('.question');
    const result = document.getElementById('results');

    let currentQuestionIndex = 0;
    let rightAnswersCount = 0;


    let currentQuestion = questionsEls[currentQuestionIndex];
    let questionBtn = document.querySelectorAll('.quiz-answer');


    questionBtn.forEach((b) => {
        b.addEventListener('click', (e) => {
            const userAnswer = e.target.textContent.trim();
            console.log(userAnswer)
            if (rightAnswers.includes(userAnswer)) {
                rightAnswersCount++;
            }

            currentQuestion.classList.add('hidden');
            currentQuestionIndex++;
            currentQuestion = questionsEls[currentQuestionIndex];
            if (currentQuestionIndex < questionsEls.length) {
                currentQuestion.classList = 'question';
            } else {
                if (rightAnswersCount >= questionsEls.length) {
                    result.textContent = 'You are recognized as top JavaScript fan!';
                } else {
                    result.textContent = `You have ${rightAnswersCount} right answer${rightAnswersCount !== 1 ? 's' : ''}`;
                }
            }

        })

    })

}