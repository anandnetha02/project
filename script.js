// ==========================================
// WEBSITE PASSWORD PROTECTION ❤️
// ==========================================

const correctPassword = "1921";

function checkWebsitePassword() {

    const passwordInput =
        document.getElementById("websitePassword");

    const passwordMessage =
        document.getElementById("passwordMessage");

    const enteredPassword = passwordInput.value;

    if (enteredPassword === correctPassword) {

        document.getElementById("passwordSection").hidden = true;

        showPage("welcomeSection");

    } else {

        passwordMessage.textContent =
            "Oops! That's not our secret password. Try again ❤️";

        passwordInput.value = "";
    }
}
// ==========================================
// WEBSITE PAGE NAVIGATION
// ==========================================

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.hidden = true;
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}


// ==========================================
// BACKGROUND MUSIC PLAYLIST 🎵
// ==========================================

const musicButton = document.getElementById("musicButton");
const backgroundMusic = document.getElementById("backgroundMusic");

const playlist = [
    "assets/music/our-song1.mp3",
    "assets/music/our-song2.mp3",
    "assets/music/our-song3.mp3"
];

let currentTrackIndex = 0;
let playlistInitialized = false;

function updateMusicButton() {
    if (!musicButton || !backgroundMusic) return;

    if (!backgroundMusic.paused) {
        musicButton.textContent = "⏸ Pause Music";
    } else if (playlistInitialized) {
        musicButton.textContent = "🎵 Resume Music";
    } else {
        musicButton.textContent = "🎵 Play Music";
    }
}

function playCurrentTrack() {
    if (!backgroundMusic) return;

    backgroundMusic.src = playlist[currentTrackIndex];

    backgroundMusic.play()
        .then(() => {
            updateMusicButton();
        })
        .catch(error => {
            console.log("Music playback could not start:", error);
            updateMusicButton();
        });
}

function startPlaylist() {
    if (!backgroundMusic) return;

    if (!playlistInitialized) {
        playlistInitialized = true;
        currentTrackIndex = 0;
        playCurrentTrack();
    } else if (backgroundMusic.paused) {
        backgroundMusic.play()
            .then(updateMusicButton)
            .catch(error => {
                console.log("Music playback could not resume:", error);
                updateMusicButton();
            });
    }
}

// Start music when she enters the website
function enterWebsite() {
    startPlaylist();
    showPage("birthdaySection");
}

// Automatically play the next song when the current song ends
if (backgroundMusic) {
    backgroundMusic.addEventListener("ended", function () {
        currentTrackIndex++;

        if (currentTrackIndex >= playlist.length) {
            currentTrackIndex = 0;
        }

        playCurrentTrack();
    });

    backgroundMusic.addEventListener("play", updateMusicButton);
    backgroundMusic.addEventListener("pause", updateMusicButton);
}

// Music button: pause and resume
if (musicButton && backgroundMusic) {
    musicButton.addEventListener("click", function () {
        if (!playlistInitialized) {
            startPlaylist();
            return;
        }

        if (backgroundMusic.paused) {
            backgroundMusic.play()
                .then(updateMusicButton)
                .catch(error => {
                    console.log("Music playback could not resume:", error);
                    updateMusicButton();
                });
        } else {
            backgroundMusic.pause();
        }
    });
}


// ==========================================
// CATCH MY LOVE GAME 💗
// ==========================================

const gameArea = document.getElementById("gameArea");
const heartTarget = document.getElementById("heartTarget");
const scoreDisplay = document.getElementById("score");
const gameMessage = document.getElementById("gameMessage");
const startGameButton = document.getElementById("startGameButton");
const continueGameButton = document.getElementById("continueGameButton");

let score = 0;
let gameActive = false;

function moveHeart() {
    if (!gameArea || !heartTarget) return;

    const maxX = gameArea.clientWidth - heartTarget.offsetWidth;
    const maxY = gameArea.clientHeight - heartTarget.offsetHeight;

    const randomX = Math.random() * Math.max(0, maxX);
    const randomY = Math.random() * Math.max(0, maxY);

    heartTarget.style.left = randomX + "px";
    heartTarget.style.top = randomY + "px";
}

