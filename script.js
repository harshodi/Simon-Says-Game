let gameSeq = [];
let userSeq = [];

let btn = ["red", "green", "blue", "yellow"];

let started = false;
let level = 0;

let h3 = document.querySelector("h3");
let body = document.querySelector("body");

document.addEventListener("keypress", function () {
  if (started == false) {
    started = true;
    levelUp();
  }
});

function levelUp() {
  userSeq = [];

  level++;
  h3.innerText = `level ${level}`;

  let randomIdx = Math.floor(Math.random() * btn.length);
  let randomColor = btn[randomIdx];
  let randomBtn = document.querySelector(`.${randomColor}`);

  gameFlash(randomBtn);

  gameSeq.push(randomColor);
}

function gameFlash(btn) {
  btn.classList.add("gameFlash");
  setTimeout(function () {
    btn.classList.remove("gameFlash");
  }, 300);
}

function userFlash(btn) {
  btn.classList.add("userFlash");
  setTimeout(function () {
    btn.classList.remove("userFlash");
  }, 300);
}

function btnPress() {
  let btn = this;
  userFlash(btn);

  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    resetTo();
  }
}

function resetTo() {
  gameSeq = [];
  userSeq = [];
  level = 0;
  started = false;
  body.classList.add("red");
  setTimeout(function () {
    body.classList.remove("red");
  }, 300);
  h3.innerText = "Game Over, Press any any key to start the game."
}

let allBtns = document.querySelectorAll(".btn");
for(btns of allBtns){
  btns.addEventListener("click",btnPress);
}