// --- Khmer ---
document.getElementById("khmer").addEventListener("input", () => {
    updateGrade("khmer", 125, "grade_khmer", mathGrade);
});

function mathGrade(score) {
    if (score >= 112) return 'A';
    if (score >= 100) return 'B';
    if (score >= 87) return 'C';
    if (score >= 75) return 'D';
    if (score >= 63) return 'E';
    return 'F';
}

// --- Math, History, Geography, Civic Morality ---
const scienceSubjects = ["math", "history", "geography", "civic_morality"];

scienceSubjects.forEach(sub => {
    const gradeBoxId = "grade_" + sub;
    document.getElementById(sub).addEventListener("input", () => {
        updateGrade(sub, 75, gradeBoxId, scienceGrade);
    });
});

function scienceGrade(score) {
    if (score >= 67) return 'A';
    if (score >= 60) return 'B';
    if (score >= 51) return 'C';
    if (score >= 45) return 'D';
    if (score >= 37) return 'E';
    return 'F';
}

// --- Earth Science ---
document.getElementById("earth_science").addEventListener("input", () => {
    updateGrade("earth_science", 50, "grade_earth_science", historyGrade);
});

function historyGrade(score) {
    if (score >= 45) return 'A';
    if (score >= 40) return 'B';
    if (score >= 35) return 'C';
    if (score >= 30) return 'D';
    if (score >= 25) return 'E';
    return 'F';
}

// --- English ---
document.getElementById("english").addEventListener("input", () => {
    updateGrade("english", 50, "grade_english", englishGrade);
});

function englishGrade(score) {
    const converted = score - 25;
    if (converted >= 20) return 'A';
    if (converted >= 15) return 'B';
    if (converted >= 10) return 'C';
    if (converted >= 5) return 'D';
    if (converted >= 0) return 'E';
    return 'F';
}

// --- Reusable grading function ---
function updateGrade(subjectId, maxValue, gradeBoxId, gradeFunction) {
    const score = Number(document.getElementById(subjectId).value);
    const gradeBox = document.getElementById(gradeBoxId);

    if (score > maxValue || score < 0 || isNaN(score)) {
        gradeBox.textContent = "";
        document.getElementById(subjectId).value = "";
        return;
    }
    gradeBox.textContent = gradeFunction(score);
}

// --- Submit & Total ---
function submitScore() {
    const fields = ["khmer", "math", "history", "geography", "civic_morality", "earth_science", "english"];

    for (let id of fields) {
        const value = document.getElementById(id).value.trim();
        if (value === "" || isNaN(value)) {
            alert("⚠️ You must input score for all 7 subjects!");
            return;
        }
    }

    let total = 0;

    total += Number(document.getElementById("khmer").value);

    scienceSubjects.forEach(sub => {
        total += Number(document.getElementById(sub).value);
    });

    total += Number(document.getElementById("earth_science").value);

    let eng = Number(document.getElementById("english").value);
    if (eng >= 25 && eng <= 50) eng -= 25;
    total += eng;

    document.getElementById("totalScore").textContent = "Total Score: " + total;
    document.getElementById("finalGrade").textContent = "Final Grade: " + finalGrade(total);
}

function finalGrade(score) {
    if (score >= 428) return 'A';
    if (score >= 380) return 'B';
    if (score >= 333) return 'C';
    if (score >= 285) return 'D';
    if (score >= 237) return 'E';
    return 'F';
}
