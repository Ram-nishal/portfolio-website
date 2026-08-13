"use strict";

/* ==========================================================
   Contact Section
   Animation

   Responsible for:
   - Contact Section Reveal
   - Staggered Content Animation

   Author : Ram Nishal M
   Version : 1.0.0
========================================================== */

export function initializeContactAnimation() {

    const elements = document.querySelectorAll(

        "#contact .contact-header, " +
        "#contact .contact-content-left, " +
        "#contact .contact-content-right"

    );

    if (!elements.length) return;

    /* ======================================================
       Initial State
    ====================================================== */

    elements.forEach(element => {

        element.classList.add(
            "contact-hidden"
        );

    });

    /* ======================================================
       Intersection Observer
    ====================================================== */

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add(
                    "contact-visible"
                );

                observer.unobserve(
                    entry.target
                );

            });

        },

        {
            threshold:0.15
        }

    );

    /* ======================================================
       Observe
    ====================================================== */

    elements.forEach(element => {

        observer.observe(element);

    });

}