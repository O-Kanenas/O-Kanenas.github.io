// Επιλογή στοιχείων HTML
const threatCards = document.querySelectorAll(".threat-card");
const threatSections = document.querySelectorAll(".threat-section");
const prevButton = document.getElementById("prev-threat");
const nextButton = document.getElementById("next-threat");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
let currentThreat = 0;

// Εναλλαγή επιλεγμένης απειλής
function showThreat(index) {
    if (index < 0 || index >= threatCards.length) {
        return;
    }
    const target = threatCards[index].dataset.target;
    const selectedSection = document.getElementById(target);
    if (!selectedSection) {
        return;
    }
    threatCards.forEach(function(card) {
        card.classList.remove("active");
        card.setAttribute("aria-pressed", "false");
    });
    threatSections.forEach(function(section) {
        section.classList.remove("active");
    });
    threatCards[index].classList.add("active");
    threatCards[index].setAttribute("aria-pressed", "true");
    selectedSection.classList.add("active");
    currentThreat = index;

    // Ενημέρωση κουμπιών πλοήγησης
    prevButton.disabled = (currentThreat === 0);
    if (currentThreat === threatCards.length - 1) {
        nextButton.textContent = "Στο quiz →";
    } else {
        nextButton.textContent = "Επόμενη →";
    }

    // Ενημέρωση μπάρας προόδου
    progressText.textContent =
        "Ενότητα " + (currentThreat + 1) +
        " από " + threatCards.length;
    const percentage =
        ((currentThreat + 1) / threatCards.length) * 100;
    progressFill.style.width = percentage + "%";

    // Αυτόματη μετακίνηση στην επιλεγμένη ενότητα
    selectedSection.scrollIntoView({
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth",
        block: "start"
    });
}

// Επιλογή απειλής μέσω των καρτών
threatCards.forEach(function(card, index) {
    card.addEventListener("click", function() {
        showThreat(index);
    });
    card.setAttribute(
        "aria-pressed",
        index === currentThreat ? "true" : "false"
    );
});

// Κουμπί προηγούμενης ενότητας
prevButton.addEventListener("click", function() {
    showThreat(currentThreat - 1);
});

// Κουμπί επόμενης ενότητας
nextButton.addEventListener("click", function() {
    if (currentThreat === threatCards.length - 1) {
        window.location.href = "quiz.html";
    } else {
        showThreat(currentThreat + 1);
    }
});// Επιλογή στοιχείων HTML