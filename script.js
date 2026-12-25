// Page navigation

function showPage(pageId) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(function(page) {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active");
    window.scrollTo(0, 0);
  }
}


// Registration demo

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  document.getElementById("registerMessage").textContent =
    "Hello " + name +
    "! This is a demo registration form. " +
    "No account has been created.";

  registerForm.reset();
});


// Login demo

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  document.getElementById("loginMessage").textContent =
    "Demo only: Real login requires backend authentication.";
});


// Dashboard preview

function previewDashboard() {
  document.getElementById("welcomeStudent").textContent =
    "Welcome to Student Connect!";

  showPage("dashboard");
}


// Logout

function logout() {
  showPage("home");
}
