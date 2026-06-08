const letters = "abcdefghijklmnopqrstuvwxyz";

let lettersArray = Array.from(letters);

let lettersContainer = document.querySelector(".letters");

// Generate Letters

lettersArray.forEach((letter) => {
  let span = document.createElement("span");
  let theLetter = document.createTextNode(letter);
  span.appendChild(theLetter);

  span.className = "letter-box";

  lettersContainer.appendChild(span);
});

// https://www.wordgamedb.com/api/v2/words/random

async function getData() {
  let response = await fetch("https://www.wordgamedb.com/api/v2/words/random");
  let jsData = await response.json();
  return jsData;
}

getData().then((result) => {
  let wordName = result.word;
  let wordCategory = result.category;

  document.querySelector(".game-info .category span").innerHTML = wordCategory;

  // Select Letters Guess Element
  let lettersGuessContainer = document.querySelector(".letters-guess");

  // Convert Chosen word to array
  let lettersAndSpace = Array.from(wordName);

  // Create Spans depend on word

  lettersAndSpace.forEach((letter) => {
    let emptySpan = document.createElement("span");
    // if letter is space
    if (letter === " ") {
      // Add class to the span

      emptySpan.className = "with-space";
    }

    lettersGuessContainer.appendChild(emptySpan);
  });

  // Select guess span
  let guessSpans = document.querySelectorAll(".letters-guess span");

  // set the wrong attempts

  let wrongAttempts = 0;

  // Select The Draw Element

  let theDraw = document.querySelector(".hangman-draw");
  let theCorrectLettersNumber = 0;

  // Handle Clicking on letters
  document.addEventListener("click", (e) => {
    let theStatus = false;

    if (e.target.className === "letter-box") {
      e.target.classList.add("clicked");

      // get clicked letter

      let theClickedLetter = e.target.innerHTML.toLowerCase();

      let theChoseWord = Array.from(wordName.toLowerCase());

      // get the chose word

      theChoseWord.forEach((wordLetter, wordIndex) => {
        if (wordLetter.toLowerCase() === theClickedLetter) {
          // Set the status to correct

          theStatus = true;

          // Loop on all guess spans
          guessSpans.forEach((span, spanIndex) => {
            if (wordIndex === spanIndex) {
              span.innerHTML = theClickedLetter;
              theCorrectLettersNumber++;

              span.classList.add("theLetterShowed");
            }
          });
        }
      });

      // Outside loop

      if (theCorrectLettersNumber === wordName.length) {
        Swal.fire({
          icon: "success",
          title: "Congratulations",
          text: `You Won, Wrong Attempts reached ${wrongAttempts}!, the word is ${wordName}, Your Level Is ${wrongAttempts === 0 ? "Master" : wrongAttempts <= 2 ? "Pro" : wrongAttempts <= 5 ? "Intermediate" : "Beginner"}`,
          footer:
            '<button class="startNewGameBtn" onclick="window.location.reload()">Start a New Game</button>',
          showConfirmButton: false,
          allowOutsideClick: false,
        });
        document.getElementById("success").play();
      }

      // if letter is wrong
      if (theStatus !== true) {
        // Increase Wrong attempts
        wrongAttempts++;

        // Add class wrong to the draw
        theDraw.classList.add(`wrong-${wrongAttempts}`);

        document.getElementById("wrongChoose").play();

        if (wrongAttempts === 8) {
          endGame();

          lettersContainer.classList.add("finished");
        }
      } else {
        document.getElementById("correctChoose").play();
      }
    }
  });

  function endGame() {
    // Create Pop up div

    Swal.fire({
      icon: "error",
      title: "Game Over...",
      text: `Wrong Attempts reached 8!, the word is ${wordName}`,
      footer:
        '<button class="startNewGameBtn" onclick="window.location.reload()">Start a New Game</button>',
      showConfirmButton: false,
      allowOutsideClick: false,
    });

    document.getElementById("fail").play();
  }
});
