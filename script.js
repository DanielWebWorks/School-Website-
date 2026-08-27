// ===============================
// MOBILE NAVIGATION MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

    });

}


// ===============================
// CLOSE MENU AFTER CLICKING LINK
// ===============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar) {
            navbar.classList.remove("active");
        }

    });

});


// ===============================
// ADMISSION FORM
// ===============================

const admissionForm = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");

if (admissionForm) {

    admissionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const studentName =
            document.getElementById("studentName").value.trim();

        const dateOfBirth =
            document.getElementById("dateOfBirth").value;

        const classApplying =
            document.getElementById("classApplying").value;

        const parentName =
            document.getElementById("parentName").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const email =
            document.getElementById("email").value.trim();

        if (
            studentName === "" ||
            dateOfBirth === "" ||
            classApplying === "" ||
            parentName === "" ||
            phone === "" ||
            email === ""
        ) {

            formMessage.textContent =
                "Please fill in all required fields.";

            formMessage.style.color = "#dc2626";

            return;

        }


        // EMAIL VALIDATION

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "#dc2626";

            return;

        }


        // SUCCESS MESSAGE

        formMessage.textContent =
            "Application submitted successfully! Our admissions team will contact you soon.";

        formMessage.style.color = "#15803d";


        // CLEAR FORM

        admissionForm.reset();

    });

}
// ===============================
// FAQ ACCORDION
// ===============================

const faqQuestions =
    document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const currentItem =
            question.parentElement;

        const allItems =
            document.querySelectorAll(".faq-item");

        allItems.forEach(function (item) {

            if (item !== currentItem) {
                item.classList.remove("active");
            }

        });

        currentItem.classList.toggle("active");

    });

});
// ===============================
// BACK TO TOP BUTTON
// ===============================

const backToTop =
    document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
// ===============================
// NEWSLETTER FORM
// ===============================

const newsletterForm =
    document.getElementById("newsletterForm");

const newsletterMessage =
    document.getElementById("newsletterMessage");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email =
            document.getElementById("newsletterEmail").value.trim();

        if (email === "") {
            newsletterMessage.textContent =
                "Please enter your email address.";
            return;
        }

        newsletterMessage.textContent =
            "Thank you for subscribing!";

        newsletterForm.reset();

    });

}
// ===============================
// BACK TO TOP BUTTON
// ===============================

const backToTop =
    document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}