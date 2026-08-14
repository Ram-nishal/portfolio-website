"use strict";

/* ==========================================================
   Footer Section
   Orchestrator

   Responsible for:
   - Initializing Footer Section
   - Rendering Footer Content
   - Connecting Footer Components

   Author : Ram Nishal M
   Version : 1.0.0
========================================================== */

import { createFooterContent } from "./footerContent.js";


/* ==========================================================
   Initialize Footer
========================================================== */

export function initializeFooter() {

    /* ======================================================
       Locate Footer Mount Point
    ====================================================== */

    const mount = document.querySelector(
        "#footer"
    );

    if (!mount) return;


    /* ======================================================
       Clear Existing Footer
    ====================================================== */

    mount.replaceChildren();


    /* ======================================================
       Create Footer
    ====================================================== */

    const footer = createFooterContent();

    if (!footer) return;


    /* ======================================================
       Render Footer
    ====================================================== */

    mount.appendChild(footer);

}