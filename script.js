
let crow = document.getElementById("crow");
let poleTop = document.getElementById("poleTop");
let poleBottom = document.getElementById("poleBottom");
let scoreBox = document.getElementById("score");
let message = document.getElementById("message");


let startSound = new Audio("start.mp3");   
let crashSound = new Audio("crash.mp3");  
let music = new Audio("music.mp3");        
music.loop = true;
music.volume = 0.35;
let scoreSound = new Audio("score.mp3");   
let soundOn = true;                       
try {
  if (localStorage.getItem("crowSound") == "off") {
    soundOn = false;                      
  }
} catch (e) {}
let startDone = false;                     
let soundBtn = document.getElementById("soundBtn");
if (soundOn == false) {
  soundBtn.src = "sound-off.png";
}

let startFrom = 0;      
let startLength = 5;   
let crashFrom = 2;      
let crashLength = 5;  
let startTimer;
let crashTimer;

function playStart() {
  if (soundOn == false) {
    startDone = true;
    return;
  }
  startSound.currentTime = startFrom;
  startSound.play();
  startTimer = setTimeout(function () {
    startSound.pause();
    startDone = true;
    updateMusic();
  }, startLength * 1000);
}

function playCrash() {
  if (soundOn == false) {
    return;
  }
  crashSound.currentTime = crashFrom;
  crashSound.play();
  crashTimer = setTimeout(function () {
    crashSound.pause();
  }, crashLength * 1000);
}


let gravity = 0.5;      
let jump = -8;          
let poleSpeed = 5;      
let gap = 200;         


let birdX = 150;
let birdY = 250;
let birdSpeed = 0;
let poleX = window.innerWidth;
let gapTop = 200;
let groundY = window.innerHeight * 0.88;   
let score = 0;
let started = false;
let gameOver = false;
let canRestart = false;
let passed = false;

// put the poles in place
function placePoles() {
  poleTop.style.left = poleX + "px";
  poleBottom.style.left = poleX + "px";
  poleTop.style.top = (gapTop - 600) + "px";
  poleBottom.style.top = (gapTop + gap) + "px";
}
function newGap() {
  gapTop = Math.random() * (groundY - gap - 160) + 80;
}

newGap();
placePoles();
crow.style.top = birdY + "px";


function updateMusic() {
  if (started == true && gameOver == false && startDone == true && soundOn == true) {
    music.play();
  } else {
    music.pause();
  }
}

function toggleSound() {
  soundOn = !soundOn;
  try {
    localStorage.setItem("crowSound", soundOn ? "on" : "off");
  } catch (e) {}
  if (soundOn == true) {
    soundBtn.src = "sound.png";
  } else {
    soundBtn.src = "sound-off.png";
    startSound.pause();
    crashSound.pause();
    scoreSound.pause();
  }
  updateMusic();
}

soundBtn.addEventListener("click", function (e) {
  e.stopPropagation();      
  toggleSound();
});


function resetGame() {
  clearTimeout(startTimer);
  clearTimeout(crashTimer);
  startSound.pause();
  crashSound.pause();
  music.pause();
  music.currentTime = 0;

  birdY = 250;
  birdSpeed = 0;
  poleX = window.innerWidth;
  score = 0;
  scoreBox.innerHTML = 0;
  started = false;
  gameOver = false;
  canRestart = false;
  passed = false;
  startDone = false;

  crow.src = "crow.png";
  crow.style.top = birdY + "px";
  newGap();
  placePoles();
  message.innerHTML = "Flappy Crow<br>Click or press Space to start";
}


function flap() {
  if (gameOver == true) {
    if (canRestart == true) {
      resetGame();            
    }
    return;
  }
  if (started == false) {
    started = true;
    message.innerHTML = "";
    playStart();
  }
  birdSpeed = jump;
}

document.addEventListener("click", flap);
document.addEventListener("dblclick", function (e) { e.preventDefault(); });
document.addEventListener("mousedown", function (e) { e.preventDefault(); });
document.addEventListener("dragstart", function (e) { e.preventDefault(); });
document.addEventListener("keydown", function (e) {
  if (e.code == "Space") {
    flap();
  }
});


function endGame() {
  if (gameOver == true) {
    return;
  }
  gameOver = true;
  crow.src = "crow-dead.png";
  message.innerHTML = "Game Over<br>Click to play again";
  startSound.pause();
  clearTimeout(startTimer);
  playCrash();
  updateMusic();
  setTimeout(function () {
    canRestart = true;
  }, 700);
}
setInterval(function () {
  if (started == false) {
    return;
  }
  birdSpeed = birdSpeed + gravity;
  birdY = birdY + birdSpeed;
  if (birdY > groundY - 75) {
    birdY = groundY - 75;
    if (gameOver == false) {
      endGame();
    }
  }
  crow.style.top = birdY + "px";
  if (gameOver == true) {
    return;
  }
  if (birdY < 0) {
    endGame();
  }
  poleX = poleX - poleSpeed;
  placePoles();
//new pipe create
  if (poleX < -100) {
    poleX = window.innerWidth;
    newGap();
    passed = false;
  }
  if (passed == false && poleX + 100 < birdX) {
    score = score + 1;
    scoreBox.innerHTML = score;
    if (soundOn == true) {
      scoreSound.currentTime = 0;
      scoreSound.play();
    }
    passed = true;
  }
  if (birdX + 85 > poleX + 15 && birdX + 15 < poleX + 85) {
    if (birdY + 10 < gapTop || birdY + 65 > gapTop + gap) {
      endGame();
    }
  }
}, 20);
