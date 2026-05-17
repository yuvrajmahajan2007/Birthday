const openBtn = document.getElementById("openBtn");
const messageBox = document.getElementById("messageBox");
const song = document.getElementById("birthdaySong");
const introScreen = document.getElementById("introScreen");

/* Intro Screen Click */

introScreen.addEventListener("click", () => {

    song.play();

    introScreen.style.opacity = "0";

    setTimeout(() => {

        introScreen.style.display = "none";

    }, 1000);

});

/* Open Message */

openBtn.addEventListener("click", () => {

    messageBox.classList.remove("hidden");

    messageBox.scrollIntoView({
        behavior: "smooth"
    });

});