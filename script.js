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

function handleNo() {

    noCount++;

    const message = document.getElementById("questionMessage");

    if (noCount === 1) {

        message.textContent = "مطمئنی؟ 🥺";

        return;
    }

    if (noCount === 2) {

        message.textContent = "یه فرصت دیگه به این پیشنهاد بده!";

        return;
    }

    submitAnswer("نه");
}


// ===============================
// انتخاب پاسخ
// ===============================

let answerSubmitted = false;

function submitAnswer(answer) {

    if (answerSubmitted) return;

    answerSubmitted = true;

    document.getElementById("yesButton").disabled = true;
    document.getElementById("noButton").disabled = true;

    if (answer === "آره") {

        goTo("yesScreen");

    } else {

        goTo("noScreen");

    }

}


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
