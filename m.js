// Welcome Message

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Rahim's Portfolio!");

    // Navigation Link Click

    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("You clicked: " + link.textContent);
        });
    });

});