// Shuffle array
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}


const questions = [
  {
    question: "When a fluid moves faster, its pressure becomes ____.",
    choices: ["Higher", "Lower", "The same", "Zero"],
    correct: "Lower"
  },
  {
    question: "Bernoulli’s Principle is based on the conservation of ____.",
    choices: ["Mass", "Energy", "Temperature", "Momentum"],
    correct: "Energy"
  },
  {
    question: "The term 1/2pv² in Bernoulli’s equation represents ____ energy per unit volume.",
    choices: ["Potential", "Kinetic", "Chemical", "Elastic"],
    correct: "Kinetic"
  },
  {
    question: "In the equation P + 1/2pv² + pgh = constant ,  P  is the ____ energy term.",
    choices: ["Pressure", "Gravity", "Heat", "Motion"],
    correct: "Pressure"
  },
  {
    question: "Airplane wings produce lift because air moves ____ over the top surface.",
    choices: ["Slower", "Faster", "Unevenly", "Randomly"],
    correct: "Faster"
  },
  {
    question: "Water flowing through a narrow pipe speeds up. According to Bernoulli, its pressure ____.",
    choices: ["Increases", "Decreases", "Doubles", "Stays equal"],
    correct: "Decreases"
  },
  {
    question: "A ping-pong ball can hang in mid-air inside a stream of air from a blower because of ____.",
    choices: ["Gravity", "Bernoulli’s Principle", "Magnetism", "Heat"],
    correct: "Bernoulli’s Principle"
  },
  {
    question: "A roof can lift during a strong wind because pressure above the roof becomes ____.",
    choices: ["Higher", "Lower", "Equal", "Constant"],
    correct: "Lower"
  },
  {
    question: "Bernoulli’s Principle applies to ____ fluids.",
    choices: ["Only gases", "Only liquids", "All moving fluids", "Solids"],
    correct: "All moving fluids"
  },
  {
    question: "When you blow across the top of a straw dipped in juice, the liquid rises because the air pressure above the straw ____.",
    choices: ["Increases", "Decreases", "Becomes zero", "Reverses"],
    correct: "Decreases"
  },
  {
    question: "A smooth pipe compared to a rough one at equal flow has ____ pressure loss.",
    choices: ["Greater", "Smaller", "Same", "Variable"],
    correct: "Smaller"
  },
  {
    question: "In a Venturi meter, pressure is lowest at the ____ section.",
    choices: ["Wide", "Narrow", "Entry", "Exit"],
    correct: "Narrow"
  },
  {
    question: "Faster air above a curve in a baseball causes the ball to curve because of ____ pressure difference.",
    choices: ["Upward", "Lateral", "Equal", "Downward"],
    correct: "Lateral"
  },
  {
    question: "Bernoulli’s equation cannot be used accurately if the fluid is very ____.",
    choices: ["Viscous", "Cold", "Transparent", "Heavy"],
    correct: "Viscous"
  },
  {
    question: "When fluid speed decreases, its pressure energy ____.",
    choices: ["Decreases", "Increases", "Stays constant", "Vanishes"],
    correct: "Increases"
  }
];

