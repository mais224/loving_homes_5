

// زر الرجوع لاعلى الصفحة
const backToTopButton = document.createElement("button");

backToTopButton.innerText = "↑";
backToTopButton.style.position = "fixed";
backToTopButton.style.bottom = "30px";
backToTopButton.style.right = "30px";
backToTopButton.style.padding = "10px 15px";
backToTopButton.style.fontSize = "20px";
backToTopButton.style.borderRadius = "50%";
backToTopButton.style.border = "none";
backToTopButton.style.backgroundColor = "#d6a86a";
backToTopButton.style.color = "white";
backToTopButton.style.cursor = "pointer";
backToTopButton.style.display = "none";
backToTopButton.style.zIndex = "9999";

document.body.appendChild(backToTopButton);


// اظهار الزر عند النزول بالصفحة
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});


// الرجوع لاعلى الصفحة
backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// جعل أسئلة FAQ تفتح وتغلق عند الضغط
const faqItems = document.querySelectorAll(".faq-item h3");

faqItems.forEach(function (question) {
    question.style.cursor = "pointer";

    question.addEventListener("click", function () {
        const answer = this.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});


// تبديل اللغة بين الإنجليزية والعربية
const languageToggle = document.getElementById("language-toggle");

function applyLanguage(language) {
    const textElements = document.querySelectorAll("[data-en][data-ar]");
    const placeholderElements = document.querySelectorAll("[data-en-placeholder][data-ar-placeholder]");

    textElements.forEach(function (element) {
        if (language === "ar") {
            element.textContent = element.getAttribute("data-ar");
        } else {
            element.textContent = element.getAttribute("data-en");
        }
    });

    placeholderElements.forEach(function (element) {
        if (language === "ar") {
            element.placeholder = element.getAttribute("data-ar-placeholder");
        } else {
            element.placeholder = element.getAttribute("data-en-placeholder");
        }
    });

    if (language === "ar") {
        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";
        if (languageToggle) {
            languageToggle.textContent = "EN";
        }
    } else {
        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";
        if (languageToggle) {
            languageToggle.textContent = "AR";
        }
    }

    localStorage.setItem("siteLanguage", language);
}

const savedLanguage = localStorage.getItem("siteLanguage") || "en";
applyLanguage(savedLanguage);

if (languageToggle) {
    languageToggle.addEventListener("click", function () {
        const currentLanguage = localStorage.getItem("siteLanguage") || "en";

        if (currentLanguage === "en") {
            applyLanguage("ar");
        } else {
            applyLanguage("en");
        }
    });
}


// الوضع الليلي والنهاري
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggle) {
            themeToggle.textContent = "Light";
        }
    } else {
        document.body.classList.remove("dark-mode");
        if (themeToggle) {
            themeToggle.textContent = "Dark";
        }
    }

    localStorage.setItem("siteTheme", theme);
}

const savedTheme = localStorage.getItem("siteTheme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const currentTheme = localStorage.getItem("siteTheme") || "light";

        if (currentTheme === "light") {
            applyTheme("dark");
        } else {
            applyTheme("light");
        }
    });
    /* التحقق من نموذج التواصل */
let form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        /* التحقق من الحقول الفارغة */
        if (name === "" || email === "" || subject === "" || message === "") {
            alert("يرجى تعبئة جميع الحقول");
            return;
        }

        /* التحقق من صحة الإيميل */
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!email.match(emailPattern)) {
            alert("يرجى إدخال بريد إلكتروني صحيح");
            return;
        }

        /* إذا كل شيء صحيح */
        alert("تم إرسال الرسالة بنجاح");
    });
}
/* التحقق من نموذج الحجز */
let bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let owner = document.getElementById("owner").value.trim();
        let dog = document.getElementById("dog").value.trim();
        let date = document.getElementById("date").value;
        let days = document.getElementById("days").value;

        /* التحقق من الحقول الفارغة */
        if (owner === "" || dog === "" || date === "" || days === "") {
            alert("يرجى تعبئة جميع الحقول");
            return;
        }

        /* التحقق من التاريخ */
        let today = new Date();
        let selectedDate = new Date(date);

        /* حذف الوقت للمقارنة */
        today.setHours(0,0,0,0);

        if (selectedDate < today) {
            alert("لا يمكن اختيار تاريخ قديم");
            return;
        }

        /* التحقق من عدد الأيام */
        if (days <= 0) {
            alert("يرجى إدخال عدد أيام صحيح");
            return;
        }

        /* إذا كل شيء صحيح */
        alert("تم إرسال الحجز بنجاح");
    });
}
/* منع اختيار تاريخ قديم */
let dateInput = document.getElementById("date");

if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
}
}