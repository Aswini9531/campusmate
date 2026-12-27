/* 🌸 CAMPUSFIND - BEAUTIFUL WEBSITE DESIGN 🌸 */

/* GENERAL STYLING */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Arial, sans-serif;
    background: linear-gradient(135deg, #fff0f8, #f1efff, #eafaff);
    color: #34304c;
    min-height: 100vh;
}

button,
input,
select,
textarea {
    font: inherit;
}

button {
    cursor: pointer;
    transition: all 0.3s ease;
}

button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible,
a:focus-visible {
    outline: 3px solid #8b5cf6;
    outline-offset: 3px;
}

/* 💜 NAVIGATION BAR */

header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    flex-wrap: wrap;
    padding: 20px 5%;
    background: white;
    box-shadow: 0 4px 20px #d5c4ef;
}

.logo {
    font-size: 26px;
    font-weight: 900;
    color: #8b5cf6;
}

.logo span {
    color: #f36ca8;
}

nav {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

nav button {
    border: none;
    background: transparent;
    padding: 10px;
    color: #625582;
    font-weight: bold;
    border-radius: 12px;
}

nav button:hover {
    background: #f5eaff;
    color: #8b5cf6;
}

/* 💖 BUTTONS */

.btn {
    border: none;
    padding: 13px 22px;
    border-radius: 14px;
    color: white;
    font-weight: bold;
    box-shadow: 0 6px 18px #a78bfa35;
}

.btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 9px 22px #a78bfa55;
}

.pink {
    background: linear-gradient(120deg, #ff80b5, #f45b9e);
}

.purple {
    background: linear-gradient(120deg, #a78bfa, #8061e9);
}

.full {
    width: 100%;
    margin-top: 15px;
}

/* 🌷 WEBSITE PAGES */

.page {
    display: none;
    padding: 35px 6%;
    min-height: 65vh;
}

.page.active {
    display: block;
}

/* 🌈 HOMEPAGE HERO SECTION */

.hero {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 30px;
    padding: 70px 5%;
    border-radius: 35px;
    background: linear-gradient(
        125deg,
        #ffe1f1,
        #e7dfff,
        #d9f4ff
    );
    overflow: hidden;
}

.hero > div:first-child {
    max-width: 600px;
}

.badge {
    display: inline-block;
    background: white;
    color: #9c62d9;
    padding: 12px 20px;
    border-radius: 30px;
    font-weight: bold;
    box-shadow: 0 5px 15px #c8b6e540;
}

.hero h1 {
    font-size: clamp(35px, 5vw, 65px);
    margin: 25px 0;
    line-height: 1.2;
}

.hero h1 span {
    color: #ed62a6;
}

.hero p {
    font-size: 18px;
    color: #69627e;
    line-height: 1.8;
}

.buttons {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    margin-top: 30px;
}

.hero-emoji {
    font-size: clamp(80px, 13vw, 150px);
    animation: float 3s ease-in-out infinite;
    text-align: center;
    filter: drop-shadow(0 15px 15px #a78bfa40);
}

/* ✨ FLOATING ANIMATION */

@keyframes float {
    0% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-15px);
    }

    100% {
        transform: translateY(0);
    }
}

/* 🌸 SECTION TITLES */

.title {
    text-align: center;
    color: #7752c8;
    font-size: clamp(25px, 4vw, 35px);
    margin: 45px 0 25px;
}

.subtitle {
    text-align: center;
    color: #817891;
    margin-bottom: 30px;
}

/* 🎒 FEATURE CARDS */

.cards {
    display: grid;
    grid-template-columns: repeat(
        auto-fit,
        minmax(min(100%, 240px), 1fr)
    );
    gap: 25px;
}

.card {
    background: white;
    padding: 28px;
    border-radius: 25px;
    box-shadow: 0 10px 30px #ab93d328;
    transition: all 0.3s ease;
    overflow-wrap: anywhere;
}

.card:hover {
    transform: translateY(-7px);
    box-shadow: 0 15px 35px #ab93d350;
}

.emoji {
    font-size: 45px;
    margin-bottom: 15px;
}

.card h3 {
    color: #7251bd;
    margin-bottom: 12px;
}

.card p {
    color: #797187;
    line-height: 1.7;
    margin-bottom: 15px;
}

.card button {
    border: none;
    background: transparent;
    color: #ed62a6;
    font-weight: bold;
    padding: 10px 0;
}

.card button:hover {
    color: #8b5cf6;
}

/* 💕 INSPIRATIONAL QUOTE */

.quote {
    text-align: center;
    padding: 35px;
    margin-top: 45px;
    background: #ffffffb0;
    border-radius: 25px;
    font-size: 21px;
    color: #b65f9e;
}

/* 🔐 LOGIN AND REGISTRATION FORMS */

.form-box {
    max-width: 460px;
    margin: 25px auto;
    background: white;
    padding: 35px;
    border-radius: 30px;
    box-shadow: 0 15px 40px #a78bfa30;
    text-align: center;
}

.form-box.wide {
    max-width: 650px;
}

.form-icon {
    font-size: 55px;
}

.form-box h2 {
    color: #855bd0;
    margin: 15px 0;
}

.form-box p {
    color: #817891;
    margin: 15px 0;
}

form {
    text-align: left;
    margin-top: 25px;
}

label {
    display: block;
    margin: 16px 0 8px;
    font-weight: bold;
    color: #625582;
}

input,
select,
textarea {
    width: 100%;
    padding: 14px;
    border: 2px solid #eee6fa;
    border-radius: 13px;
    background: #fcfaff;
    color: #34304c;
}

input:focus,
select:focus,
textarea:focus {
    border-color: #a78bfa;
    background: white;
}

textarea {
    min-height: 120px;
    resize: vertical;
}

.form-box a {
    color: #e65b9b;
    font-weight: bold;
    text-decoration: none;
}

.form-box a:hover {
    text-decoration: underline;
}

/* 🔍 SEARCH AREA */

.search-area {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    margin: 25px 0;
}

.search-area input {
    flex: 2;
    min-width: 180px;
}

.search-area select {
    flex: 1;
    min-width: 120px;
}

/* 📸 LOST AND FOUND ITEM IMAGES */

.item-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 18px;
    margin-bottom: 15px;
}

