// Cybersecurity Awareness – Quiz

(() => {

    // HTML Elements
    const quizForm = document.getElementById("quiz-form");
    const quizQuestions = Array.from(quizForm.querySelectorAll(".quiz-question"));
    const quizIntro = document.querySelector(".quiz-intro");
    const quizProgress = document.querySelector(".quiz-progress");
    const quizProgressText = document.getElementById("quiz-progress-text");
    const quizProgressFill = document.getElementById("quiz-progress-fill");
    const prevQuestion = document.getElementById("prev-question");
    const nextQuestion = document.getElementById("next-question");
    const submitQuiz = document.getElementById("submit-quiz");
    const quizResults = document.getElementById("quiz-results");
    const quizReview = document.getElementById("quiz-review");
    const reviewQuestions = document.getElementById("review-questions");
    const restartQuiz = document.getElementById("restart-quiz");
    const reviewQuiz = document.getElementById("review-quiz");
    const backToResults = document.getElementById("back-to-results");
    const scoreHeader = document.querySelector(".score-header");
    const categoryResults = document.querySelectorAll(".category-result");
    const categoryNames = {
        "social-engineering": "Social Engineering",
        "malware": "Malware",
        "password-security": "Password Security",
        "network-security": "Network Security"
    };
    let currentQuestion = 0;
    let completed = false;

    // Navigation and Progress
    function selectedAnswer(question) {
        return question.querySelector("input[type='radio']:checked");
    }
    function updateNavigation() {
        const last = currentQuestion === quizQuestions.length - 1;
        const answered = selectedAnswer(quizQuestions[currentQuestion]) !== null;
        prevQuestion.disabled = currentQuestion === 0;
        nextQuestion.disabled = !answered;
        submitQuiz.disabled = !answered;
        nextQuestion.hidden = last;
        submitQuiz.hidden = !last;
    }
    function showQuestion(index) {
        if (index < 0 || index >= quizQuestions.length) return;
        currentQuestion = index;
        quizQuestions.forEach((question, i) => {
            question.classList.toggle("active", i === index);
        });
        quizProgressText.textContent =
            `Ερώτηση ${index + 1} από ${quizQuestions.length}`;
        quizProgressFill.style.width =
            `${(index + 1) / quizQuestions.length * 100}%`;
        updateNavigation();
    }

    // Scoring and Feedback
    function isCorrect(question) {
        const answer = selectedAnswer(question);
        return answer !== null &&
            answer.value === question.dataset.correct;
    }
    function percentageOf(correct, total) {

        return total ? Math.round(correct / total * 100) : 0;

    }
    function getScoreColor(percentage) {
        if (percentage >= 75) return "var(--success)";
        if (percentage >= 50) return "var(--warning)";
        return "var(--danger)";
    }
    function getFeedback(percentage) {

        if (percentage === 100)
            return "Εξαιρετική επίδοση!";
        if (percentage >= 75)
            return "Πολύ καλή προσπάθεια!";
        if (percentage >= 50)
            return "Καλή προσπάθεια!";
        return "Χρειάζεσαι περισσότερη εξάσκηση.";
    }
    function calculateResults() {
        const total = quizQuestions.length;
        const correct = quizQuestions.filter(isCorrect).length;
        const percentage = percentageOf(correct, total);
        document.getElementById("results-percentage").textContent =
            `${percentage}%`;
        document.getElementById("results-feedback").textContent =
            getFeedback(percentage);
        document.getElementById("results-correct-answers").textContent =
            `Απάντησες σωστά σε ${correct} από τις ${total} ερωτήσεις.`;
        document.getElementById("total-questions").textContent = total;
        document.getElementById("right-answers").textContent = correct;
        document.getElementById("wrong-answers").textContent = total - correct;

        // Circular Progress Bar
        scoreHeader.style.setProperty("--score", `${percentage}%`);
        scoreHeader.style.setProperty(
            "--score-color",
            getScoreColor(percentage)
        );
        calculateCategoryResults();
    }

    // Statistics by Category
    function calculateCategoryResults() {
        categoryResults.forEach(category => {
            const questions = quizQuestions.filter(question =>
                question.dataset.category === category.dataset.category
            );
            const total = questions.length;
            const correct = questions.filter(isCorrect).length;
            const wrong = total - correct;
            const percentage = percentageOf(correct, total);

            // Category Statistics
            category.querySelector(".category-percentage").textContent =
                total ? `${percentage}%` : "—";
            category.querySelector(".category-correct").textContent =
                `${correct}/${total} σωστές`;
            category.querySelector(".category-wrong").textContent =
                `${wrong} ${wrong === 1 ? "λάθος" : "λάθη"}`;

            // Category Progress Bar
            const fill = category.querySelector(".category-fill");
            fill.style.width = `${percentage}%`;
            fill.style.backgroundColor = getScoreColor(percentage);
        });
    }

    // Create HTML Elements
    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    }

    // Answer Review
    function buildReview() {
        reviewQuestions.replaceChildren();
        quizQuestions.forEach((question, index) => {
            const selected = selectedAnswer(question);
            const correctValue = question.dataset.correct;
            const correct = isCorrect(question);

            // Review Card
            const card = createElement("article", "review-card");
            const header = createElement("div", "review-header");
            header.append(
                createElement(
                    "span",
                    "review-category",
                    categoryNames[question.dataset.category] ||
                    question.dataset.category
                ),
                createElement(
                    "span",
                    correct ? "review-status correct" : "review-status wrong",
                    correct ? "✓ Σωστή απάντηση" : "✕ Λανθασμένη απάντηση"
                )
            );

            // Question Title
            card.append(
                header,
                createElement(
                    "h3",
                    "review-title",
                    `${index + 1}. ${question.querySelector("h2").textContent.trim()}`
                )
            );

            // Answer Options
            const options = createElement("div", "review-options");
            question.querySelectorAll(".quiz-option").forEach(option => {
                const input = option.querySelector("input[type='radio']");
                const answerText =
                    option.querySelector("span").textContent.trim();
                const chosen = input === selected;
                const right = input.value === correctValue;
                const row = createElement("div", "review-option");
                row.append(
                    createElement("p", "", answerText)
                );

                // Correct Answer
                if (right) {
                    row.classList.add("correct");
                    row.append(
                        createElement(
                            "p",
                            "review-note",
                            chosen
                                ? "✓ Σωστή απάντηση · Η επιλογή σου"
                                : "✓ Σωστή απάντηση"
                        )
                    );
                }

                // Incorrect Selected Answer
                else if (chosen) {
                    row.classList.add("wrong");
                    row.append(
                        createElement(
                            "p",
                            "review-note",
                            "✕ Η επιλογή σου"
                        )
                    );
                }
                options.append(row);
            });
            card.append(options);

            // Answer Explanation
            if (question.dataset.explanation?.trim()) {
                const explanation =
                    createElement("div", "review-explanation");
                explanation.append(
                    createElement(
                        "h4",
                        "",
                        "Επεξήγηση"
                    ),
                    createElement(
                        "p",
                        "",
                        question.dataset.explanation
                    )
                );
                card.append(explanation);
            }
            reviewQuestions.append(card);
        });
    }

    // Screen Navigation
    function showScreen(screen) {
        const takingQuiz = screen === "quiz";
        quizIntro.hidden = !takingQuiz;
        quizProgress.hidden = !takingQuiz;
        quizForm.hidden = !takingQuiz;
        quizResults.hidden = screen !== "results";
        quizReview.hidden = screen !== "review";
        const target = takingQuiz
            ? quizIntro
            : screen === "results"
                ? quizResults
                : quizReview;
        if (!takingQuiz) {
            const heading = target.querySelector("h2");
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });

        }
        target.scrollIntoView({
            block: "start",
            behavior: "instant"
        });
    }

    // Event Listeners

    // Previous Question
    prevQuestion.addEventListener("click", () => {
        showQuestion(currentQuestion - 1);
    });

    // Next Question
    nextQuestion.addEventListener("click", () => {
        if (selectedAnswer(quizQuestions[currentQuestion])) {
            showQuestion(currentQuestion + 1);
        }
    });

    // Answer Selection
    quizForm.addEventListener("change", updateNavigation);

    // Submit Quiz
    quizForm.addEventListener("submit", event => {
        event.preventDefault();
        if (completed ||
            currentQuestion !== quizQuestions.length - 1) {
            return;
        }
        const unanswered = quizQuestions.findIndex(
            question => !selectedAnswer(question)
        );
        if (unanswered !== -1) {
            showQuestion(unanswered);
            return;
        }
        calculateResults();
        completed = true;
        showScreen("results");
    });

    // Review Answers
    reviewQuiz.addEventListener("click", () => {
        if (!completed) return;
        buildReview();
        showScreen("review");
    });

    // Return to Results
    backToResults.addEventListener("click", () => {
        showScreen("results");
    });

    // Restart Quiz
    restartQuiz.addEventListener("click", () => {
        quizForm.reset();
        completed = false;
        reviewQuestions.replaceChildren();
        showQuestion(0);
        showScreen("quiz");
    });

    // Initialize Quiz
    showQuestion(0);
    quizResults.hidden = true;
    quizReview.hidden = true;
})();