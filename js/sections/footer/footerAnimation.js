"use strict";

/* ==========================================================
   Footer Section
   Animation

   Responsible for:
   - Footer Reveal Animation
   - Respecting Reduced Motion
   - Using IntersectionObserver

   Author : Ram Nishal M
   Version : 1.0.0
========================================================== */


/* ==========================================================
   Initialize Footer Animation
========================================================== */

export function initializeFooterAnimation() {

    const footer = document.querySelector(
        ".site-footer"
    );

    if (!footer) return;


    /* ======================================================
       Reduced Motion
    ====================================================== */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (reducedMotion) {

        footer.classList.add(
            "footer-visible"
        );

        return;

    }


    /* ======================================================
       Initial State
    ====================================================== */

    footer.classList.add(
        "footer-hidden"
    );


    /* ======================================================
       Intersection Observer
    ====================================================== */

    const observer =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;


                    entry.target.classList.remove(
                        "footer-hidden"
                    );


                    entry.target.classList.add(
                        "footer-visible"
                    );


                    observer.unobserve(
                        entry.target
                    );

                });

            },

            {
                threshold: 0.15
            }

        );


    observer.observe(footer);

}