.placeholder {
    display: grid;
    place-items: center;
    height: 180px;
    background: linear-gradient(120deg, #ffe4f1, #e5e0ff);
    border-radius: 18px;
    font-size: 65px;
    margin-bottom: 15px;
}

/* 🏷️ ITEM STATUS TAGS */

.tag {
    display: inline-block;
    padding: 7px 14px;
    border-radius: 30px;
    font-size: 13px;
    font-weight: bold;
    margin-bottom: 12px;
}

.lost {
    background: #ffe0eb;
    color: #d74786;
}

.found {
    background: #d9f7ef;
    color: #13866d;
}

.returned {
    background: #e8e4ff;
    color: #6851b5;
}

/* 📢 ANNOUNCEMENTS */

.notice {
    max-width: 800px;
    margin: 20px auto;
    background: white;
    padding: 28px;
    border-radius: 22px;
    border-left: 6px solid #f48cb9;
    box-shadow: 0 8px 25px #b6a0d526;
    transition: all 0.3s ease;
}

.notice:hover {
    transform: translateY(-4px);
}

.notice h3 {
    color: #7752c8;
    margin-bottom: 12px;
}

.notice p {
    color: #716981;
    line-height: 1.7;
}

/* 👤 STUDENT DASHBOARD */

.dashboard-banner {
    text-align: center;
    background: linear-gradient(120deg, #f9d8ef, #dfd6ff);
    padding: 45px;
    border-radius: 30px;
}

.dashboard-banner h2 {
    color: #7653bf;
}

.dashboard-banner p {
    margin: 15px;
    color: #716981;
}

.empty {
    text-align: center;
    background: white;
    border-radius: 20px;
    padding: 35px;
    color: #817891;
    grid-column: 1 / -1;
}

/* 🌸 FOOTER */

footer {
    text-align: center;
    padding: 35px;
    background: white;
    color: #82768f;
    margin-top: 40px;
}

footer h2 {
    color: #8b5cf6;
    margin-bottom: 10px;
}

footer p {
    margin: 8px;
}

/* 💬 NOTIFICATION MESSAGE */

#toast {
    display: none;
    position: fixed;
    bottom: 25px;
    right: 20px;
    max-width: min(350px, 90vw);
    background: #7653bf;
    color: white;
    padding: 15px 22px;
    border-radius: 15px;
    box-shadow: 0 8px 25px #0002;
    z-index: 100;
}

#toast.show {
    display: block;
}

/* HIDE ELEMENTS */

[hidden] {
    display: none !important;
}

/* 📱 MOBILE RESPONSIVE DESIGN */

@media (max-width: 760px) {

    header {
        justify-content: center;
    }

    nav {
        justify-content: center;
    }

    .hero {
        flex-direction: column;
        text-align: center;
        padding: 45px 20px;
    }

    .buttons {
        justify-content: center;
    }

    .page {
        padding: 20px 4%;
    }

    .form-box {
        padding: 24px;
    }

    .dashboard-banner {
        padding: 25px;
    }

    .hero-emoji {
        font-size: 90px;
    }

    .quote {
        font-size: 17px;
        padding: 25px;
    }
}

/* 🌷 SMALL MOBILE SCREENS */

@media (max-width: 400px) {

    .logo {
        font-size: 23px;
    }

    nav button {
        font-size: 13px;
        padding: 8px;
    }

    .btn {
        padding: 11px 16px;
        font-size: 14px;
    }

    .hero h1 {
        font-size: 34px;
    }

    .card {
        padding: 22px;
    }
}

/* ✨ ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
