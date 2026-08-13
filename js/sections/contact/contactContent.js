"use strict";

/* ==========================================================
   Contact Section
   Content Component

   Responsible for:
   - Contact Message
   - Email
   - Phone
   - Location
   - Social Links

   Data Sources:
   - contact
   - personal
   - social

   Author : Ram Nishal M
   Version : 1.0.0
========================================================== */

import { getPortfolioData } from "../../core/appState.js";

export function createContactContent() {

    /* ======================================================
       Portfolio Data
    ====================================================== */

    const data = getPortfolioData();

    if (!data) return null;

    const contact = data.contact || {};
    const personal = data.personal || {};
    const social = data.social || {};

    /* ======================================================
       Main Content
    ====================================================== */

    const content = document.createElement("div");

    content.className = "contact-content";

    /* ======================================================
       LEFT SIDE
    ====================================================== */

    const left = document.createElement("div");

    left.className = "contact-content-left";

    /* ======================================================
       Heading
    ====================================================== */

    if (contact.heading) {

        const heading = document.createElement("h3");

        heading.className = "contact-content-title";

        heading.textContent = contact.heading;

        left.appendChild(heading);

    }

    /* ======================================================
       Message
    ====================================================== */

    if (contact.message) {

        const message = document.createElement("p");

        message.className = "contact-content-description";

        message.textContent = contact.message;

        left.appendChild(message);

    }

    /* ======================================================
       Social Links
    ====================================================== */

    const socials = document.createElement("div");

    socials.className = "contact-socials";

    /* ======================================================
       Social Platform Labels
    ====================================================== */

    const socialLabels = {

        github: "GitHub",

        linkedin: "LinkedIn",

        leetcode: "LeetCode",

        hackerrank: "HackerRank",

        email: "Email",

        instagram: "Instagram",

        x: "X"

    };

    /* ======================================================
       Create Social Links
    ====================================================== */

    Object.entries(socialLabels).forEach(

        ([key, label]) => {

            const url = social[key];

            if (!url) return;

            const link = document.createElement("a");

            link.className = "contact-social-link";

            link.href = url;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.textContent = label;

            socials.appendChild(link);

        }

    );

    if (socials.children.length) {

        left.appendChild(socials);

    }

    /* ======================================================
       RIGHT SIDE
    ====================================================== */

    const right = document.createElement("div");

    right.className = "contact-content-right";

    /* ======================================================
       Information Container
    ====================================================== */

    const information = document.createElement("div");

    information.className = "contact-information";

    /* ======================================================
       Helper
    ====================================================== */

    function createInformationItem(
        label,
        value,
        href = null
    ) {

        if (!value) return null;

        const item = document.createElement("div");

        item.className = "contact-information-item";

        /* ----------------------------------------------
           Label
        ---------------------------------------------- */

        const labelElement = document.createElement("span");

        labelElement.className =
            "contact-information-label";

        labelElement.textContent = label;

        /* ----------------------------------------------
           Value
        ---------------------------------------------- */

        let valueElement;

        if (href) {

            valueElement = document.createElement("a");

            valueElement.href = href;

            valueElement.target = "_blank";

            valueElement.rel =
                "noopener noreferrer";

        }

        else {

            valueElement =
                document.createElement("span");

        }

        valueElement.className =
            "contact-information-value";

        valueElement.textContent = value;

        /* ----------------------------------------------
           Assemble
        ---------------------------------------------- */

        item.append(

            labelElement,

            valueElement

        );

        return item;

    }

    /* ======================================================
       Email
    ====================================================== */

    const emailItem = createInformationItem(

        "Email",

        personal.email,

        `mailto:${personal.email}`

    );

    if (emailItem) {

        information.appendChild(emailItem);

    }

    /* ======================================================
       Phone
    ====================================================== */

    const phoneItem = createInformationItem(

        "Phone",

        personal.phone,

        `tel:${personal.phone}`

    );

    if (phoneItem) {

        information.appendChild(phoneItem);

    }

    /* ======================================================
       Location
    ====================================================== */

    const locationItem = createInformationItem(

        "Location",

        personal.location

    );

    if (locationItem) {

        information.appendChild(locationItem);

    }

    /* ======================================================
       Availability
    ====================================================== */

    if (personal.availability) {

        const availabilityItem =
            createInformationItem(

                "Availability",

                personal.availability

            );

        if (availabilityItem) {

            information.appendChild(
                availabilityItem
            );

        }

    }

    /* ======================================================
       Assemble
    ====================================================== */

    right.appendChild(information);

    content.append(

        left,

        right

    );

    return content;

}