/*
Archimedes Principle
1. Archimedes’ Principle states that an object in a fluid experiences an upward force equal to the ____ of the fluid displaced.
A. Volume B. Weight  C. Density D. Pressure

2. The buoyant force acts in the ____ direction.
A. Downward B. Upward  C. Sideways D. Variable

3. The formula for buoyant force is F = pgV is the ____ of the fluid.
A. Pressure B. Density  C. Volume D. Weight

4. An object floats if its weight is ____ to the buoyant force.
A. Greater B. Equal  C. Less D. Opposite

5. A stone sinks because its density is ____ than the fluid’s.
A. Greater  B. Less C. Equal D. Zero

6. A boat floats deeper when more cargo is added because it must displace ____ water.
A. More  B. Less C. The same amount D. No

7. The apparent loss of weight of an object in water equals the ____.
A. True weight B. Buoyant force  C. Pressure difference D. Volume

8. A hydrometer sinks deeper in a liquid of ____ density.
A. High B. Low  C. Same D. Constant

9. Ice floats because the density of ice is ____ than that of water.
A. Greater B. Less  C. Equal D. Changing

10. A submarine rises when it replaces water in its ballast tanks with ____.
A. Oil B. Air  C. Steam D. Salt

11. When a floating object is moved to denser fluid, the volume submerged ____.
A. Increases B. Decreases  C. Remains D. Doubles

12. If an object’s weight is smaller than the buoyant force, it will ____.
A. Float upward  B. Stay still C. Sink D. Rotate

13. A metal ship floats even though metal is dense because the ship’s average density (including air inside) is ____ than water.
A. Greater B. Less  C. Equal D. Infinite

14. When a cube of ice melts in water, the water level ____.
A. Rises B. Falls C. Stays the same  D. Oscillates

15. Archimedes discovered his principle while noticing water ____ from a bath.
A. Evaporating B. Overflowing  C. Cooling D. Spinning

 Archimedes’ Principle – Answer Key
1. B
2. B
3. B
4. B
5. A
6. A
7. B
8. B
9. B
10. B
11. B
12. A
13. B
14. C
15. B
*/

// Archimedes Principle Questions
const archimedesQuestions = [
  {
    question: "Archimedes' Principle states that an object in a fluid experiences an upward force equal to the ____ of the fluid displaced.",
    choices: ["Volume", "Weight", "Density", "Pressure"],
    correct: "Weight"
  },
  {
    question: "The buoyant force acts in the ____ direction.",
    choices: ["Downward", "Upward", "Sideways", "Variable"],
    correct: "Upward"
  },
  {
    question: "The formula for buoyant force is F = pgV is the ____ of the fluid.",
    choices: ["Pressure", "Density", "Volume", "Weight"],
    correct: "Density"
  },
  {
    question: "An object floats if its weight is ____ to the buoyant force.",
    choices: ["Greater", "Equal", "Less", "Opposite"],
    correct: "Equal"
  },
  {
    question: "A stone sinks because its density is ____ than the fluid's.",
    choices: ["Greater", "Less", "Equal", "Zero"],
    correct: "Greater"
  },
  {
    question: "A boat floats deeper when more cargo is added because it must displace ____ water.",
    choices: ["More", "Less", "The same amount", "No"],
    correct: "More"
  },
  {
    question: "The apparent loss of weight of an object in water equals the ____.",
    choices: ["True weight", "Buoyant force", "Pressure difference", "Volume"],
    correct: "Buoyant force"
  },
  {
    question: "A hydrometer sinks deeper in a liquid of ____ density.",
    choices: ["High", "Low", "Same", "Constant"],
    correct: "Low"
  },
  {
    question: "Ice floats because the density of ice is ____ than that of water.",
    choices: ["Greater", "Less", "Equal", "Changing"],
    correct: "Less"
  },
  {
    question: "A submarine rises when it replaces water in its ballast tanks with ____.",
    choices: ["Oil", "Air", "Steam", "Salt"],
    correct: "Air"
  },
  {
    question: "When a floating object is moved to denser fluid, the volume submerged ____.",
    choices: ["Increases", "Decreases", "Remains", "Doubles"],
    correct: "Decreases"
  },
  {
    question: "If an object's weight is smaller than the buoyant force, it will ____.",
    choices: ["Float upward", "Stay still", "Sink", "Rotate"],
    correct: "Float upward"
  },
  {
    question: "A metal ship floats even though metal is dense because the ship's average density (including air inside) is ____ than water.",
    choices: ["Greater", "Less", "Equal", "Infinite"],
    correct: "Less"
  },
  {
    question: "When a cube of ice melts in water, the water level ____.",
    choices: ["Rises", "Falls", "Stays the same", "Oscillates"],
    correct: "Stays the same"
  },
  {
    question: "Archimedes discovered his principle while noticing water ____ from a bath.",
    choices: ["Evaporating", "Overflowing", "Cooling", "Spinning"],
    correct: "Overflowing"
  }
];

let quizQuestions = shuffle(questions).slice(0, 15);
let archimedesQuizQuestions = shuffle(archimedesQuestions).slice(0, 15);

