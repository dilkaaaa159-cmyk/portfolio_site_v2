const themeButton = document.getElementById("theme-toggle");
const body = document.body;
const yearSpan = document.getElementById("year");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (localStorage.getItem("theme") === "light") {
    body.classList.add("light-theme");
}

if (themeButton) {
    themeButton.addEventListener("click", () => {
        body.classList.toggle("light-theme");

        if (body.classList.contains("light-theme")) {
            localStorage.setItem("theme", "light");
        } else {
            localStorage.setItem("theme", "dark");
        }
    });
}

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        formMessage.textContent = "Сообщение успешно отправлено!";
        contactForm.reset();
    });
}