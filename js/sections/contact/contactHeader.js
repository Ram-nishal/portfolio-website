"use strict";

/* ==========================================================
   Contact Section
   Header Component

   Responsible for:
   - Section Title
   - Section Subtitle
   - Section Description

   Author : Ram Nishal M
   Version : 1.0.0
========================================================== */

import { getPortfolioData } from "../../core/appState.js";

export function createContactHeader() {

    /* ======================================================
       Portfolio Data
    ====================================================== */

    const data = getPortfolioData();

    if (!data || !data.contact) return null;

    const section = data.contact;

    /* ======================================================
       Header
    ====================================================== */

    const header = document.createElement("div");

    header.className = "contact-header";

    /* ======================================================
       Title
    ====================================================== */

    const title = document.createElement("span");

    title.className = "contact-title";

    title.textContent = section.title || "Get In Touch";

    /* ======================================================
       Subtitle
    ====================================================== */

    if (section.subtitle) {

        const subtitle = document.createElement("h2");

        subtitle.className = "contact-subtitle";

        subtitle.textContent = section.subtitle;

        header.appendChild(subtitle);

    }

    /* ======================================================
       Description
    ====================================================== */

    if (section.description) {

        const description = document.createElement("p");

        description.className = "contact-description";

        description.textContent = section.description;

        header.appendChild(description);

    }

    /* ======================================================
       Assemble
    ====================================================== */

    header.prepend(title);

    return header;

}