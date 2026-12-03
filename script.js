// ===============================
// تنظیمات FormSubmit
// ===============================

// توکن اختصاصی‌ای که FormSubmit در ایمیل تأیید فرستاده بود
const FORM_URL =
    "https://formsubmit.co/00893d2c0b2e3040ce73666114c949b4";


// ===============================
// تغییر صفحات
// ===============================

function goTo(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (!target) {
        console.error("Screen not found:", screenId);
        return;
    }

    target.classList.add("active");

    window.scrollTo(0, 0);
}


// ===============================
// آیتم های خانه
// ===============================

function showItem(message) {

    document.getElementById("itemMessage").textContent = message;

}


// ===============================
// انتخاب نه
// ===============================

let noCount = 0;

async function handleNo() {

    noCount++;

    const message = document.getElementById("questionMessage");

    if (noCount === 1) {

        message.textContent = "مطمئنی؟ 🥺";

        return;
    }

    if (noCount === 2) {

        message.textContent =
            "یه فرصت دیگه به این پیشنهاد بده!";

        return;
    }

    submitAnswer("نه");

}


// ===============================
// ارسال پاسخ
// ===============================

let answerSubmitted = false;

let sendingAnswer = false;

function submitAnswer(answer) {

    if (answerSubmitted || sendingAnswer) return;

    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");
    const status = document.getElementById("sendingMessage");

    sendingAnswer = true;

    yesButton.disabled = true;
    noButton.disabled = true;

    status.textContent = "در حال ارسال پاسخ... 💜";

    const currentDate = new Date();

    const formattedDate =
        currentDate.toLocaleString("fa-IR");

    // ذخیره پاسخ
    localStorage.setItem("latestAnswer", answer);
    localStorage.setItem("answerDate", formattedDate);

    // آدرس بازگشت بعد از ارسال
    const resultCode = answer === "آره" ? "yes" : "no";

    const returnURL =
        window.location.origin +
        window.location.pathname +
        "?result=" + resultCode;

    // ساخت فرم معمولی HTML
    const form = document.createElement("form");

    form.method = "POST";
    form.action = FORM_URL;

    // اطلاعات ارسالی
    const fields = {

        name: "site",

        _subject: "پاسخ ثنا",

        message:
            "پاسخ ثنا: " + answer +
            "\nتاریخ و ساعت: " + formattedDate,

        _next: returnURL

    };

    // اضافه کردن اطلاعات به فرم
    Object.entries(fields).forEach(([name, value]) => {

        const input = document.createElement("input");

        input.type = "hidden";
        input.name = name;
        input.value = value;

        form.appendChild(input);

    });

    document.body.appendChild(form);

    // ارسال مستقیم فرم
    form.submit();

}


// ===============================
// نمایش نتیجه بعد از بازگشت
// ===============================

window.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);

    const result = params.get("result");

    if (result === "yes" || result === "no") {

        answerSubmitted = true;

        const answer = result === "yes" ? "آره" : "نه";

        localStorage.setItem("latestAnswer", answer);

        goTo(result === "yes" ? "yesScreen" : "noScreen");

        // پاک کردن پارامتر از آدرس
        window.history.replaceState(
            {},
            document.title,
            window.location.pathname
        );

    }

});


// ===============================
// قلب های متحرک
// ===============================

function createHeart() {

    const container = document.getElementById("hearts");

    if (!container) return;

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.textContent =
        Math.random() > 0.5 ? "💜" : "♡";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 6) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);

}

setInterval(createHeart, 900);
