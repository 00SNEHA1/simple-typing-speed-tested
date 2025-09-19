const paragraphs = [
      "Typing is an essential skill that helps in communication and productivity.",
      "Practice makes a person perfect and improves both accuracy and speed.",
      "Accuracy is as important as speed for an effective typing experience."
    ];

    const paragraphElement = document.getElementById("paragraph");
    const input = document.getElementById("input");
    const timerDisplay = document.getElementById("timer");
    const result = document.getElementById("result");

    let timeLimit = 60;
    let timeLeft = timeLimit;
    let timer;
    let startTime;
    let originalText = "";

    function startTest() {
      // Select random paragraph
      originalText = paragraphs[Math.floor(Math.random() * paragraphs.length)];
      paragraphElement.innerHTML = "";
      originalText.split("").forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        paragraphElement.appendChild(span);
      });

      input.value = "";
      input.disabled = false;
      input.focus();
      result.textContent = "";
      timeLeft = timeLimit;
      timerDisplay.textContent = `Time Left: ${timeLeft}s`;

      clearInterval(timer);
      startTime = new Date();

      timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `Time Left: ${timeLeft}s`;
        if (timeLeft <= 0) {
          clearInterval(timer);
          finishTest();
        }
      }, 1000);

      input.addEventListener("keydown", blockBackspace);
      input.addEventListener("input", checkInput);
    }

    // Disable backspace so user cannot correct mistakes
    function blockBackspace(e) {
      if (e.key === "Backspace") {
        e.preventDefault();
      }
    }

    function checkInput() {
      const textArray = paragraphElement.querySelectorAll("span");
      const typedText = input.value.split("");

      let correctChars = 0;

      textArray.forEach((charSpan, index) => {
        const typedChar = typedText[index];
        if (typedChar == null) {
          charSpan.classList.remove("correct", "incorrect");
        } else if (typedChar === charSpan.textContent) {
          charSpan.classList.add("correct");
          charSpan.classList.remove("incorrect");
          correctChars++;
        } else {
          charSpan.classList.add("incorrect");
          charSpan.classList.remove("correct");
        }
      });

      // Auto finish when paragraph completed
      if (typedText.length === originalText.length) {
        clearInterval(timer);
        finishTest();
      }
    }

    function finishTest() {
      input.disabled = true;
      const endTime = new Date();
      const timeTaken = (endTime - startTime) / 1000;

      const typedText = input.value;
      const correctChars = paragraphElement.querySelectorAll(".correct").length;
      const totalTyped = typedText.length;

      const wpm = Math.round((totalTyped / 5) / (timeTaken / 60));
      const accuracy = Math.round((correctChars / totalTyped) * 100);

      result.textContent = `Your typing speed: ${wpm} WPM | Accuracy: ${accuracy}%`;
    }