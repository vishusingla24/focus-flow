const studyTips = [
    "Use a 25-minute focus session followed by a 5-minute break (Pomodoro).",
    "Turn off notifications for 30 minutes and focus on one task.",
    "Write down 3 small goals before you start studying.",
    "Teach the topic to an imaginary friend after reading it.",
    "Study with pen and paper instead of only reading on screen."
];

const breakIdeas = [
    "Stand up and stretch your arms, neck, and back for 2 minutes.",
    "Drink a glass of water slowly and take deep breaths.",
    "Walk around your room or house for 3 minutes.",
    "Look away from the screen and focus on something far for 20 seconds.",
    "Do 10 slow shoulder rolls to relax your muscles."
];

function getRandomItem(list) {
    const index = Math.floor(Math.random() * list.length);
    return list[index];
}

function showNewSuggestion() {
    const tipEl = document.getElementById("study-tip");
    const breakEl = document.getElementById("break-idea");

    tipEl.textContent = getRandomItem(studyTips);
    breakEl.textContent = getRandomItem(breakIdeas);
}

document
    .getElementById("new-suggestion")
    .addEventListener("click", showNewSuggestion);

// Show one suggestion when page loads
showNewSuggestion();
