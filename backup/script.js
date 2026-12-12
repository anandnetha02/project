
const openButton = document.getElementById("openButton");
const backButton = document.getElementById("backButton");

const welcomeSection = document.getElementById("welcomeSection");
const surpriseSection = document.getElementById("surpriseSection");

// Open birthday surprise
openButton.addEventListener("click", function () {
    welcomeSection.hidden = true;
    surpriseSection.hidden = false;
});

// Go back to welcome page
backButton.addEventListener("click", function () {
    surpriseSection.hidden = true;
    welcomeSection.hidden = false;
});
