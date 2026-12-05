const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.5
});

document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
});

const music = document.getElementById("portfolioMusic");
const musicButton = document.getElementById("musicToggle");

musicButton.addEventListener("click", async () => {

    if (music.paused) {
        try {
            await music.play();
            musicButton.innerHTML = "♫ MUTE MUSIC";
        } catch (error) {
            musicButton.innerHTML = "♫ TRY AGAIN";
        }
    } else {
        music.pause();
        musicButton.innerHTML = "♫ PLAY MUSIC";
    }

});
