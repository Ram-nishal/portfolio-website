"use strict";

/* ==========================================================
   Contact Section
   Orchestrator

   Responsible for:
   - Initializing Contact Section
   - Coordinating Contact Components

   Author : Ram Nishal M
   Version : 1.0.0
========================================================== */

import { getPortfolioData } from "../../core/appState.js";

import { createContactHeader } from "./contactHeader.js";
import { createContactContent } from "./contactContent.js";

export function initializeContact() {

    /* ======================================================
       Portfolio Data
    ====================================================== */

    const data = getPortfolioData();

    if (!data) return;

    /* ======================================================
       Section
    ====================================================== */

    const section = document.querySelector(
        "#contact .section-content"
    );

    if (!section) return;

    /* ======================================================
       Clear Existing Content
    ====================================================== */

    section.replaceChildren();

    /* ======================================================
       Components
    ====================================================== */

    const header = createContactHeader();

    const content = createContactContent();

    /* ======================================================
       Assemble
    ====================================================== */

    section.append(

        header,

        content

    );

}