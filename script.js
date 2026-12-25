
// CAMPUSMATE JAVASCRIPT

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("show");
});

// Close mobile menu after clicking a link
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        if (this.getAttribute("href") === "#home") {
            this.classList.add("active");
        }

        navbar.classList.remove("show");

    });

});

// Welcome message
console.log("Welcome to CampusMate!");
console.log("LBRCE CampusMate website loaded successfully.");

