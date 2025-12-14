function showGreeting() {
    const nameInput = document.getElementById("userName");
    const moodSelect = document.getElementById("userMood");
    const output = document.getElementById("greetingBox");

    const name = nameInput.value.trim();
    const mood = moodSelect.value; 

    if (name === "" || mood === "") {
        output.classList.remove("show");
        output.innerHTML = "⚠ Please enter your name and select your mood!";
        setTimeout(() => output.classList.add("show"), 50);
        return;
    }

    const hour = new Date().getHours();
    let timeGreeting = "";
    if (hour < 12) timeGreeting = "Good Morning";
    else if (hour < 17) timeGreeting = "Good Afternoon";
    else timeGreeting = "Good Evening";

    let moodMessage = "";
    switch (mood) {
        case "happy":
            moodMessage = "Keep smiling! 😄";
            break;
        case "sad":
            moodMessage = "Everything will be okay ❤️";
            break;
        case "excited":
            moodMessage = "Your energy is amazing! ⚡";
            break;
        case "tired":
            moodMessage = "Make sure to get some rest 😴";
            break;
        default:
            moodMessage = "";
    }

    output.innerHTML = `${timeGreeting}, <span class="name">${escapeHtml(name)}</span>!<br>${moodMessage}`;

    output.classList.remove("show");
    setTimeout(() => output.classList.add("show"), 50);

    const moodClasses = ["mood-happy", "mood-sad", "mood-excited", "mood-tired"];
    moodClasses.forEach(c => document.body.classList.remove(c));

    const map = {
        happy: "mood-happy",
        sad: "mood-sad",
        excited: "mood-excited",
        tired: "mood-tired"
    };

    const addClass = map[mood];
    if (addClass) {
        document.body.classList.add(addClass);
    }
}

function escapeHtml(unsafe) {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}