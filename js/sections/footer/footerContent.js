"use strict";

/* ==========================================================
   Footer Section
   Content Component

   Responsible for:
   - Footer Identity
   - Footer Navigation
   - Social Links
   - Copyright
   - Technology Credit

   Author : Ram Nishal M
   Version : 1.0.0
========================================================== */

import { getPortfolioData } from "../../core/appState.js";


/* ==========================================================
   Create Footer Content
========================================================== */

export function createFooterContent() {

    const data = getPortfolioData();

    if (!data) return null;


    /* ======================================================
       Main Footer
    ====================================================== */

    const footer = document.createElement("footer");

    footer.className = "site-footer";


    /* ======================================================
       Footer Container
    ====================================================== */

    const container = document.createElement("div");

    container.className = "footer-container";


    /* ======================================================
       Footer Top
    ====================================================== */

    const top = document.createElement("div");

    top.className = "footer-top";


    /* ======================================================
       Brand
    ====================================================== */

    const brand = document.createElement("div");

    brand.className = "footer-brand";


    const brandTitle = document.createElement("h2");

    brandTitle.className = "footer-brand-title";

    brandTitle.textContent =
        data.personal?.shortName ||
        data.personal?.name ||
        "RNM";


    const brandDescription = document.createElement("p");

    brandDescription.className = "footer-brand-description";

    brandDescription.textContent =
        data.personal?.greeting ||
        "Building useful things with technology.";


    brand.append(

        brandTitle,

        brandDescription

    );


    /* ======================================================
       Navigation
    ====================================================== */

    const navigation = document.createElement("nav");

    navigation.className = "footer-navigation";

    navigation.setAttribute(
        "aria-label",
        "Footer navigation"
    );


    const navigationTitle = document.createElement("h3");

    navigationTitle.className = "footer-navigation-title";

    navigationTitle.textContent = "Navigation";


    const navigationList = document.createElement("ul");

    navigationList.className = "footer-navigation-list";


    const navigationItems =
        data.navigation?.items || [];


    navigationItems.forEach(item => {

        if (!item.id || !item.label) return;


        const listItem = document.createElement("li");

        const link = document.createElement("a");

        link.className = "footer-navigation-link";

        link.href = `#${item.id}`;

        link.textContent = item.label;


        listItem.appendChild(link);

        navigationList.appendChild(listItem);

    });


    navigation.append(

        navigationTitle,

        navigationList

    );


    /* ======================================================
       Social Links
    ====================================================== */

    const social = document.createElement("div");

    social.className = "footer-social";


    const socialTitle = document.createElement("h3");

    socialTitle.className = "footer-social-title";

    socialTitle.textContent = "Connect";


    const socialList = document.createElement("ul");

    socialList.className = "footer-social-list";


    const socialData = data.social || {};


    const socialPlatforms = [

        {
            key: "github",
            label: "GitHub"
        },

        {
            key: "linkedin",
            label: "LinkedIn"
        },

        {
            key: "leetcode",
            label: "LeetCode"
        },

        {
            key: "hackerrank",
            label: "HackerRank"
        },

        {
            key: "instagram",
            label: "Instagram"
        },

        {
            key: "x",
            label: "X"
        }

    ];


    socialPlatforms.forEach(platform => {

        const url = socialData[platform.key];

        if (!url) return;


        const listItem = document.createElement("li");

        const link = document.createElement("a");

        link.className = "footer-social-link";

        link.href = url;

        link.textContent = platform.label;

        link.target = "_blank";

        link.rel = "noopener noreferrer";


        listItem.appendChild(link);

        socialList.appendChild(listItem);

    });


    /* ======================================================
       Email
    ====================================================== */

    if (socialData.email || data.personal?.email) {

        const listItem = document.createElement("li");

        const link = document.createElement("a");

        link.className = "footer-social-link";

        const email =
            socialData.email ||
            data.personal.email;


        link.href = `mailto:${email}`;

        link.textContent = "Email";


        listItem.appendChild(link);

        socialList.appendChild(listItem);

    }


    social.append(

        socialTitle,

        socialList

    );


    /* ======================================================
       Assemble Footer Top
    ====================================================== */

    top.append(

        brand,

        navigation,

        social

    );


    /* ======================================================
       Footer Divider
    ====================================================== */

    const divider = document.createElement("div");

    divider.className = "footer-divider";


    /* ======================================================
       Footer Bottom
    ====================================================== */

    const bottom = document.createElement("div");

    bottom.className = "footer-bottom";


    /* ======================================================
       Copyright
    ====================================================== */

    const copyright = document.createElement("p");

    copyright.className = "footer-copyright";


    const currentYear = new Date().getFullYear();


    copyright.textContent =
        data.footer?.copyright ||
        `© ${currentYear} ${data.personal?.name || ""}. All rights reserved.`;


    /* ======================================================
       Made With
    ====================================================== */

    const madeWith = document.createElement("p");

    madeWith.className = "footer-made-with";

    madeWith.textContent =
        data.footer?.madeWith ||
        "Made with HTML, CSS & JavaScript";


    /* ======================================================
       Version
    ====================================================== */

    const version = document.createElement("span");

    version.className = "footer-version";

    version.textContent =
        `v${data.footer?.version || data.website?.version || "1.0.0"}`;


    bottom.append(

        copyright,

        madeWith,

        version

    );


    /* ======================================================
       Assemble Footer
    ====================================================== */

    container.append(

        top,

        divider,

        bottom

    );


    footer.appendChild(container);


    return footer;

}