"use strict";

/* ==========================================================
   Theme
========================================================== */

import { initializeTheme } from "../theme/themeManager.js";

import {
    initializeThemeToggle
} from "../theme/themeToggle.js";


/* ==========================================================
   Application State
========================================================== */

import {
    setPortfolioData,
    setLoaded,
    setLoading
} from "./appState.js";


/* ==========================================================
   Navigation
========================================================== */

import { initializeNavbar } from "../navigation/navbar.js";

import {
    initializeSmoothScroll
} from "../navigation/smoothScroll.js";

import {
    initializeActiveSection
} from "../navigation/activeSection.js";

import {
    initializeNavbarScroll
} from "../navigation/navbarScroll.js";


/* ==========================================================
   Data
========================================================== */

import {
    loadPortfolio
} from "../data/loader.js";


/* ==========================================================
   Hero
========================================================== */

import {
    initializeHero
} from "../sections/hero/hero.js";


/* ==========================================================
   About
========================================================== */

import {
    initializeAbout
} from "../sections/about/about.js";


/* ==========================================================
   Skills
========================================================== */

import {
    initializeSkills
} from "../sections/skills/skills.js";

import {
    initializeSkillsAnimation
} from "../sections/skills/skillsAnimation.js";


/* ==========================================================
   Projects
========================================================== */

import {
    initializeProjects
} from "../sections/projects/projects.js";

import {
    initializeProjectsAnimation
} from "../sections/projects/projectsAnimation.js";


/* ==========================================================
   Experience
========================================================== */

import {
    initializeExperience
} from "../sections/experience/experience.js";

import {
    initializeExperienceAnimation
} from "../sections/experience/experienceAnimation.js";


/* ==========================================================
   Education
========================================================== */

import {
    initializeEducation
} from "../sections/education/education.js";

import {
    initializeEducationAnimation
} from "../sections/education/educationAnimation.js";


/* ==========================================================
   Certifications
========================================================== */

import {
    initializeCertifications
} from "../sections/certifications/certifications.js";

import {
    initializeCertificationAnimation
} from "../sections/certifications/certificationAnimation.js";


/* ==========================================================
   Contact
========================================================== */

import {
    initializeContact
} from "../sections/contact/contact.js";

import {
    initializeContactAnimation
} from "../sections/contact/contactAnimation.js";


/* ==========================================================
   Footer
========================================================== */

import {
    initializeFooter
} from "../sections/footer/footer.js";

import {
    initializeFooterAnimation
} from "../sections/footer/footerAnimation.js";


/* ==========================================================
   Portfolio Website

   Main Application

   Responsible for:
   - Loading Portfolio Data
   - Initializing Global Systems
   - Initializing Navigation
   - Initializing Sections
   - Initializing Animations
   - Initializing Footer

   Author : Ram Nishal M
========================================================== */


/* ==========================================================
   Initialize Application
========================================================== */

async function initializeApplication() {

    try {

        /* ==================================================
           Loading State
        =================================================== */

        setLoading(true);


        /* ==================================================
           Load Portfolio Data
        =================================================== */

        const portfolio = await loadPortfolio();

        setPortfolioData(portfolio);


        /* ==================================================
           Global Theme
        =================================================== */

        initializeTheme();

        initializeThemeToggle();


        /* ==================================================
           Navigation
        =================================================== */

        initializeNavbar();

        initializeSmoothScroll();

        initializeActiveSection();

        // initializeNavbarScroll();


        /* ==================================================
           Hero
        =================================================== */

        initializeHero();


        /* ==================================================
           About
        =================================================== */

        initializeAbout();


        /* ==================================================
           Skills
        =================================================== */

        initializeSkills();

        initializeSkillsAnimation();


        /* ==================================================
           Projects
        =================================================== */

        initializeProjects();

        initializeProjectsAnimation();


        /* ==================================================
           Experience
        =================================================== */

        initializeExperience();

        initializeExperienceAnimation();


        /* ==================================================
           Education
        =================================================== */

        initializeEducation();

        initializeEducationAnimation();


        /* ==================================================
           Certifications
        =================================================== */

        initializeCertifications();

        initializeCertificationAnimation();


        /* ==================================================
           Contact
        =================================================== */

        initializeContact();

        initializeContactAnimation();


        /* ==================================================
           Footer
        ================================================== */

        initializeFooter();

        initializeFooterAnimation();


        /* ==================================================
           Application Loaded
        ================================================== */

        setLoaded(true);

        setLoading(false);


        /* ==================================================
           Debug Information
        ================================================== */

        console.log("Portfolio Loaded");

        console.log(portfolio);


    }

    catch (error) {

        console.error(
            "Portfolio initialization failed:",
            error
        );

        setLoading(false);

    }

}


/* ==========================================================
   DOM Ready
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    initializeApplication

);