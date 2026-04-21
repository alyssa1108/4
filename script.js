function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // correct login details
  if (user === "JoashManicum" && pass === "07/10/02") {

    // cinematic fade-out of login screen
    const cover = document.getElementById("cover");
    cover.style.opacity = "0";

    setTimeout(() => {
      cover.style.display = "none";

      // show main page
      document.getElementById("page").style.display = "flex";

      // start effects
      startLetter();
      document.getElementById("gallery").style.display = "flex";

      // soft music start
      const song = document.getElementById("song");
      song.volume = 0.4;
      song.play();

    }, 800);

  } else {
    alert("Incorrect details. Try again.");
  }
}

/* ---------- TYPEWRITER LETTER ---------- */
function startLetter() {
  const text =
`My love,

This is your safe place.

Everything here was made quietly with you in mind.

You are my peace, my comfort, and my forever feeling.

No matter where life goes, this part of me will always belong to you.

Always yours.`;

  let i = 0;
  const speed = 35;

  function typeWriter() {
    if (i < text.length) {
      document.getElementById("letter").innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    }
  }

  typeWriter();
}

/* ---------- MUSIC TOGGLE ---------- */
function toggleMusic() {
  const song = document.getElementById("song");

  if (song.paused) {
    song.play();
  } else {
    song.pause();
  }
}