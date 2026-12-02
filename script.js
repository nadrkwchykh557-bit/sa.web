// ===============================
// تنظیمات FormSubmit
// ===============================

const FORM_URL =
    "https://formsubmit.co/ajax/nadrkwchykh557@gmail.com";

const EMAIL_ADDRESS =
    "nadrkwchykh557@gmail.com";


// ===============================
// تغییر صفحات
// ===============================

function goTo(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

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

    await submitAnswer("نه");

}


// ===============================
// ارسال پاسخ به ایمیل
// ===============================

let answerSubmitted = false;

async function submitAnswer(answer) {

    if (answerSubmitted) return;

    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");
    const status = document.getElementById("sendingMessage");

    yesButton.disabled = true;
    noButton.disabled = true;

    status.textContent = "در حال ثبت پاسخ... 💜";

    const currentDate = new Date();

    const formattedDate =
        currentDate.toLocaleString("fa-IR");

    const data = {

        name: "site",

        email: EMAIL_ADDRESS,

        _subject: "site s",

        message:
            "پاسخ ثنا: " + answer +
            "\nتاریخ و ساعت: " + formattedDate

    };

    try {

        const response = await fetch(FORM_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (!response.ok || result.success === false) {

            throw new Error("Email sending failed");

        }

        answerSubmitted = true;

        localStorage.setItem("latestAnswer", answer);

        localStorage.setItem("answerDate", formattedDate);

        status.textContent = "پاسخ ثبت شد 💜";

        if (answer === "آره") {

            goTo("yesScreen");

        } else {

            goTo("noScreen");

        }

    } catch (error) {

        console.error(error);

        status.textContent =
            "ارسال پاسخ ناموفق بود. دوباره تلاش کن.";

        yesButton.disabled = false;
        noButton.disabled = false;

    }

}


// ===============================
// قلب های متحرک
// ===============================

function createHeart() {

    const container = document.getElementById("hearts");

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.textContent = Math.random() > 0.5 ? "💜" : "♡";

    heart.style.left = Math.random() * 100 + "%";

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