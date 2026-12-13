
/* =========================================
   SEVENTEEN STARS
   BACKGROUND / ABOUT PAGE
   Independent from Story System
========================================= */

(() => {

    "use strict";

    function initializeBackgroundPage() {

        const homeMenu = document.getElementById("home-menu");
        const homeButtons = document.getElementById("home-buttons");
        const memoriesButton = document.getElementById("memories-button");

        if (!homeMenu || !homeButtons || !memoriesButton) {
            console.error("Seventeen Stars: Home elements not found.");
            return;
        }

        // Prevent duplicate initialization
        if (document.getElementById("background-page")) return;


        /* =====================================
           INJECT STYLES
        ===================================== */

        const style = document.createElement("style");

        style.textContent = `
            #background-menu-button {
                position: relative;
                width: 100%;
                min-height: 58px;
                margin-top: 12px;
                padding: 15px 22px;

                display: flex;
                align-items: center;
                justify-content: space-between;

                border: 1px solid rgba(190, 210, 255, 0.22);
                border-radius: 4px;

                background: rgba(20, 30, 55, 0.55);
                color: #e9e4ff;

                font-family: 'Inter', sans-serif;
                font-size: 11px;
                font-weight: 500;
                letter-spacing: 2.5px;

                cursor: pointer;
                transition: all 0.35s ease;
            }

            #background-menu-button:hover {
                background: rgba(90, 110, 160, 0.22);
                border-color: rgba(210, 220, 255, 0.65);
                transform: translateY(-3px);
                box-shadow: 0 10px 35px rgba(100, 130, 255, 0.12);
            }

            #background-menu-button .background-button-icon {
                color: #d8c6ff;
                font-size: 20px;
                margin-right: 12px;
            }

            #background-menu-button .background-button-arrow {
                font-size: 18px;
                transition: transform 0.3s ease;
            }

            #background-menu-button:hover .background-button-arrow {
                transform: translateX(5px);
            }


            /* MAIN PAGE */

            #background-page {
                position: fixed;
                inset: 0;
                z-index: 99999;

                display: none;
                overflow-y: auto;
                overflow-x: hidden;

                background:
                    radial-gradient(
                        ellipse at 50% 10%,
                        rgba(61, 73, 132, 0.25),
                        transparent 55%
                    ),
                    radial-gradient(
                        ellipse at 10% 80%,
                        rgba(65, 55, 120, 0.14),
                        transparent 50%
                    ),
                    #070a16;

                color: #eeeaf9;
                font-family: 'Inter', sans-serif;

                opacity: 0;
                transition: opacity 0.6s ease;
            }

            #background-page.active {
                display: block;
                opacity: 1;
            }

            #background-page * {
                box-sizing: border-box;
            }


            /* STAR BACKGROUND */

            .background-starfield {
                position: fixed;
                inset: 0;
                pointer-events: none;
                overflow: hidden;
                z-index: 0;
            }

            .background-star {
                position: absolute;
                width: 2px;
                height: 2px;
                border-radius: 50%;
                background: #fff;
                box-shadow: 0 0 8px rgba(210, 220, 255, 0.9);
                animation: backgroundTwinkle var(--duration) ease-in-out infinite alternate;
                animation-delay: var(--delay);
            }

            @keyframes backgroundTwinkle {
                from {
                    opacity: 0.15;
                    transform: scale(0.7);
                }
                to {
                    opacity: 0.95;
                    transform: scale(1.7);
                }
            }

            .background-orb {
                position: absolute;
                width: 340px;
                height: 340px;
                border-radius: 50%;
                filter: blur(100px);
                opacity: 0.10;
                pointer-events: none;
            }

            .background-orb-one {
                background: #8b83ff;
                top: 10%;
                left: -180px;
            }

            .background-orb-two {
                background: #5ca9ff;
                bottom: 5%;
                right: -180px;
            }


            /* CONTENT */

            .background-inner {
                position: relative;
                z-index: 2;
                width: min(850px, 90%);
                margin: auto;
                padding: 65px 0 55px;
            }

            .background-top {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 15px;
                margin-bottom: 75px;
            }

            .background-brand {
                font-size: 10px;
                letter-spacing: 3px;
                color: rgba(220, 220, 255, 0.65);
            }

            .background-top-label {
                font-size: 9px;
                letter-spacing: 2px;
                color: rgba(220, 220, 255, 0.4);
            }


            /* HERO */

            .background-hero {
                text-align: center;
                margin-bottom: 65px;
                animation: backgroundAppear 1s ease both;
            }

            .background-hero-symbol {
                font-size: 38px;
                color: #e8d7a7;
                margin-bottom: 25px;
                text-shadow: 0 0 35px rgba(245, 218, 155, 0.5);
                animation: symbolFloat 4s ease-in-out infinite;
            }

            @keyframes symbolFloat {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-9px); }
            }

            .background-eyebrow {
                font-size: 9px;
                letter-spacing: 5px;
                color: #b9b0e7;
                margin-bottom: 20px;
            }

            .background-hero h1 {
                margin: 0;
                font-family: 'Cormorant Garamond', serif;
                font-size: clamp(39px, 7vw, 68px);
                font-weight: 400;
                letter-spacing: 3px;
                line-height: 1.1;
                color: #f3efff;
            }

            .background-hero-line {
                width: 75px;
                height: 1px;
                margin: 27px auto;
                background: linear-gradient(
                    90deg,
                    transparent,
                    #d8c6a0,
                    transparent
                );
            }

            .background-hero-description {
                color: rgba(225, 222, 244, 0.58);
                font-size: 11px;
                letter-spacing: 2px;
            }


            /* NUMBER 17 */

            .background-number {
                position: relative;
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 30px;
                margin: 0 auto 65px;
                padding: 30px 20px;
                border-top: 1px solid rgba(210, 205, 255, 0.12);
                border-bottom: 1px solid rgba(210, 205, 255, 0.12);
            }

            .background-number-big {
                font-family: 'Cormorant Garamond', serif;
                font-size: 105px;
                font-weight: 400;
                line-height: 1;
                color: #e9d8ac;
                text-shadow: 0 0 40px rgba(235, 212, 160, 0.16);
            }

            .background-number-text {
                max-width: 210px;
            }

            .background-number-text strong {
                display: block;
                font-family: 'Cormorant Garamond', serif;
                font-size: 25px;
                font-weight: 500;
                margin-bottom: 8px;
            }

            .background-number-text span {
                display: block;
                font-size: 9px;
                line-height: 1.9;
                letter-spacing: 1.5px;
                color: rgba(225, 222, 244, 0.55);
            }


            /* STORY CARDS */

            .background-story {
                position: relative;
                margin-bottom: 25px;
                padding: 32px 38px;

                background: linear-gradient(
                    135deg,
                    rgba(255,255,255,0.045),
                    rgba(255,255,255,0.012)
                );

                border: 1px solid rgba(205, 205, 255, 0.12);
                border-radius: 5px;

                box-shadow: 0 20px 60px rgba(0,0,0,0.12);

                animation: backgroundAppear 0.9s ease both;
            }

            .background-story:nth-of-type(2) {
                animation-delay: 0.15s;
            }

            .background-story:nth-of-type(3) {
                animation-delay: 0.3s;
            }

            .background-story:nth-of-type(4) {
                animation-delay: 0.45s;
            }

            .background-story-label {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 22px;

                font-size: 9px;
                letter-spacing: 3px;
                color: #c9b9ef;
            }

            .background-story-label span {
                color: #e5d2a3;
                font-size: 16px;
            }

            .background-story p {
                margin: 0 0 17px;
                color: rgba(239, 236, 249, 0.78);
                font-family: 'Cormorant Garamond', serif;
                font-size: 21px;
                font-weight: 400;
                line-height: 1.8;
                letter-spacing: 0.15px;
            }

            .background-story p:last-child {
                margin-bottom: 0;
            }

            .background-story strong {
                color: #f1dfb2;
                font-weight: 600;
            }

            .background-story em {
                color: #cfc3f5;
            }


            /* QUOTE */

            .background-quote {
                text-align: center;
                padding: 65px 20px 50px;
            }

            .background-quote-star {
                color: #e9d7a9;
                font-size: 25px;
                margin-bottom: 18px;
                text-shadow: 0 0 25px rgba(230, 207, 155, 0.4);
            }

            .background-quote p {
                margin: 0;
                font-family: 'Cormorant Garamond', serif;
                font-size: clamp(27px, 5vw, 43px);
                font-style: italic;
                color: #eee4c9;
            }

            .background-quote span {
                display: block;
                margin-top: 18px;
                font-size: 9px;
                letter-spacing: 4px;
                color: rgba(225, 222, 244, 0.45);
            }


            /* FEBRUARY SECRET */

            .background-secret {
                position: relative;
                overflow: hidden;
                text-align: center;
                padding: 40px 30px;
                margin-top: 20px;

                background: rgba(120, 105, 160, 0.09);
                border: 1px solid rgba(205, 190, 245, 0.18);
                border-radius: 5px;
            }

            .background-secret-icon {
                font-size: 26px;
                margin-bottom: 18px;
                color: #e5d2a3;
            }

            .background-secret h3 {
                font-family: 'Cormorant Garamond', serif;
                font-size: 30px;
                font-weight: 400;
                margin: 0 0 15px;
                color: #eee6fb;
            }

            .background-secret p {
                max-width: 530px;
                margin: auto;
                font-family: 'Cormorant Garamond', serif;
                font-size: 19px;
                line-height: 1.8;
                color: rgba(231, 224, 246, 0.7);
            }

            .background-secret-date {
                display: inline-block;
                margin-top: 25px;
                padding: 10px 20px;
                border: 1px solid rgba(220, 205, 170, 0.35);
                color: #e8d7ad;
                font-size: 10px;
                letter-spacing: 3px;
            }


            /* FOOTER */

            .background-footer {
                padding-top: 55px;
                text-align: center;
            }

            .background-footer-line {
                width: 110px;
                height: 1px;
                margin: 0 auto 25px;
                background: linear-gradient(
                    90deg,
                    transparent,
                    rgba(210, 195, 155, 0.7),
                    transparent
                );
            }

            .background-footer p {
                font-family: 'Cormorant Garamond', serif;
                font-size: 19px;
                color: rgba(225, 220, 240, 0.5);
                font-style: italic;
            }

            #background-back-button {
                display: inline-block;
                margin-top: 20px;
                padding: 15px 27px;

                border: 1px solid rgba(210, 205, 245, 0.25);
                background: transparent;
                color: #e9e3f7;

                font-family: 'Inter', sans-serif;
                font-size: 9px;
                letter-spacing: 2.5px;

                cursor: pointer;
                transition: all 0.3s ease;
            }

            #background-back-button:hover {
                background: rgba(220, 215, 255, 0.09);
                border-color: rgba(220, 215, 255, 0.65);
                transform: translateY(-3px);
            }


            @keyframes backgroundAppear {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }


            /* RESPONSIVE */

            @media (max-width: 600px) {

                .background-inner {
                    width: 88%;
                    padding-top: 35px;
                }

                .background-top {
                    margin-bottom: 55px;
                }

                .background-top-label {
                    font-size: 8px;
                }

                .background-hero {
                    margin-bottom: 50px;
                }

                .background-hero h1 {
                    letter-spacing: 1px;
                }

                .background-number {
                    gap: 17px;
                    padding: 25px 10px;
                }

                .background-number-big {
                    font-size: 75px;
                }

                .background-number-text strong {
                    font-size: 21px;
                }

                .background-number-text span {
                    font-size: 8px;
                }

                .background-story {
                    padding: 25px 23px;
                }

                .background-story p {
                    font-size: 19px;
                }

                .background-secret {
                    padding: 32px 22px;
                }

                .background-secret p {
                    font-size: 18px;
                }

                .background-quote {
                    padding: 50px 10px 40px;
                }

            }

            @media (prefers-reduced-motion: reduce) {
                #background-page *,
                #background-menu-button {
                    animation: none !important;
                    transition: none !important;
                }
            }
        `;

        document.head.appendChild(style);


        /* =====================================
           CREATE HOME BUTTON
        ===================================== */

        const menuButton = document.createElement("button");

        menuButton.id = "background-menu-button";
        menuButton.type = "button";

        menuButton.innerHTML = `
            <span style="display:flex;align-items:center;">
                <span class="background-button-icon">✧</span>
                <span class="button-main-text">
                    THE STORY BEHIND IT
                </span>
            </span>

            <span class="background-button-arrow">→</span>
        `;

        // Add after Memories Explore
        memoriesButton.insertAdjacentElement("afterend", menuButton);


        /* =====================================
           CREATE BACKGROUND PAGE
        ===================================== */

        const page = document.createElement("section");

        page.id = "background-page";
        page.setAttribute("aria-label", "Background of Seventeen Stars");

        page.innerHTML = `

            <div class="background-starfield" id="background-starfield">
                <div class="background-orb background-orb-one"></div>
                <div class="background-orb background-orb-two"></div>
            </div>


            <div class="background-inner">

                <div class="background-top">

                    <div class="background-brand">
                        SEVENTEEN STARS
                    </div>

                    <div class="background-top-label">
                        A LITTLE STORY · 2026
                    </div>

                </div>


                <!-- HERO -->

                <header class="background-hero">

                    <div class="background-hero-symbol">✧</div>

                    <div class="background-eyebrow">
                        BEHIND THE MEMORIES
                    </div>

                    <h1>
                        The Story Behind<br>
                        Seventeen Stars
                    </h1>

                    <div class="background-hero-line"></div>

                    <div class="background-hero-description">
                        EVERY STAR HAS A STORY TO TELL
                    </div>

                </header>


                <!-- SEVENTEEN -->

                <div class="background-number">

                    <div class="background-number-big">
                        17
                    </div>

                    <div class="background-number-text">

                        <strong>Seventeen Souls</strong>

                        <span>
                            ONE BEGINNING.<br>
                            DIFFERENT STORIES.<br>
                            COUNTLESS MEMORIES.
                        </span>

                    </div>

                </div>


                <!-- STORY 01 -->

                <article class="background-story">

                    <div class="background-story-label">
                        <span>✧</span>
                        A SMALL BEGINNING
                    </div>

                    <p>
                        Aku sebenarnya tidak tahu harus mulai dari mana
                        untuk menceritakan project ini.
                    </p>

                    <p>
                        Sederhananya, <strong>Seventeen Stars</strong>
                        adalah sebuah website kecil yang aku buat sebagai
                        kenang-kenangan untuk teman-teman yang sudah
                        bersedia hadir dan berteman denganku selama
                        kurang lebih enam bulan ini.
                    </p>

                    <p>
                        Project ini mulai aku kerjakan sekitar akhir
                        Agustus atau awal September. Jujur, aku sendiri
                        sudah agak lupa tepatnya kapan semuanya dimulai.
                        Namun, yang jelas, project ini menjadi salah satu
                        caraku untuk mengabadikan waktu, cerita, dan
                        kenangan yang sudah kita lewati bersama.
                    </p>

                </article>


                <!-- STORY 02 -->

                <article class="background-story">

                    <div class="background-story-label">
                        <span>✧</span>
                        WHY SEVENTEEN STARS?
                    </div>

                    <p>
                        Kenapa namanya <strong>Seventeen Stars</strong>?
                    </p>

                    <p>
                        Angka <strong>Seventeen</strong> berasal dari
                        jumlah kita pada awalnya, yaitu 17 orang.
                        Sementara itu, <em>Stars</em> berarti bintang.
                        Bintang berada jauh di langit, tetapi tetap bisa
                        bersinar dan menjadi sesuatu yang indah untuk
                        dipandang.
                    </p>

                    <p>
                        Lewat nama ini, aku punya harapan sederhana:
                        semoga kita semua bisa mencapai tempat tertinggi
                        yang kita impikan, terus berkembang, dan bersinar
                        seperti bintang dengan cara kita masing-masing.
                    </p>

                </article>


                <!-- STORY 03 -->

                <article class="background-story">

                    <div class="background-story-label">
                        <span>✧</span>
                        A LITTLE NAMING STORY
                    </div>

                    <p>
                        Oh iya, ada sedikit cerita tentang konsep nama
                        yang mungkin agak lucu.
                    </p>

                    <p>
                        Awalnya aku menggunakan kata <strong>ME</strong>
                        karena ingin orang tahu bahwa ME berarti aku.
                        Namun, setelah dipikir-pikir, sepertinya akan
                        lebih tepat jika menggunakan <strong>RA</strong>,
                        yang mewakili namaku sendiri. Mungkin konsepnya
                        bisa lebih kuat kalau sejak awal aku memikirkannya
                        seperti itu.
                    </p>

                </article>


                <!-- STORY 04 -->

                <article class="background-story">

                    <div class="background-story-label">
                        <span>✧</span>
                        FOR NOW...
                    </div>

                    <p>
                        Untuk sekarang, mungkin itu saja yang bisa
                        aku ceritakan.
                    </p>

                    <p>
                        Soal kesan, pesan, dan kata-kata yang lebih
                        panjang, sengaja belum aku tuliskan di sini.
                        Aku ingin menyimpannya terlebih dahulu sampai
                        tanggal <strong>10 Februari</strong>.
                    </p>

                    <p>
                        Anggap saja bagian itu sebagai kejutan kecil
                        yang belum waktunya dibuka. :)
                    </p>

                </article>


                <!-- QUOTE -->

                <div class="background-quote">

                    <div class="background-quote-star">
                        ✦
                    </div>

                    <p>
                        "Keep shining,<br>
                        everyone."
                    </p>

                    <span>
                        17 LIGHTS · COUNTLESS MOMENTS
                    </span>

                </div>


                <!-- SECRET -->

                <div class="background-secret">

                    <div class="background-secret-icon">
                        ✧
                    </div>

                    <h3>
                        There's More to Come
                    </h3>

                    <p>
                        Some words are worth waiting for.
                        Some memories deserve their own moment.
                        And some surprises are better left unopened...
                        for now.
                    </p>

                    <div class="background-secret-date">
                        FEBRUARY 10
                    </div>

                </div>


                <!-- FOOTER -->

                <footer class="background-footer">

                    <div class="background-footer-line"></div>

                    <p>
                        Until then, keep shining.
                    </p>

                    <button
                        id="background-back-button"
                        type="button"
                    >
                        ← BACK TO HOME
                    </button>

                </footer>

            </div>
        `;

        document.body.appendChild(page);


        /* =====================================
           STAR DECORATIONS
        ===================================== */

        const starfield = document.getElementById("background-starfield");

        for (let i = 0; i < 100; i++) {

            const star = document.createElement("span");

            star.className = "background-star";

            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";

            star.style.setProperty(
                "--duration",
                (2 + Math.random() * 5) + "s"
            );

            star.style.setProperty(
                "--delay",
                (Math.random() * 5) + "s"
            );

            const size = 1 + Math.random() * 2;

            star.style.width = size + "px";
            star.style.height = size + "px";

            starfield.appendChild(star);

        }


        /* =====================================
           OPEN PAGE
        ===================================== */

        function openBackground() {

            if (typeof startMusic === "function") {
                startMusic();
            }

            homeMenu.style.display = "none";

            page.style.display = "block";

            // Trigger CSS transition
            requestAnimationFrame(() => {
                page.classList.add("active");
            });

            page.scrollTop = 0;

        }


        /* =====================================
           CLOSE PAGE
        ===================================== */

        function closeBackground() {

            page.classList.remove("active");

            setTimeout(() => {

                page.style.display = "none";

                homeMenu.style.display = "flex";

            }, 450);

        }


        /* =====================================
           EVENTS
        ===================================== */

        menuButton.addEventListener("click", (event) => {

            event.preventDefault();
            event.stopPropagation();

            openBackground();

        });


        document
            .getElementById("background-back-button")
            .addEventListener("click", (event) => {

                event.preventDefault();
                event.stopPropagation();

                closeBackground();

            });


        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape" &&
                page.classList.contains("active")
            ) {

                closeBackground();

            }

        });


        console.log("Seventeen Stars: Background page initialized.");

    }


    // Initialize after HTML is ready
    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeBackgroundPage
        );

    } else {

        initializeBackgroundPage();

    }

})();
