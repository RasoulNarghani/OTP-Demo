const inputs = Array.from(document.querySelectorAll("#otpInputs input"));
const verifyBtn = document.getElementById("verifyBtn");
const themeToggle = document.getElementById("themeToggle");
const resendLink = document.getElementById("resendLink");
const timerText = document.getElementById("timerText");

// ---- OTP input behavior ----
function checkAllFilled() {
  const allFilled = inputs.every((inp) => inp.value.trim().length === 1);
  verifyBtn.disabled = !allFilled;
  verifyBtn.classList.toggle("active", allFilled);
}

inputs.forEach((input, i) => {
  input.addEventListener("input", () => {
    // allow only digits
    input.value = input.value.replace(/[^0-9]/g, "");

    if (input.value) {
      input.classList.add("filled");
      input.classList.remove("error");
      if (i < inputs.length - 1) inputs[i + 1].focus();
    } else {
      input.classList.remove("filled");
    }
    checkAllFilled();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !input.value && i > 0) {
      inputs[i - 1].focus();
    }
  });

  // support pasting full 4-digit code
  input.addEventListener("paste", (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData)
      .getData("text")
      .replace(/[^0-9]/g, "");
    if (!paste) return;
    paste
      .split("")
      .slice(0, inputs.length)
      .forEach((char, idx) => {
        inputs[idx].value = char;
        inputs[idx].classList.add("filled");
      });
    const nextEmpty = inputs.find((inp) => !inp.value);
    (nextEmpty || inputs[inputs.length - 1]).focus();
    checkAllFilled();
  });
});

verifyBtn.addEventListener("click", () => {
  if (verifyBtn.disabled) return;
  const code = inputs.map((inp) => inp.value).join("");
  // demo only — pretend "12345" is the correct code
  if (code === "12345") {
    alert("The code is correct.");
  } else {
    inputs.forEach((inp) => inp.classList.add("error"));
    setTimeout(
      () => inputs.forEach((inp) => inp.classList.remove("error")),
      400,
    );
  }
});

// ---- theme toggle (for demo/testing only) ----
themeToggle.addEventListener("click", () => {
  const body = document.body;
  const current = body.getAttribute("data-theme");
  body.setAttribute("data-theme", current === "dark" ? "light" : "dark");
});

// ---- fake countdown timer for resend ----
let seconds = 60;
const countdown = setInterval(() => {
  seconds--;
  if (seconds <= 0) {
    clearInterval(countdown);
    timerText.parentElement.innerHTML =
      '<span style="cursor:pointer; color:var(--accent); font-weight:700;">ارسال مجدد کد</span>';
    return;
  }
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  timerText.textContent = `${m}:${s}`;
}, 1000);

inputs[0].focus();