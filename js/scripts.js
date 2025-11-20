// Timer countdown
let time = 20 * 60; // 1 minute in seconds
const timerElement = document.getElementById('time');

function updateTimer() {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    timerElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    if (time > 0) {
        time--;
    } else {
        alert("Time's up! Submitting your exam.");
        document.getElementById('examForm').submit();  // Auto-submit form after time runs out
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Start the timer once the DOM is ready
    setInterval(updateTimer, 1000);

    // Form Submission (Simulated)
    const examForm = document.getElementById('examForm');
    examForm.addEventListener('submit', function(event) {
        event.preventDefault();  // Prevent the default form submission

        let score = 0;
        const answers = {
            q1: 'C',
            q2: 'C',
            q3: 'B',
            q4: 'B', // Answer to question 4
            q5: 'A', // Answer to question 5
            q6: 'C', // Answer to question 6
            q7: 'A', // Answer to question 7
            q8: 'B', // Answer to question 8
            q9: 'D', // Answer to question 9
            q10: 'B', // Answer to question 10
            q11: 'D', // Answer to question 11
            q12: 'B', // Answer to question 12
            q13: 'A', // Answer to question 13
            q14: 'D', // Answer to question 14
            q15: 'C', // Answer to question 15
            q16: 'C', // Answer to question 16
            q17: 'B', // Answer to question 17
            q18: 'A', // Answer to question 18
            q19: 'B', // Answer to question 19
            q20: 'D', // Answer to question 20
            q21: 'D', // Answer to question 21
            q22: 'A', // Answer to question 22
            q23: 'C', // Answer to question 23
            q24: 'C', // Answer to question 24
            q25: 'A', // Answer to question 25
            q26: 'A', // Answer to question 26
            q27: 'B', // Answer to question 27
            q28: 'A', // Answer to question 28
            q29: 'B', // Answer to question 29
            q30: 'C', // Answer to question 30
        };

        // Check answers for each question
        if (document.querySelector('input[name="q1"]:checked')?.value === answers.q1) {
            score++;
        }
        if (document.querySelector('input[name="q2"]:checked')?.value === answers.q2) {
            score++;
        }
        if (document.querySelector('input[name="q3"]:checked')?.value === answers.q3) {
            score++;
        }
        // Check answers for each question
        for (let i = 4; i <= 30; i++) {
            let selectedOption = document.querySelector(`input[name="q${i}"]:checked`);
            if (selectedOption && selectedOption.value === answers[`q${i}`]) {
                score++;
            }
        }
            // Add more answers if necessary for other questions

        // Redirect to results page with the score
        window.location.href = `result.html?score= ${score}`;
    });
});
