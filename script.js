const noBtn = document.getElementById("no");
    const yesBtn = document.getElementById("yes");
    const message = document.getElementById("message");
    const loveGif = document.getElementById("loveGif");
    const qst = document.getElementById("question")
    function moveButton() {
      const area = document.querySelector(".options");
      const maxX = area.clientWidth - noBtn.offsetWidth;
      const maxY = area.clientHeight - noBtn.offsetHeight;

      const randomX = Math.floor(Math.random() * maxX);
      const randomY = Math.floor(Math.random() * maxY);

      noBtn.style.left = randomX + "px";
      noBtn.style.top = randomY + "px";
    }

    noBtn.addEventListener("mouseover", moveButton);
    noBtn.addEventListener("click", moveButton);
    noBtn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      moveButton();
    });

    yesBtn.addEventListener("click", () => {
        qst.style.display = "none";
        noBtn.style.display = "none";
        yesBtn.style.display = "none";
      message.textContent = "I knew you love me 🙈😻";

      // Change GIF
      loveGif.src = "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTVzOHE2dzB4MWc4aHZiaDBjNzh4anZvenM4MmMweDNoN3R1em92cyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/N2TSNvva60GcPC4nU0/giphy.gif";
        
      // Floating hearts burst
      for (let i = 0; i < 15; i++) {
        createHeart();
      }
    });

    function createHeart() {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.textContent = "❤️";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = Math.random() * 12 + 16 + "px";
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 3000);
    }