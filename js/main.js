// setting game name   extention [copilot]

let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = `${gameName}  &copy; 2026`;

// stting game options

let numbersOfTries = 6;
let numbersOfLetter = 6;
let currentTry = 1;
let numberOfHint = 2;

// manage words
let wordToGuess = "";
const words = [
  "Create",
  "Update",
  "Delete",
  "Master",
  "Branch",
  "Mainly",
  "Elzero",
  "School",
];
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
let messageArea = document.querySelector(".message");

//manage og hint
const inputContainer = document.querySelector(".inputs");
const getHintBtn = document.querySelector(".hint");
document.querySelector(".hint span").innerHTML = numberOfHint;

getHintBtn.addEventListener("click", getHint);

function generateInput() {
  const inputsContainer = document.querySelector(".inputs");
  // create main try div
  for (let i = 1; i < numbersOfTries; i++) {
    const tryDiv = document.createElement("div");
    tryDiv.classList.add(`try-${i}`);
    tryDiv.innerHTML = `<span> Try ${i} </span>`;

    if (i !== 1) tryDiv.classList.add("disabled-inputs");
    //create input
    for (let j = 1; j <= numbersOfLetter; j++) {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `guess-${i}-letter${j}`;
      input.setAttribute("maxlength", "1");
      tryDiv.appendChild(input);
    }

    inputsContainer.appendChild(tryDiv);
  }
  inputsContainer.children[0].children[1].focus();

  // disabled all inputs excepts first one

  const inputInDisabled = document.querySelectorAll(".disabled-inputs input");
  inputInDisabled.forEach((input) => (input.disabled = true));

  const inputs = document.querySelectorAll("input");
  inputs.forEach((input, index) => {
    input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
      const nextInput = inputs[index + 1];
      if (nextInput) nextInput.focus();
    });

    input.addEventListener("keydown", function (event) {
      //console.log(event);
      const cureentIndex = Array.from(inputs).indexOf(event.target); // or this
      //console.log(cureentIndex);

      if (event.key === "ArrowRight") {
        const nextInput = cureentIndex + 1;
        if (nextInput < inputs.length) inputs[nextInput].focus();
      }

      if (event.key === "ArrowLeft") {
        const prevInput = cureentIndex - 1;
        if (prevInput >= 0) inputs[prevInput].focus();
      }
    });
  });
}

const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handelGuesses);

console.log(wordToGuess);

function handelGuesses() {
  let successGuess = true;
  //console.log(wordToGuess);
  for (let i = 1; i <= numbersOfLetter; i++) {
    const inputField = document.querySelector(
      `#guess-${currentTry}-letter${i}`,
    );
    const letter = inputField.value.toLowerCase();
    const actualLetter = wordToGuess[i - 1];
    //console.log(actualLetter);

    // game logic
    if (letter === actualLetter) {
      inputField.classList.add("yes-in-place");
    } else if (wordToGuess.includes(letter) && letter !== "") {
      inputField.classList.add("not-in-place");
      successGuess = false;
    } else {
      inputField.classList.add("no");
      successGuess = false;
    }
  }

  //check if user win ro lose
  if (successGuess) {
    messageArea.innerHTML = `You Win The Word Is <span> ${wordToGuess}</span>`;
    if (numberOfHint === 2) {
      messageArea.innerHTML += `<p>Congrate you Didn't Use Hints</p>`;
    }
    let allTryies = document.querySelectorAll(".inputs > div");
    allTryies.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));
    guessButton.disabled = true;
      getHintBtn.disabled=true;

  } else {
    //manage lose
    document
      .querySelector(`.try-${currentTry}`)
      .classList.add("disabled-inputs");

    const currentTryInputs = document.querySelectorAll(
      `.try-${currentTry} input`,
    );
    currentTryInputs.forEach((input) => (input.disabled = true));
    currentTry++;

    const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
    nextTryInputs.forEach((input) => (input.disabled = false));
    let ele = document.querySelector(`.try-${currentTry}`);
    if (ele) {
      document
        .querySelector(`.try-${currentTry}`)
        .classList.remove("disabled-inputs");
      ele.children[1].focus();
    } else {
      guessButton.disabled = true;
      getHintBtn.disabled=true;

      messageArea.innerHTML = `You Lose The Word Is <span>${wordToGuess}</span>`;
    }
  }
}

function getHint() {
  if (numberOfHint > 0) {
    numberOfHint--;
    document.querySelector(".hint span").innerHTML = numberOfHint;
  }
  if (numberOfHint === 0) {
    getHintBtn.disabled = true;
  }
  const enabledInputs = document.querySelectorAll("input:not([disabled])");
  //console.log(enabledInputs);
  const emptyEnabledInputs = Array.from(enabledInputs).filter(
    (input) => input.value === "",
  );
  //console.log(emptyEnabledInputs);
  if (emptyEnabledInputs.length > 0) {
    const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
    //console.log(randomIndex);
    const randomInput = emptyEnabledInputs[randomIndex];
    //console.log(randomInput);
    const indexTwoFill = Array.from(emptyEnabledInputs).indexOf(randomInput);
    //console.log(indexTwoFill);
    if (indexTwoFill !== -1) {
      randomInput.value = wordToGuess[indexTwoFill].toUpperCase();
    }
  }
}

function handleBackSpace(event){
    if(event.key==="Backspace"){
        const inputs=document.querySelectorAll("input:not([disabled])");
        const cureentIndex=Array.from(inputs).indexOf(document.activeElement);
       // console.log(cureentIndex);
       if(cureentIndex>0){
        const currentInput=inputs[cureentIndex];
        const prevInput=inputs[cureentIndex -1];
        currentInput.value="";
        prevInput.value="";
        prevInput.focus();
       }
    }
}

document.addEventListener("keydown",handleBackSpace);

window.onload = function () {
  generateInput();
};
