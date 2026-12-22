
document.addEventListener("DOMContentLoaded", function () {

  const moon = document.getElementById("moonButton");
  const letter = document.getElementById("letter");
  const closeButton = document.getElementById("closeButton");
  const letterContent = document.getElementById("letterContent");
  const stars = document.getElementById("stars");
  const flowerArea = document.getElementById("flowerArea");
  const fallingPetals = document.getElementById("fallingPetals");

  const message = `I don't really know how to put this into words, but there's something about you that makes you different from everyone else.

Maybe it's your smile, maybe it's the little things you do, or maybe it's just the way you make an ordinary moment feel special.

I don't know what the future holds, and I'm not expecting anything from you. I just want you to know that somewhere in my little world, you hold a pretty special place.

And if these cherry blossoms could speak, they'd probably tell you how beautiful you make my world feel. 🌸`;

  // Create stars
  for (let i = 0; i < 110; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
  }

  // Create cherry blossom flowers
  const positions = [
    [42, 45], [20, 30], [65, 28],
    [8, 48], [80, 47], [30, 12],
    [55, 10], [72, 5], [15, 8],
    [45, 25], [90, 25], [0, 20],
    [35, 55], [60, 53], [25, 42],
    [78, 15], [10, 10], [50, 5]
  ];

  positions.forEach(function (position, index) {
    const flower = document.createElement("div");
    flower.className = "sakura";
    flower.style.left = position[0] + "%";
    flower.style.top = position[1] + "%";

    flower.style.setProperty("--delay", index * 0.18 + "s");
    flower.style.setProperty("--start-x", (Math.random() * 400 - 200) + "px");
    flower.style.setProperty("--start-y", (Math.random() * 250 - 200) + "px");

    for (let i = 0; i < 5; i++) {
      const petal = document.createElement("span");
      petal.className = "sakura-petal";
      petal.style.transform = `rotate(${i * 72}deg) translateY(-8px)`;
      flower.appendChild(petal);
    }

    const center = document.createElement("span");
    center.className = "sakura-center";
    flower.appendChild(center);

    flowerArea.appendChild(flower);
  });

  // Create falling petals
  for (let i = 0; i < 25; i++) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (6 + Math.random() * 8) + "s";
    petal.style.animationDelay = (-Math.random() * 12) + "s";
    fallingPetals.appendChild(petal);
  }

  // Open secret letter
  moon.addEventListener("click", function () {
    letter.classList.add("show");
    letterContent.textContent = message;
  });

  // Close secret letter
  closeButton.addEventListener("click", function () {
    letter.classList.remove("show");
  });

  letter.addEventListener("click", function (event) {
    if (event.target === letter) {
      letter.classList.remove("show");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      letter.classList.remove("show");
    }
  });

});
