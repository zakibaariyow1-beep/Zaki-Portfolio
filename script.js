// Mobile Navigation

const menu = document.getElementById("menu");

const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});

// Scroll to top button

const topButton = document.querySelector(".top-btn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

// Welcome message

console.log("Welcome to Zaki Baariyow Personal Website!");