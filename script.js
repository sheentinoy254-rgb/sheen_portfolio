/* =====================================================
   SHEEN VINCENT TINOY
   PORTFOLIO JAVASCRIPT
===================================================== */


/* =====================================================
   PAGE LOADER
===================================================== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (!loader) {
        return;
    }

    setTimeout(function () {

        loader.classList.add("hidden");

    }, 1400);

});



/* =====================================================
   DOM READY
===================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuButton =
        document.getElementById("menuButton");

    const navMenu =
        document.getElementById("navMenu");

    const navLinks =
        document.querySelectorAll(".nav-link");


    if (menuButton && navMenu) {

        menuButton.addEventListener("click", function () {

            navMenu.classList.toggle("open");

        });

    }


    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("open");

        });

    });



    /* =================================================
       HEADER SCROLL EFFECT
    ================================================= */

    const header =
        document.getElementById("header");


    function updateHeader() {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }


    window.addEventListener(
        "scroll",
        updateHeader
    );


    updateHeader();



    /* =================================================
       REVEAL ANIMATION
    ================================================= */

    const revealElements =
        document.querySelectorAll(".reveal");


    const revealObserver =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });



    /* =================================================
       ACTIVE NAVIGATION
    ================================================= */

    const sections =
        document.querySelectorAll("main section[id]");


    const sectionObserver =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        const currentId =
                            entry.target.getAttribute("id");


                        navLinks.forEach(function (link) {

                            link.classList.remove("active");


                            if (
                                link.getAttribute("href") ===
                                "#" + currentId
                            ) {

                                link.classList.add("active");

                            }

                        });

                    }

                });

            },

            {
                rootMargin: "-30% 0px -60% 0px"
            }

        );


    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });



    /* =================================================
       COUNTER ANIMATION
    ================================================= */

    const counters =
        document.querySelectorAll("[data-counter]");


    const counterObserver =
        new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    const element =
                        entry.target;

                    const target =
                        Number(
                            element.dataset.counter
                        );

                    let current = 0;

                    const duration = 1400;

                    const startTime =
                        performance.now();


                    function animateCounter(
                        currentTime
                    ) {

                        const elapsed =
                            currentTime - startTime;

                        const progress =
                            Math.min(
                                elapsed / duration,
                                1
                            );


                        const eased =
                            1 -
                            Math.pow(
                                1 - progress,
                                3
                            );


                        current =
                            Math.floor(
                                target * eased
                            );


                        element.textContent =
                            current;


                        if (progress < 1) {

                            requestAnimationFrame(
                                animateCounter
                            );

                        } else {

                            element.textContent =
                                target;

                        }

                    }


                    requestAnimationFrame(
                        animateCounter
                    );


                    observer.unobserve(element);

                });

            },

            {
                threshold: 0.7
            }

        );


    counters.forEach(function (counter) {

        counterObserver.observe(counter);

    });



    /* =================================================
       SKILL PROGRESS
    ================================================= */

    const skillCards =
        document.querySelectorAll(".skill-card");


    const skillObserver =
        new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    const progressBars =
                        entry.target.querySelectorAll(
                            ".progress span"
                        );


                    progressBars.forEach(
                        function (bar) {

                            const width =
                                bar.style.width;

                            bar.style.width = "0";


                            setTimeout(
                                function () {

                                    bar.style.width =
                                        width;

                                },
                                150
                            );

                        }
                    );


                    observer.unobserve(
                        entry.target
                    );

                });

            },

            {
                threshold: 0.25
            }

        );


    skillCards.forEach(function (card) {

        skillObserver.observe(card);

    });



    /* =================================================
       TILT EFFECT
    ================================================= */

    const tiltCards =
        document.querySelectorAll(
            "[data-tilt]"
        );


    tiltCards.forEach(function (card) {


        card.addEventListener(
            "mousemove",
            function (event) {

                if (
                    window.innerWidth < 800
                ) {
                    return;
                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX - rect.left;


                const y =
                    event.clientY - rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    ((y - centerY) /
                        centerY) *
                    -4;


                const rotateY =
                    ((x - centerX) /
                        centerX) *
                    4;


                card.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-5px)
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.transform = "";

            }
        );

    });



    /* =================================================
       CURSOR GLOW
    ================================================= */

    const cursorGlow =
        document.getElementById(
            "cursorGlow"
        );


    if (
        cursorGlow &&
        window.matchMedia(
            "(pointer:fine)"
        ).matches
    ) {

        document.addEventListener(
            "mousemove",
            function (event) {

                cursorGlow.style.transform =
                    `
                    translate(
                        ${event.clientX}px,
                        ${event.clientY}px
                    )
                    `;

            }
        );

    }



    /* =================================================
       TYPING EFFECT
    ================================================= */

    const typingElement =
        document.getElementById(
            "typingText"
        );


    if (typingElement) {

        const messages = [

            "Creating digital experiences...",

            "Writing clean code...",

            "Building modern interfaces...",

            "Turning ideas into reality...",

            "Developing better solutions..."

        ];


        let messageIndex = 0;

        let characterIndex = 0;

        let deleting = false;


        function typeText() {

            const currentMessage =
                messages[messageIndex];


            if (!deleting) {

                characterIndex++;


                typingElement.textContent =
                    currentMessage.substring(
                        0,
                        characterIndex
                    );


                if (
                    characterIndex >=
                    currentMessage.length
                ) {

                    deleting = true;

                    setTimeout(
                        typeText,
                        1800
                    );

                    return;

                }


                setTimeout(
                    typeText,
                    45
                );


            } else {

                characterIndex--;


                typingElement.textContent =
                    currentMessage.substring(
                        0,
                        characterIndex
                    );


                if (
                    characterIndex <= 0
                ) {

                    deleting = false;

                    messageIndex =
                        (messageIndex + 1) %
                        messages.length;

                    setTimeout(
                        typeText,
                        400
                    );

                    return;

                }


                setTimeout(
                    typeText,
                    25
                );

            }

        }


        typeText();

    }



    /* =================================================
       CONTACT FORM
    ================================================= */

    const contactForm =
        document.getElementById(
            "contactForm"
        );


    const formStatus =
        document.getElementById(
            "formStatus"
        );


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    document.getElementById(
                        "name"
                    ).value.trim();


                const email =
                    document.getElementById(
                        "email"
                    ).value.trim();


                const service =
                    document.getElementById(
                        "service"
                    ).value;


                const message =
                    document.getElementById(
                        "message"
                    ).value.trim();


                if (
                    !name ||
                    !email ||
                    !service ||
                    !message
                ) {

                    formStatus.textContent =
                        "Please complete all fields.";

                    formStatus.style.color =
                        "#fca5a5";

                    return;

                }


                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (
                    !emailPattern.test(email)
                ) {

                    formStatus.textContent =
                        "Please enter a valid email address.";

                    formStatus.style.color =
                        "#fca5a5";

                    return;

                }


                formStatus.textContent =
                    "Message ready! Connect this form to a backend or email service to receive submissions.";

                formStatus.style.color =
                    "#86efac";


                contactForm.reset();

            }
        );

    }



    /* =================================================
       BACK TO TOP
    ================================================= */

    const backTop =
        document.getElementById(
            "backTop"
        );


    if (backTop) {

        window.addEventListener(
            "scroll",
            function () {

                if (
                    window.scrollY > 500
                ) {

                    backTop.classList.add(
                        "show"
                    );

                } else {

                    backTop.classList.remove(
                        "show"
                    );

                }

            }
        );


        backTop.addEventListener(
            "click",
            function () {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }



    /* =================================================
       SMOOTH ANCHOR LINKS
    ================================================= */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const targetId =
                        this.getAttribute(
                            "href"
                        );


                    if (
                        targetId === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (target) {

                        event.preventDefault();


                        target.scrollIntoView({

                            behavior: "smooth",

                            block: "start"

                        });

                    }

                }
            );

        });

});