// Helper function to generate questions for a part
function generatePart(questions, formId, prefix) {
  const quizForm = document.getElementById(formId);
  quizForm.innerHTML = "";

  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.classList.add("question");
    div.id = `${prefix}-question-${i}`;
    div.innerHTML = `<h4>${i + 1}. ${q.question}</h4>`;

    shuffle([...q.choices]).forEach(choice => {
      div.innerHTML += `
        <label>
          <input type="radio" name="${prefix}-q${i}" value="${choice}"> ${choice}
        </label>
      `;
    });

    div.innerHTML += `<p class="correct-answer" style="display:none; color:limegreen; font-weight:bold;"></p>`;
    quizForm.appendChild(div);
  });

  quizForm.onchange = (event) => {
    if (event.target.type === "radio") {
      const index = parseInt(event.target.name.replace(`${prefix}-q`, ""));
      const bar = document.getElementById(`${prefix}-box-${index}`)?.querySelector(".box-bar");
      if (bar) bar.classList.add("bar-selected");
    }
  };
}

// Generate quiz
function generateQuiz() {
  const tracker = document.getElementById("progressTracker");
  tracker.innerHTML = "";

  // Generate Part A (Bernoulli)
  generatePart(quizQuestions, "quizFormA", "partA");

  // Generate Part B (Archimedes)
  generatePart(archimedesQuizQuestions, "quizFormB", "partB");

  // Create progress tracker boxes for Part A
  quizQuestions.forEach((q, i) => {
    const box = document.createElement("div");
    box.classList.add("progress-box");
    box.id = `partA-box-${i}`;
    box.innerHTML = `
      <div class="box-number">A${i + 1}</div>
      <div class="box-bar"></div>
    `;

    box.onclick = () => {
      const questionEl = document.getElementById(`partA-question-${i}`);
      questionEl.scrollIntoView({ behavior: "smooth", block: "center" });
      document.querySelectorAll(".question").forEach(q => q.classList.remove("blue-focus"));
      questionEl.classList.add("blue-focus");
      setTimeout(() => questionEl.classList.remove("blue-focus"), 3000);
    };

    tracker.appendChild(box);
  });

  // Create progress tracker boxes for Part B
  archimedesQuizQuestions.forEach((q, i) => {
    const box = document.createElement("div");
    box.classList.add("progress-box");
    box.id = `partB-box-${i}`;
    box.innerHTML = `
      <div class="box-number">B${i + 1}</div>
      <div class="box-bar"></div>
    `;

    box.onclick = () => {
      const questionEl = document.getElementById(`partB-question-${i}`);
      questionEl.scrollIntoView({ behavior: "smooth", block: "center" });
      document.querySelectorAll(".question").forEach(q => q.classList.remove("blue-focus"));
      questionEl.classList.add("blue-focus");
      setTimeout(() => questionEl.classList.remove("blue-focus"), 3000);
    };

    tracker.appendChild(box);
  });
}

// Helper function to get unanswered questions for a part
function getUnanswered(questions, prefix) {
  return questions
    .map((_, i) => !document.querySelector(`input[name="${prefix}-q${i}"]:checked`) ? i + 1 : null)
    .filter(v => v !== null);
}

