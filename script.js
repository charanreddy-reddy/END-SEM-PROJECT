// 1) set active nav link based on current page URL
const navLinks = document.querySelectorAll(".main-header nav a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// 2) mentee session request (index.html)
const sessionForm = document.getElementById("sessionForm");

if (sessionForm) {
  sessionForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("menteeName").value.trim();
    const topic = document.getElementById("topic").value.trim();
    const date = document.getElementById("date").value;

    if (!name || !topic || !date) {
      alert("Please fill all fields before submitting.");
      return;
    }

    alert(
      "Thank you, " +
        name +
        "! Your request for "+
        topic +
        " on " +
        date +
        " has been sent to the admin."
    ); // simple confirmation message. [web:57][web:60]

    sessionForm.reset();
  });
}

// 3) admin match creation (admin.html)
const matchForm = document.getElementById("matchForm");
const matchesList = document.getElementById("matchesList");

if (matchForm && matchesList) {
  matchForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const mentee = document.getElementById("matchMentee").value.trim();
    const mentor = document.getElementById("matchMentor").value.trim();
    const date = document.getElementById("matchDate").value;

    if (!mentee || !mentor || !date) {
      alert("Please fill all fields to create a match.");
      return;
    }

    const item = document.createElement("li");
    item.textContent = mentee + " ↔ " + mentor + " on " + date;
    matchesList.innerHTML = "";
    matchesList.appendChild(item);

    alert("Match saved for " + mentee + " and " + mentor + ".");
    matchForm.reset();
  });
}

// 4) login validation (login.html)
// demo credentials only – not real authentication. [web:82]
const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMessage");

if (loginForm && loginMsg) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value.trim();

    if (!user || !pass) {
      loginMsg.textContent = "Please enter both username and password.";
      loginMsg.style.color = "tomato";
      return;
    }

    if (user === "admin" && pass === "1234") {
      loginMsg.textContent = "Login successful! Redirecting to Admin dashboard...";
      loginMsg.style.color = "#4ade80";

      setTimeout(() => {
        window.location.href = "admin.html";
      }, 1200);
    } else {
      loginMsg.textContent = "Invalid credentials. Try admin / 1234.";
      loginMsg.style.color = "tomato";
    }
  });
}