if (startGameButton) {
    startGameButton.addEventListener("click", function () {
        if (!gameArea || !heartTarget) return;

        score = 0;
        gameActive = true;

        if (scoreDisplay) {
            scoreDisplay.textContent = score;
        }

        if (gameMessage) {
            gameMessage.textContent = "Catch 10 hearts! You can do it! 🥰";
        }

        heartTarget.hidden = false;

        if (continueGameButton) {
            continueGameButton.hidden = true;
        }

        startGameButton.hidden = false;
        startGameButton.textContent = "Restart Game 🔄";

        moveHeart();
    });
}

if (heartTarget) {
    heartTarget.addEventListener("click", function () {
        if (!gameActive) return;

        score++;

        if (scoreDisplay) {
            scoreDisplay.textContent = score;
        }

        if (score >= 10) {
            gameActive = false;
            heartTarget.hidden = true;

            if (startGameButton) {
                startGameButton.hidden = true;
            }

            if (continueGameButton) {
                continueGameButton.hidden = false;
            }

            if (gameMessage) {
                gameMessage.textContent =
                    "You caught all 10 hearts! You won my heart! ❤️";
            }

            return;
        }

        if (gameMessage) {
            gameMessage.textContent = "Yay! You caught my heart! 💕";
        }

        moveHeart();
    });
}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const topButton = document.getElementById("topButton");