// Helper function to check and mark answers for a part
function checkPart(questions, prefix, partName) {
  let score = 0;

  questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="${prefix}-q${i}"]:checked`);
    const questionDiv = document.getElementById(`${prefix}-question-${i}`);
    const labels = questionDiv.querySelectorAll("label");
    const bar = document.getElementById(`${prefix}-box-${i}`)?.querySelector(".box-bar");

    if (bar) bar.className = "box-bar"; // reset

    labels.forEach(label => label.classList.remove("correct", "wrong"));
    labels.forEach(label => label.querySelector("input").disabled = true);

    if (selected) {
      if (selected.value.trim() === q.correct) {
        score++;
        selected.parentElement.classList.add("correct");
        if (bar) bar.classList.add("bar-correct");
      } else {
        selected.parentElement.classList.add("wrong");
        if (bar) bar.classList.add("bar-wrong");
        labels.forEach(label => {
          if (label.querySelector("input").value.trim() === q.correct) label.classList.add("correct");
        });
      }
    } else {
      if (bar) bar.style.background = "#ddd";
      labels.forEach(label => {
        if (label.querySelector("input").value.trim() === q.correct) label.classList.add("correct");
      });
    }
  });

  return { score, partName };
}

// Check answers
async function checkAnswers() {
  // Get unanswered questions for confirmation
  const partAUnanswered = getUnanswered(quizQuestions, "partA");
  const partBUnanswered = getUnanswered(archimedesQuizQuestions, "partB");

  const allUnanswered = [];
  if (partAUnanswered.length > 0) {
    allUnanswered.push(...partAUnanswered.map(n => `A${n}`));
  }
  if (partBUnanswered.length > 0) {
    allUnanswered.push(...partBUnanswered.map(n => `B${n}`));
  }

  const proceed = await showConfirmation(
    allUnanswered.length > 0
      ? `You haven't answered question${allUnanswered.length > 1 ? "s" : ""}: ${allUnanswered.join(", ")}.\n\nAre you sure you want to submit?`
      : "Are you sure you want to submit your answers?"
  );
  if (!proceed) {
    return;
  }

  // Now check and mark answers
  const partA = checkPart(quizQuestions, "partA", "Part A");
  const partB = checkPart(archimedesQuizQuestions, "partB", "Part B");

  const totalScore = partA.score + partB.score;
  const totalQuestions = quizQuestions.length + archimedesQuizQuestions.length;

  let message = "", image = "";
  if (totalScore <= 6) { message = "😢 Low score. Try again!"; image = "image/sad.jpg"; }
  else if (totalScore <= 10) { message = "😐 You'll do better next time!"; image = "image/half.jpg"; }
  else if (totalScore <= 18) { message = "🔥 You passed!"; image = "image/moderate.jpg"; }
  else { message = "🏆 Perfect score!"; image = "image/perfect.jpg"; }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = `
    <h3>Your Scores:</h3>
    <p><strong>Part A (Bernoulli):</strong> ${partA.score} / ${quizQuestions.length}</p>
    <p><strong>Part B (Archimedes):</strong> ${partB.score} / ${archimedesQuizQuestions.length}</p>
    <h3>Total Score: ${totalScore} / ${totalQuestions}</h3>
    <p>${message}</p>
    <img src="${image}" class="score-img" alt="Result" onerror="this.style.display='none';">
    <br><button onclick="restartQuiz()">Try Again</button>
  `;
  resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Confirmation popup
function showConfirmation(message) {
  return new Promise(resolve => {
    const popup = document.getElementById("confirmationPopup");
    const overlay = document.getElementById("confirmationOverlay");
    const messageEl = document.getElementById("confirmationMessage");
    const yesBtn = document.getElementById("confirmYes");
    const noBtn = document.getElementById("confirmNo");

    messageEl.textContent = message;
    popup.style.display = "block";
    overlay.style.display = "block";

    function cleanUp() {
      popup.style.display = "none";
      overlay.style.display = "none";
      yesBtn.removeEventListener("click", onYes);
      noBtn.removeEventListener("click", onNo);
    }

    function onYes() { cleanUp(); resolve(true); }
    function onNo() { cleanUp(); resolve(false); }

    yesBtn.addEventListener("click", onYes);
    noBtn.addEventListener("click", onNo);
    overlay.addEventListener("click", () => { cleanUp(); resolve(false); }, { once: true });
  });
}

// Restart quiz
function restartQuiz() {
  document.getElementById("result").innerHTML = "";
  quizQuestions = shuffle(questions).slice(0, 15);
  archimedesQuizQuestions = shuffle(archimedesQuestions).slice(0, 15);
  generateQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Dark mode toggle
const toggle = document.getElementById("darkModeToggle");
const modeLabel = document.getElementById("modeLabel");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  toggle.checked = true;
  modeLabel.textContent = "🌙 Dark Mode";
}

toggle.addEventListener("change", () => {
  if (toggle.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
    modeLabel.textContent = "🌙 Dark Mode";
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
    modeLabel.textContent = "🌞 Light Mode";
  }
});

window.onload = generateQuiz;
document.getElementById("submitBtn").addEventListener("click", checkAnswers);