if (topButton) {
    window.addEventListener("scroll", function () {
        topButton.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    topButton.style.display = "none";
}


// ==========================================
// MEMORY SLIDESHOW ❤️
// ==========================================

const memorySlideshow = document.getElementById("memorySlideshow");
const memoryMedia = document.getElementById("memoryMedia");
const slideshowTitle = document.getElementById("slideshowTitle");
const memoryCounter = document.getElementById("memoryCounter");

let currentMemories = [];
let currentMemoryIndex = 0;
let slideshowTimer = null;

const SLIDESHOW_INTERVAL = 5000;
const FINISH_DELAY = 2000;


// Hide close and arrow buttons
["closeSlideshow", "nextMemory", "prevMemory"].forEach(id => {
    const button = document.getElementById(id);

    if (button) {
        button.style.display = "none";
    }
});


// ==========================================
// MEMORY ALBUMS WITH ROMANTIC CAPTIONS
// ==========================================

const memoryAlbums = {
    1: {
        title: "Our Beautiful Beginning ❤️",
        files: [
            {
                type: "image",
                src: "assets/gallery/photo1/1.jpg",
                caption: "Every beautiful story has a beginning. Ours is my favourite ❤️"
            },
            {
                type: "image",
                src: "assets/gallery/photo1/2.jpg",
                caption: "Some memories stay in our hearts forever 🥰"
            },
            {
                type: "video",
                src: "assets/gallery/photo1/video1.mp4",
                caption: "I wish I could relive every second with you 💕"
            }
        ]
    },

    2: {
        title: "My Favourite Smile 🥰",
        files: [
            {
                type: "image",
                src: "assets/gallery/photo2/1.jpg",
                caption: "Your smile is still my favourite sight ❤️"
            },
            {
                type: "image",
                src: "assets/gallery/photo2/2.jpg",
                caption: "You make ordinary moments feel magical ✨"
            },
            {
                type: "image",
                src: "assets/gallery/photo2/3.jpg",
                caption: "One smile from you makes my day better 🌸"
            },
            {
                type: "video",
                src: "assets/gallery/photo2/video1.mp4",
                caption: "I could watch this beautiful moment forever 💗"
            }
        ]
    },

    3: {
        title: "Special Moments 🌸",
        files: [
            {
                type: "image",
                src: "assets/gallery/photo3/1.jpg",
                caption: "Every little moment with you means so much ❤️"
            },
            {
                type: "image",
                src: "assets/gallery/photo3/2.jpg",
                caption: "Happiness is having you in my life 🥰"
            },
            {
                type: "image",
                src: "assets/gallery/photo3/3.jpg",
                caption: "More memories, more laughter, more us ♾️"
            }
        ]
    },

    4: {
        title: "Forever Memories ♾️",
        files: [
            {
                type: "image",
                src: "assets/gallery/photo4/1.jpg",
                caption: "From our childhood to forever, my favourite person is you ❤️"
            },
            {
                type: "image",
                src: "assets/gallery/photo4/2.jpg",
                caption: "I don't need a perfect life. I just want you in mine 💕"
            },
            {
                type: "video",
                src: "assets/gallery/photo4/video1.mp4",
                caption: "This is not the end of our story. It's only the beginning ♾️"
            }
        ]
    }
};


// ==========================================
// STOP SLIDESHOW TIMER
// ==========================================

function stopSlideshowTimer() {
    if (slideshowTimer !== null) {
        clearTimeout(slideshowTimer);
        slideshowTimer = null;
    }
}


// ==========================================
// OPEN ALBUM
// ==========================================

function openMemoryAlbum(albumNumber) {
    const album = memoryAlbums[albumNumber];

    if (!album || !memorySlideshow || !memoryMedia || !slideshowTitle) {
        return;
    }

    stopSlideshowTimer();

    currentMemories = album.files;
    currentMemoryIndex = 0;

    slideshowTitle.textContent = album.title;
    memorySlideshow.hidden = false;

    showMemory();
}


// ==========================================
// NEXT MEMORY
// ==========================================

function advanceMemory() {
    stopSlideshowTimer();

    if (currentMemoryIndex < currentMemories.length - 1) {
        currentMemoryIndex++;
        showMemory();
    } else {
        finishAlbum();
    }
}


// ==========================================
// DISPLAY PHOTO OR VIDEO WITH CAPTION
// ==========================================

function showMemory() {
    const memory = currentMemories[currentMemoryIndex];

    if (!memory || !memoryMedia) return;

    stopSlideshowTimer();
    memoryMedia.innerHTML = "";

    const wrapper = document.createElement("div");

    wrapper.style.width = "100%";
    wrapper.style.height = "100%";
    wrapper.style.display = "flex";
    wrapper.style.flexDirection = "column";
    wrapper.style.alignItems = "center";
    wrapper.style.justifyContent = "center";
    wrapper.style.gap = "15px";

    let mediaElement;

    if (memory.type === "image") {
        mediaElement = document.createElement("img");

        mediaElement.src = memory.src;
        mediaElement.alt = "Our beautiful memory";

        mediaElement.style.maxWidth = "100%";
        mediaElement.style.maxHeight = "calc(100% - 65px)";
        mediaElement.style.objectFit = "contain";
        mediaElement.style.opacity = "0";
        mediaElement.style.transition = "opacity 0.8s ease";

        mediaElement.onload = function () {
            requestAnimationFrame(() => {
                mediaElement.style.opacity = "1";
            });
        };

        mediaElement.onerror = function () {
            mediaElement.alt = "Unable to load this memory";
        };
    }

    else if (memory.type === "video") {
        mediaElement = document.createElement("video");

        mediaElement.src = memory.src;
        mediaElement.controls = true;
        mediaElement.autoplay = true;
        mediaElement.playsInline = true;

        mediaElement.style.maxWidth = "100%";
        mediaElement.style.maxHeight = "calc(100% - 65px)";
        mediaElement.style.objectFit = "contain";

        mediaElement.addEventListener("ended", advanceMemory);
        mediaElement.addEventListener("error", advanceMemory);
    }

    const caption = document.createElement("p");

    caption.className = "memory-caption";
    caption.textContent = memory.caption;

    caption.style.color = "#ffd6e5";
    caption.style.fontFamily = "Georgia, serif";
    caption.style.fontSize = "clamp(14px, 2.5vw, 20px)";
    caption.style.textAlign = "center";
    caption.style.margin = "0";
    caption.style.padding = "5px 12px";
    caption.style.maxWidth = "800px";

    wrapper.appendChild(mediaElement);
    wrapper.appendChild(caption);

    memoryMedia.appendChild(wrapper);

    if (memory.type === "image") {
        slideshowTimer = setTimeout(advanceMemory, SLIDESHOW_INTERVAL);
    }

    else if (memory.type === "video") {
        mediaElement.play().catch(() => {
            // If autoplay is blocked, press Play manually.
        });
    }

    if (memoryCounter) {
        memoryCounter.textContent =
            `${currentMemoryIndex + 1} / ${currentMemories.length}`;
    }
}


// ==========================================
// FINAL ROMANTIC MESSAGE
// ==========================================

function finishAlbum() {
    stopSlideshowTimer();

    if (!memoryMedia) return;

    memoryMedia.innerHTML = "";

    const message = document.createElement("div");

    message.className = "memory-finish-message";

    message.innerHTML = `
        <div style="font-size:65px;">❤️</div>
        <h2>Our Memories Are Forever</h2>
        <p>Every moment with you is a treasure.</p>
        <p>And our beautiful story continues... ♾️</p>
    `;

    memoryMedia.appendChild(message);

    if (memoryCounter) {
        memoryCounter.textContent = "Forever together ❤️";
    }

    slideshowTimer = setTimeout(function () {
        closeMemoryAlbum();
    }, FINISH_DELAY);
}


// ==========================================
// AUTOMATICALLY RETURN TO GALLERY
// ==========================================

function closeMemoryAlbum() {
    stopSlideshowTimer();

    if (!memorySlideshow || !memoryMedia) return;

    const video = memoryMedia.querySelector("video");

    if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
    }

    memoryMedia.innerHTML = "";
    memorySlideshow.hidden = true;

    currentMemories = [];
    currentMemoryIndex = 0;

    showPage("gallerySection");
}


// ==========================================
// PERSONAL APOLOGY LETTER TYPING ANIMATION 💌
// ==========================================

const apologyLetter = `Do you remember August 2011?

That was when you entered my life. We were just children, enjoying our little world and playing together every evening. I never imagined that the little girl from those days would become such an important part of my life.

Then life took us in different directions. I moved to a new house, and slowly we lost touch.

In 8th grade, I lost my mother. I became quiet and lonely, and I stopped connecting with people the way I used to. Even when you tried to talk to me, I couldn't understand or respond to your care.

Later, during intermediate, you expressed your feelings for me. But I didn't give them the attention they deserved.

Even during BTech, when we came closer again, I kept you waiting and maintained a distance for so long.

I'm truly sorry for all those moments when I ignored you, when I didn't understand your feelings, and when I made you feel that you weren't important.

You deserved attention, care, and love. I wish I had understood that much earlier.

Thank you for not giving up on our story. Thank you for giving us another chance to create beautiful memories together.

I cannot change our past, but I want to make our future beautiful. I want to listen to you, understand you, make you smile, and be there for you.

You are not just a part of my present. You are someone I want beside me in all the chapters yet to come.

I may not have expressed everything perfectly, but every word here comes from my heart.

I am sorry. And I am so grateful to have you in my life. ❤️`;

let letterTypingTimer = null;

function openLoveLetter() {
    const envelope = document.getElementById("loveEnvelope");
    const paper = document.getElementById("letterPaper");
    const instruction = document.getElementById("envelopeInstruction");
    const envelopeArea = document.getElementById("envelopeArea");

    if (!envelope || !paper) return;
    if (envelope.classList.contains("opened")) return;

    envelope.classList.add("opened");

    if (instruction) {
        instruction.textContent =
            "A little message, written from my heart ❤️";
    }

    setTimeout(() => {
        if (envelopeArea) envelopeArea.hidden = true;

        paper.hidden = false;

        typeApologyLetter();
    }, 1000);
}

function typeApologyLetter() {
    const typedLetter = document.getElementById("typedLetter");
    const ending = document.getElementById("letterEnding");
    const nextButton = document.getElementById("letterNextButton");

    if (!typedLetter) return;

    if (letterTypingTimer !== null) {
        clearInterval(letterTypingTimer);
    }

    typedLetter.textContent = "";

    if (ending) ending.hidden = true;
    if (nextButton) nextButton.hidden = true;

    let index = 0;

    letterTypingTimer = setInterval(() => {
        typedLetter.textContent += apologyLetter.charAt(index);
        index++;

        if (index >= apologyLetter.length) {
            clearInterval(letterTypingTimer);
            letterTypingTimer = null;

            if (ending) ending.hidden = false;
            if (nextButton) nextButton.hidden = false;
        }
    }, 32);
}
