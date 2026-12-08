(function () {
  "use strict";

  const STORAGE_KEY = "uconn_eng_portfolio_v1";
  const THEME_KEY = "uconn_eng_theme_v1";

  const OLD_DUMMY_PROJECT_TITLES = new Set([
    "Formula SAE Carbon-Aluminum Rear Upright & Hub Assembly",
    "Automated Wind Turbine Blade Pitch Test Rig",
    "4-Layer Telemetry & BMS Sensor Node PCB",
    "Wearable Ankle Exoskeleton Torque Estimator"
  ]);

  function getResumeSkillsDefaults() {
    return {
      cadFea: ["SolidWorks", "Onshape", "Ansys"],
      toolsHardware: [
        "Circuit Soldering",
        "Component-Level Electronics Repair",
        "Power Tools",
        "Hardware Repair"
      ],
      softOffice: [
        "Professional environment (Hills of Herat & UConn IT-SLE)",
        "Microsoft Teams",
        "Microsoft",
        "Outlook",
        "Teamwork",
        "Communication"
      ]
    };
  }

  function getResumeClassesDefaults() {
    return [
      "Physics I (Mechanics)",
      "Physics II (E & M)",
      "Calc I",
      "Calc II",
      "Programming for Engineers"
    ];
  }

  function getResumeClubsDefaults() {
    return [
      {
        id: "club-fsae",
        org: "Formula SAE",
        role: "EV Powertrain Team Member",
        location: "Storrs, CT",
        dates: "September 2026 – PRESENT",
        bullets: [
          {
            text: "Utilize SolidWorks to design 3D printed encasings and structures for EV Electrical.",
            sub: [
              "ST-Link Encasing and Lid",
              "LV-Bridge for Accumulator (carries LV cables over HV)"
            ]
          },
          {
            text: "Designed potential motor mount for weight saving and higher structural integrity",
            sub: [
              "Utilized SolidWorks to design motor mount",
              "Utilized Ansys to test stress on motor mount using calculated force and torque values"
            ]
          },
          {
            text: "Work with fellow team members to provide maintenance for EV Powertrain",
            sub: [
              "Disassembled sprocket and chain to take measurements for new sprocket adapter",
              "Disassembled CV axle to regrease CV joint"
            ]
          }
        ]
      }
    ];
  }

  function getResumeWorkDefaults() {
    return [
      {
        id: "work-uconn-it",
        org: "UConn IT – SLE",
        role: "Customer Support Analyst",
        category: "Engineering & Technical",
        location: "Storrs, CT",
        dates: "September 2026 – PRESENT",
        bullets: [
          {
            text: "Troubleshoot hardware and software support tickets across 26 university departments via phone, email, and in-person support (contributing to a team queue of ~150 tickets/week).",
            sub: [
              "Diagnose and resolve issues regarding end-user devices, monitors, peripherals, printers, scanners, and software applications.",
              "Coordinate with customers and department staff via email and phone to follow up on tickets and verify post-deployment setup.",
              "Assist with organizing and deploying computers and hardware within an environment of 4,000+ Windows devices, alongside Apple, Xerox, and Epson equipment."
            ]
          }
        ]
      },
      {
        id: "work-hills",
        org: "Hills of Herat",
        role: "Waiter/Server",
        category: "Work Experience",
        location: "Martinsville, NJ",
        dates: "May 2026 – PRESENT",
        bullets: [
          {
            text: "Communicated menu options and dietary requirements clearly to kitchen staff to ensure satisfactory service for customers",
            sub: []
          }
        ]
      },
      {
        id: "work-bridgewater",
        org: "Bridgewater Sports Arena",
        role: "Skate Guard",
        category: "Work Experience",
        location: "Bridgewater, NJ",
        dates: "September 2023 – June 2026",
        bullets: [
          {
            text: "Enforced facility safety protocols while providing customer service to 100+ ice skaters to maintain safe and satisfactory environment.",
            sub: []
          }
        ]
      }
    ];
  }

  function getResumeProjectsDefaults() {
    return [
      {
        id: "proj-fsae-encasings",
        title: "EV Electrical 3D-Printed Encasings & Accumulator LV-Bridge",
        sectionId: "",
        folderId: "",
        status: "In Progress",
        course: "Formula SAE",
        term: "September 2026 – PRESENT",
        role: "EV Powertrain Team Member",
        diagram: "circuit",
        imageData: "",
        summary:
          "Utilized SolidWorks to design 3D printed encasings and structures for EV Electrical, including an ST-Link Encasing and Lid and an LV-Bridge for the Accumulator carrying LV cables over HV.",
        specs: ["ST-Link Encasing and Lid", "LV-Bridge for Accumulator", "3D Printed"],
        skills: ["SolidWorks"],
        repoUrl: "",
        reportUrl: ""
      },
      {
        id: "proj-fsae-motormount",
        title: "EV Powertrain Motor Mount Design & Ansys Stress Analysis",
        sectionId: "",
        folderId: "",
        status: "In Progress",
        course: "Formula SAE",
        term: "September 2026 – PRESENT",
        role: "EV Powertrain Team Member",
        diagram: "mechanical",
        imageData: "",
        summary:
          "Designed a potential motor mount for weight saving and higher structural integrity in SolidWorks, and utilized Ansys to test stress on the motor mount using calculated force and torque values.",
        specs: ["Weight Saving Design", "Higher Structural Integrity", "Calculated Force & Torque"],
        skills: ["SolidWorks", "Ansys"],
        repoUrl: "",
        reportUrl: ""
      },
      {
        id: "proj-fsae-maintenance",
        title: "EV Powertrain Drivetrain Maintenance & Sprocket Adapter Prep",
        sectionId: "",
        folderId: "",
        status: "In Progress",
        course: "Formula SAE",
        term: "September 2026 – PRESENT",
        role: "EV Powertrain Team Member",
        diagram: "mechanical",
        imageData: "",
        summary:
          "Worked with fellow team members to provide maintenance for EV Powertrain, including disassembling sprocket and chain to take measurements for a new sprocket adapter and disassembling the CV axle to regrease the CV joint.",
        specs: ["Sprocket & Chain Measurements", "CV Axle & Joint Regreasing"],
        skills: ["Power Tools", "Hardware Repair"],
        repoUrl: "",
        reportUrl: ""
      }
    ];
  }

  function getEmbeddedDefaultData() {
    try {
      const el = document.getElementById("portfolio-default-data");
      if (el && el.textContent.trim()) {
        return JSON.parse(el.textContent);
      }
    } catch (e) {
      // Fallback to inline defaults below
    }
    return null;
  }

  function createSeedState(preserveLinks) {
    const prev = preserveLinks || {};
    const embedded = getEmbeddedDefaultData();
    if (embedded) {
      const cloned = JSON.parse(JSON.stringify(embedded));
      return {
        resumeMigrated: true,
        v3Migrated: true,
        profile: {
          name: cloned.profile?.name || "Adam Anshasi",
          major: cloned.profile?.major || "B.S. Mechanical Engineering",
          grad: cloned.profile?.grad || "May 2030 · Storrs, CT",
          honors: cloned.profile?.honors || "Green Brook, NJ · (908) 636-1964",
          bio: cloned.profile?.bio || "",
          email: cloned.profile?.email || "zij25005@uconn.edu",
          github: prev.github || cloned.profile?.github || "",
          linkedin: prev.linkedin || cloned.profile?.linkedin || ""
        },
        projectSections: Array.isArray(cloned.projectSections) ? cloned.projectSections : [],
        projectFolders: Array.isArray(cloned.projectFolders) ? cloned.projectFolders : [],
        projects: Array.isArray(cloned.projects) ? cloned.projects : getResumeProjectsDefaults(),
        resumeSkills: cloned.resumeSkills || getResumeSkillsDefaults(),
        classes: Array.isArray(cloned.classes) ? cloned.classes : getResumeClassesDefaults(),
        clubs: Array.isArray(cloned.clubs) ? cloned.clubs : getResumeClubsDefaults(),
        workExperience: Array.isArray(cloned.workExperience) ? cloned.workExperience : getResumeWorkDefaults()
      };
    }
    return {
      resumeMigrated: true,
      v3Migrated: true,
      profile: {
        name: "Adam Anshasi",
        major: "B.S. Mechanical Engineering",
        grad: "May 2030 · Storrs, CT",
        honors: "Green Brook, NJ · (908) 636-1964",
        bio: "Bachelor of Science, Mechanical Engineering student at the University of Connecticut (May 2030). EV Powertrain Team Member at Formula SAE and Customer Support Analyst at UConn IT – SLE.",
        email: "zij25005@uconn.edu",
        github: prev.github || "",
        linkedin: prev.linkedin || ""
      },
      projectSections: [],
      projectFolders: [],
      projects: getResumeProjectsDefaults(),
      resumeSkills: getResumeSkillsDefaults(),
      classes: getResumeClassesDefaults(),
      clubs: getResumeClubsDefaults(),
      workExperience: getResumeWorkDefaults()
    };
  }

  function createBlankState() {
    return {
      resumeMigrated: true,
      v3Migrated: true,
      profile: {
        name: "Adam Anshasi",
        major: "B.S. Mechanical Engineering",
        grad: "May 2030 · Storrs, CT",
        honors: "",
        bio: "",
        email: "zij25005@uconn.edu",
        github: "",
        linkedin: ""
      },
      projectSections: [],
      projectFolders: [],
      projects: [],
      resumeSkills: { cadFea: [], toolsHardware: [], softOffice: [] },
      classes: [],
      clubs: [],
      workExperience: []
    };
  }

  // State Management
  const IS_EDITOR = document.body?.dataset?.appMode === "editor";
  let state = loadState();
  let visitorMode = !IS_EDITOR;
  let activeSectionId = "All";
  let activeFolderId = "All";
  let activeWorkFilter = "All";
  let currentDetailProjectId = null;

  function loadState() {
    if (!IS_EDITOR) {
      return createSeedState();
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      const seedProfile = createSeedState().profile;
      const savedProfile = parsed.profile || {};

      // Preserve user edits (name, email, specific LinkedIn link, GitHub, etc.)
      const mergedProfile = { ...seedProfile, ...savedProfile };
      if (!savedProfile.name || savedProfile.name === "Alex Evans") {
        mergedProfile.name = seedProfile.name;
      }
      if (!savedProfile.email || savedProfile.email === "alex.evans@uconn.edu") {
        mergedProfile.email = seedProfile.email;
      }
      if (!savedProfile.grad || savedProfile.grad === "Class of 2027 · Storrs, CT") {
        mergedProfile.grad = seedProfile.grad;
      }
      if (!savedProfile.honors || savedProfile.honors === "Dean's List · GPA 3.82") {
        mergedProfile.honors = seedProfile.honors;
      }
      if (
        !savedProfile.bio ||
        savedProfile.bio.startsWith("UConn undergraduate engineer focused on electromechanical systems")
      ) {
        mergedProfile.bio = seedProfile.bio;
      }
      if (savedProfile.github === "https://github.com") {
        mergedProfile.github = "";
      }
      if (savedProfile.linkedin === "https://linkedin.com") {
        mergedProfile.linkedin = "";
      }

      let projects = Array.isArray(parsed.projects) ? parsed.projects : [];
      if (!parsed.resumeMigrated) {
        const customProjects = projects.filter((p) => !OLD_DUMMY_PROJECT_TITLES.has(p.title));
        projects = customProjects.length ? customProjects : getResumeProjectsDefaults();
      }

      projects = projects.map((p) => ({
        ...p,
        sectionId: p.sectionId || "",
        folderId: p.folderId || ""
      }));

      let workExperience = Array.isArray(parsed.workExperience)
        ? parsed.workExperience
        : getResumeWorkDefaults();
      let clubs = Array.isArray(parsed.clubs) ? parsed.clubs : null;

      if (!parsed.v3Migrated || !clubs) {
        const fsaeInWork = workExperience.filter(
          (w) => w.id === "work-fsae" || (w.org && w.org.trim().toLowerCase() === "formula sae")
        );
        workExperience = workExperience.filter(
          (w) => w.id !== "work-fsae" && (!w.org || w.org.trim().toLowerCase() !== "formula sae")
        );
        if (clubs && clubs.length) {
          // Keep existing clubs
        } else if (fsaeInWork.length) {
          clubs = fsaeInWork.map((w) => ({
            id: w.id === "work-fsae" ? "club-fsae" : w.id,
            org: w.org,
            role: w.role,
            location: w.location,
            dates: w.dates,
            bullets: w.bullets || []
          }));
        } else {
          clubs = getResumeClubsDefaults();
        }
      }

      const migrated = {
        resumeMigrated: true,
        v3Migrated: true,
        profile: mergedProfile,
        projectSections: Array.isArray(parsed.projectSections) ? parsed.projectSections : [],
        projectFolders: Array.isArray(parsed.projectFolders) ? parsed.projectFolders : [],
        projects,
        resumeSkills: parsed.resumeSkills || getResumeSkillsDefaults(),
        classes: Array.isArray(parsed.classes) ? parsed.classes : getResumeClassesDefaults(),
        clubs,
        workExperience
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    } catch (e) {
      return createSeedState();
    }
  }

  function saveState() {
    if (!IS_EDITOR) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast("Storage quota reached — try removing large uploaded images.", true);
    }
  }

  // Utilities
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uid(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }

  function showToast(msg, isError) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.style.background = isError ? "#b91c1c" : "";
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function getBlueprintSvg(type) {
    const grid = `<defs>
      <pattern id="g-${type}" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="#071940"/>
    <rect width="100%" height="100%" fill="url(#g-${type})"/>`;

    const graphics = {
      mechanical: `
        <circle cx="130" cy="80" r="44" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="130" cy="80" r="24" fill="none" stroke="#ffffff" stroke-width="2.2"/>
        <circle cx="130" cy="80" r="7" fill="#e4002b"/>
        <path d="M174 80 H270 M220 42 L290 42 L310 80 L290 118 L220 118 Z" fill="none" stroke="#93c5fd" stroke-width="2"/>
        <line x1="65" y1="80" x2="195" y2="80" stroke="rgba(255,255,255,0.35)" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="18" y="138" fill="#93c5fd" font-family="monospace" font-size="10">SOLIDWORKS // ANSYS FEA</text>`,
      circuit: `
        <rect x="115" y="38" width="130" height="76" rx="6" fill="rgba(29,78,216,0.2)" stroke="#60a5fa" stroke-width="2"/>
        <path d="M60 56 H115 M60 76 H115 M60 96 H115 M245 56 H300 M245 76 H300 M245 96 H300" stroke="#93c5fd" stroke-width="2"/>
        <circle cx="60" cy="56" r="3" fill="#e4002b"/>
        <circle cx="300" cy="76" r="3" fill="#e4002b"/>
        <rect x="145" y="56" width="70" height="40" rx="3" fill="none" stroke="#ffffff" stroke-width="1.5"/>
        <text x="155" y="80" fill="#ffffff" font-family="monospace" font-size="10">EV LV/HV</text>
        <text x="18" y="138" fill="#93c5fd" font-family="monospace" font-size="10">EV ELECTRICAL // ENCASING</text>`,
      aero: `
        <path d="M40 50 Q160 35 320 62" fill="none" stroke="#60a5fa" stroke-width="2"/>
        <path d="M40 82 Q160 58 320 82" fill="none" stroke="#ffffff" stroke-width="2.2"/>
        <path d="M40 112 Q160 118 320 102" fill="none" stroke="#60a5fa" stroke-width="2"/>
        <path d="M110 80 C140 62, 220 68, 255 82 C220 92, 140 94, 110 80 Z" fill="rgba(228,0,43,0.28)" stroke="#e4002b" stroke-width="2"/>
        <text x="18" y="138" fill="#93c5fd" font-family="monospace" font-size="10">FLUID // SIMULATION</text>`,
      software: `
        <rect x="52" y="42" width="74" height="32" rx="4" fill="none" stroke="#60a5fa" stroke-width="2"/>
        <rect x="152" y="42" width="74" height="32" rx="4" fill="rgba(228,0,43,0.2)" stroke="#e4002b" stroke-width="2"/>
        <rect x="252" y="42" width="74" height="32" rx="4" fill="none" stroke="#ffffff" stroke-width="2"/>
        <path d="M126 58 H152 M226 58 H252 M189 74 V102 H89 V74" fill="none" stroke="#93c5fd" stroke-width="1.8"/>
        <text x="18" y="138" fill="#93c5fd" font-family="monospace" font-size="10">SYSTEMS // ARCHITECTURE</text>`,
      bio: `
        <path d="M40 85 H110 L125 52 L142 108 L158 38 L174 98 L188 85 H320" fill="none" stroke="#ffffff" stroke-width="2.2"/>
        <circle cx="158" cy="38" r="4" fill="#e4002b"/>
        <circle cx="245" cy="85" r="26" fill="none" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="18" y="138" fill="#93c5fd" font-family="monospace" font-size="10">BIOMECH // MESH</text>`
    };

    return `<svg viewBox="0 0 360 152" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${grid}${graphics[type] || graphics.mechanical}</svg>`;
  }

  function getSectionName(sectionId) {
    if (!sectionId) return "";
    const sec = (state.projectSections || []).find((s) => s.id === sectionId);
    return sec ? sec.name : "";
  }

  function getFolderName(folderId) {
    if (!folderId) return "";
    const fld = (state.projectFolders || []).find((f) => f.id === folderId);
    return fld ? fld.name : "";
  }

  function getProjectLocationLabel(project) {
    const sec = getSectionName(project.sectionId);
    const fld = getFolderName(project.folderId);
    if (sec && fld) return `${sec} / ${fld}`;
    if (sec) return sec;
    return "";
  }

  // Rendering
  function renderAll() {
    renderProfile();
    renderTelemetry();
    renderSectionsBar();
    renderSectionBrowser();
    renderProjects();
    renderResumeSkills();
    renderClasses();
    renderClubs();
    renderWorkExperience();
  }

  function renderProfile() {
    const p = state.profile;
    const initials = (p.name || "AA")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");

    document.getElementById("profile-initials").textContent = initials || "AA";
    document.getElementById("profile-name").textContent = p.name || "Adam Anshasi";
    document.getElementById("profile-headline").textContent = [p.major, p.grad].filter(Boolean).join(" · ");
    document.getElementById("profile-bio").textContent = p.bio || "";
    document.getElementById("profile-honors").textContent = p.honors || "University of Connecticut";

    const linksEl = document.getElementById("profile-links");
    const links = [];
    if (p.email) {
      links.push(`<a class="profile-link-chip" href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>`);
    }
    if (p.github) {
      links.push(`<a class="profile-link-chip" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a>`);
    }
    if (p.linkedin) {
      links.push(`<a class="profile-link-chip" href="${escapeHtml(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn &nearr;</a>`);
    }
    linksEl.innerHTML = links.join("");
  }

  function renderTelemetry() {
    const totalProjects = state.projects.length;
    const sk = state.resumeSkills || { cadFea: [], toolsHardware: [], softOffice: [] };
    const skillsCount = (sk.cadFea?.length || 0) + (sk.toolsHardware?.length || 0) + (sk.softOffice?.length || 0);
    const classesCount = (state.classes || []).length;
    const workAndClubCount = (state.workExperience || []).length + (state.clubs || []).length;

    document.getElementById("stat-projects").textContent = totalProjects;
    document.getElementById("stat-skills-count").textContent = skillsCount;
    document.getElementById("stat-classes-count").textContent = classesCount;
    document.getElementById("stat-work-count").textContent = workAndClubCount;
  }

  function renderSectionsBar() {
    const bar = document.getElementById("sections-bar");
    const sections = state.projectSections || [];

    if (activeSectionId !== "All" && !sections.some((s) => s.id === activeSectionId)) {
      activeSectionId = "All";
      activeFolderId = "All";
    }

    const pills = [
      `<button class="section-pill ${activeSectionId === "All" ? "active" : ""}" data-section-id="All" type="button">
        All Projects <span class="section-pill-count">${state.projects.length}</span>
      </button>`
    ];

    sections.forEach((sec) => {
      const count = state.projects.filter((p) => p.sectionId === sec.id).length;
      pills.push(
        `<button class="section-pill ${activeSectionId === sec.id ? "active" : ""}" data-section-id="${escapeHtml(sec.id)}" type="button">
          ${escapeHtml(sec.name)} <span class="section-pill-count">${count}</span>
        </button>`
      );
    });

    bar.innerHTML = pills.join("");

    bar.querySelectorAll(".section-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeSectionId = pill.dataset.sectionId;
        activeFolderId = "All";
        renderSectionsBar();
        renderSectionBrowser();
        renderProjects();
      });
    });
  }

  function renderSectionBrowser() {
    const browser = document.getElementById("section-browser");
    if (activeSectionId === "All") {
      browser.classList.add("hidden");
      return;
    }

    const sec = (state.projectSections || []).find((s) => s.id === activeSectionId);
    if (!sec) {
      browser.classList.add("hidden");
      return;
    }

    browser.classList.remove("hidden");

    const folders = (state.projectFolders || []).filter((f) => f.sectionId === sec.id);
    if (activeFolderId !== "All" && !folders.some((f) => f.id === activeFolderId)) {
      activeFolderId = "All";
    }

    const activeFld = folders.find((f) => f.id === activeFolderId);

    const bc = document.getElementById("section-breadcrumb");
    bc.innerHTML = `
      <button class="breadcrumb-btn" id="bc-all" type="button">All Projects</button>
      <span>/</span>
      ${
        activeFld
          ? `<button class="breadcrumb-btn" id="bc-sec" type="button">${escapeHtml(sec.name)}</button>
             <span>/</span>
             <span class="breadcrumb-current">${escapeHtml(activeFld.name)}</span>`
          : `<span class="breadcrumb-current">${escapeHtml(sec.name)}</span>`
      }
    `;

    document.getElementById("bc-all").addEventListener("click", () => {
      activeSectionId = "All";
      activeFolderId = "All";
      renderSectionsBar();
      renderSectionBrowser();
      renderProjects();
    });

    const bcSec = document.getElementById("bc-sec");
    if (bcSec) {
      bcSec.addEventListener("click", () => {
        activeFolderId = "All";
        renderSectionBrowser();
        renderProjects();
      });
    }

    const foldersGrid = document.getElementById("folders-grid");
    const headEl = browser.querySelector(".section-browser-head");

    if (!folders.length) {
      foldersGrid.className = "folders-grid edit-only";
      foldersGrid.innerHTML = `<p class="muted-text edit-only" style="margin:0;font-size:0.84rem;">No folders in "${escapeHtml(sec.name)}" yet. Click <strong>+ New Folder</strong> to organize projects inside this section.</p>`;
      headEl.style.marginBottom = visitorMode ? "0" : "12px";
      return;
    }

    foldersGrid.className = "folders-grid";
    headEl.style.marginBottom = "12px";

    const folderIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;

    foldersGrid.innerHTML = folders
      .map((f) => {
        const count = state.projects.filter((p) => p.sectionId === sec.id && p.folderId === f.id).length;
        const isActive = activeFolderId === f.id;
        return `
          <div class="folder-card ${isActive ? "active" : ""}" data-folder-id="${escapeHtml(f.id)}" tabindex="0">
            <div class="folder-card-main">
              <span class="folder-icon" aria-hidden="true">${folderIconSvg}</span>
              <div style="min-width:0;">
                <div class="folder-name" title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</div>
                <div class="folder-meta">${count} project${count === 1 ? "" : "s"}</div>
              </div>
            </div>
            <div class="folder-card-actions edit-only">
              <button class="mini-btn" data-rename-folder="${escapeHtml(f.id)}" type="button" title="Rename folder">Rename</button>
              <button class="mini-btn" data-delete-folder="${escapeHtml(f.id)}" type="button" title="Delete folder">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");

    foldersGrid.querySelectorAll(".folder-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        const fid = card.dataset.folderId;
        activeFolderId = activeFolderId === fid ? "All" : fid;
        renderSectionBrowser();
        renderProjects();
      });
    });

    foldersGrid.querySelectorAll("[data-rename-folder]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const fld = (state.projectFolders || []).find((f) => f.id === btn.dataset.renameFolder);
        if (fld) openContainerModal("folder", fld.id, fld.sectionId, fld.name);
      });
    });

    foldersGrid.querySelectorAll("[data-delete-folder]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const fid = btn.dataset.deleteFolder;
        state.projectFolders = (state.projectFolders || []).filter((f) => f.id !== fid);
        state.projects.forEach((p) => {
          if (p.folderId === fid) p.folderId = "";
        });
        if (activeFolderId === fid) activeFolderId = "All";
        saveState();
        renderAll();
        showToast("Folder deleted (projects kept in section)");
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const empty = document.getElementById("projects-empty");
    const search = document.getElementById("project-search").value.trim().toLowerCase();
    const statusFilter = document.getElementById("project-status-filter").value;

    const filtered = state.projects.filter((p) => {
      if (activeSectionId !== "All") {
        if (p.sectionId !== activeSectionId) return false;
        if (activeFolderId !== "All" && p.folderId !== activeFolderId) return false;
      }
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      if (search) {
        const hay = [
          p.title,
          p.course,
          p.role,
          p.summary,
          getSectionName(p.sectionId),
          getFolderName(p.folderId),
          ...(p.skills || []),
          ...(p.specs || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      const showAllBtn = document.getElementById("btn-empty-all-projects");
      const isFiltered = activeSectionId !== "All" || activeFolderId !== "All" || search !== "" || statusFilter !== "All";
      showAllBtn.classList.toggle("hidden", !isFiltered);
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = filtered
      .map((p) => {
        const statusCls =
          p.status === "Completed"
            ? "status-completed"
            : p.status === "In Progress"
            ? "status-progress"
            : "status-planned";

        const visualHtml = p.imageData
          ? `<img src="${escapeHtml(p.imageData)}" alt="${escapeHtml(p.title)}" />`
          : getBlueprintSvg(p.diagram || "mechanical");

        const specsHtml = (p.specs || [])
          .slice(0, 3)
          .map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`)
          .join("");

        const skillsHtml = (p.skills || [])
          .slice(0, 5)
          .map((sk) => `<span class="skill-tag">${escapeHtml(sk)}</span>`)
          .join("");

        const locLabel = getProjectLocationLabel(p);

        return `
          <article class="project-card" data-project-id="${escapeHtml(p.id)}" tabindex="0">
            <div class="project-visual">
              ${visualHtml}
              <div class="project-badge-row">
                ${locLabel ? `<span class="pill-badge">${escapeHtml(locLabel)}</span>` : `<span></span>`}
                <span class="status-pill ${statusCls}">${escapeHtml(p.status)}</span>
              </div>
            </div>
            <div class="project-body">
              <div class="project-meta">
                <span>${escapeHtml(p.course || "Engineering Project")}</span>
                <span>${escapeHtml(p.term || "")}</span>
              </div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              ${specsHtml ? `<div class="specs-strip">${specsHtml}</div>` : ""}
              ${skillsHtml ? `<div class="tags-row">${skillsHtml}</div>` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openProjectDetail(card.dataset.projectId));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectDetail(card.dataset.projectId);
        }
      });
    });
  }

  function renderResumeSkills() {
    const sk = state.resumeSkills || { cadFea: [], toolsHardware: [], softOffice: [] };
    const groups = [
      { title: "CAD & FEA Software", items: sk.cadFea || [] },
      { title: "Tools & Hardware", items: sk.toolsHardware || [] },
      { title: "Soft Skills & Office", items: sk.softOffice || [] }
    ];

    const container = document.getElementById("resume-skills-grid");
    container.innerHTML = groups
      .map(
        (g) => `
      <div class="skill-group-card">
        <h3><span class="skill-group-accent"></span>${escapeHtml(g.title)}</h3>
        <div class="skill-pills-wrap">
          ${
            g.items.length
              ? g.items.map((item) => `<span class="resume-skill-pill">${escapeHtml(item)}</span>`).join("")
              : `<span class="muted-text">No skills listed.</span>`
          }
        </div>
      </div>`
      )
      .join("");
  }

  function renderClasses() {
    const p = state.profile;
    document.getElementById("education-banner").innerHTML = `
      <div>
        <h3 class="edu-school">University of Connecticut</h3>
        <p class="edu-degree">${escapeHtml(p.major || "Bachelor of Science, Mechanical Engineering")}</p>
      </div>
      <div class="edu-meta">
        <div>${escapeHtml(p.grad || "May 2030 · Storrs, CT")}</div>
      </div>
    `;

    const classes = state.classes || [];
    const grid = document.getElementById("classes-grid");
    if (!classes.length) {
      grid.innerHTML = `<p class="muted-text">No classes listed.</p>`;
      return;
    }

    grid.innerHTML = classes
      .map(
        (cls, idx) => `
      <div class="class-card">
        <span class="class-index">${String(idx + 1).padStart(2, "0")}</span>
        <span>${escapeHtml(cls)}</span>
      </div>`
      )
      .join("");
  }

  function renderExperienceCards(containerId, items, targetType) {
    const listEl = document.getElementById(containerId);
    if (!items.length) {
      listEl.innerHTML = `<div class="empty-state"><p class="muted-text">No entries listed.</p></div>`;
      return;
    }

    listEl.innerHTML = items
      .map((w) => {
        const isEng = targetType === "club" || w.category === "Engineering & Technical";
        const badgeLabel = targetType === "club" ? "Club / Team" : w.category;
        const bulletsHtml = (w.bullets || [])
          .map((b) => {
            const subHtml =
              b.sub && b.sub.length
                ? `<ul class="work-sub-bullets">${b.sub.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
                : "";
            return `<li>${escapeHtml(b.text)}${subHtml}</li>`;
          })
          .join("");

        return `
          <article class="work-card">
            <div class="work-card-header">
              <div>
                <div class="work-org-row">
                  <h3 class="work-org">${escapeHtml(w.org)}</h3>
                  <span class="work-type-badge ${isEng ? "eng" : ""}">${escapeHtml(badgeLabel)}</span>
                </div>
                <p class="work-role">${escapeHtml(w.role)}</p>
              </div>
              <div class="work-meta-right">
                <div>${escapeHtml(w.location || "")}</div>
                <div>${escapeHtml(w.dates || "")}</div>
                <button class="mini-btn edit-only" style="margin-top:6px;" data-edit-exp="${escapeHtml(w.id)}" data-exp-target="${escapeHtml(targetType)}" type="button">Edit</button>
              </div>
            </div>
            ${bulletsHtml ? `<ul class="work-bullets">${bulletsHtml}</ul>` : ""}
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-edit-exp]").forEach((btn) => {
      btn.addEventListener("click", () => openWorkModal(btn.dataset.editExp, btn.dataset.expTarget));
    });
  }

  function renderClubs() {
    renderExperienceCards("clubs-list", state.clubs || [], "club");
  }

  function renderWorkExperience() {
    const items = (state.workExperience || []).filter((w) => {
      if (activeWorkFilter === "All") return true;
      return w.category === activeWorkFilter;
    });
    renderExperienceCards("work-list", items, "work");
  }

  // Modals & Actions
  function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
  }

  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
  }

  function populateProjectFormSectionAndFolder(selectedSectionId, selectedFolderId) {
    const secSel = document.getElementById("pf-section");
    secSel.innerHTML = `<option value="">No Section</option>`;
    (state.projectSections || []).forEach((s) => {
      secSel.appendChild(new Option(s.name, s.id));
    });
    secSel.value = selectedSectionId && [...secSel.options].some((o) => o.value === selectedSectionId) ? selectedSectionId : "";

    populateProjectFormFoldersForSection(secSel.value, selectedFolderId);
  }

  function populateProjectFormFoldersForSection(sectionId, selectedFolderId) {
    const fldSel = document.getElementById("pf-folder");
    fldSel.innerHTML = `<option value="">No Folder (Section Root)</option>`;
    if (sectionId) {
      (state.projectFolders || [])
        .filter((f) => f.sectionId === sectionId)
        .forEach((f) => fldSel.appendChild(new Option(f.name, f.id)));
      fldSel.disabled = false;
      fldSel.value = selectedFolderId && [...fldSel.options].some((o) => o.value === selectedFolderId) ? selectedFolderId : "";
    } else {
      fldSel.disabled = true;
      fldSel.value = "";
    }
  }

  function openProjectDetail(projectId) {
    const p = state.projects.find((item) => item.id === projectId);
    if (!p) return;
    currentDetailProjectId = p.id;

    const locLabel = getProjectLocationLabel(p);
    document.getElementById("detail-course").textContent = [locLabel, p.course || "UConn Engineering", p.term]
      .filter(Boolean)
      .join(" · ");
    document.getElementById("detail-title").textContent = p.title;

    const visualHtml = p.imageData
      ? `<img src="${escapeHtml(p.imageData)}" alt="${escapeHtml(p.title)}" />`
      : getBlueprintSvg(p.diagram || "mechanical");

    const specsHtml = (p.specs || []).map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`).join("");
    const skillsHtml = (p.skills || []).map((sk) => `<span class="skill-tag">${escapeHtml(sk)}</span>`).join("");

    const links = [];
    if (p.repoUrl) {
      links.push(`<a class="btn btn-sm btn-outline" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub / CAD &nearr;</a>`);
    }
    if (p.reportUrl) {
      links.push(`<a class="btn btn-sm btn-outline" href="${escapeHtml(p.reportUrl)}" target="_blank" rel="noopener noreferrer">Report / Paper &nearr;</a>`);
    }

    document.getElementById("detail-body").innerHTML = `
      <div class="detail-visual">${visualHtml}</div>
      <div class="project-meta" style="margin-bottom:10px;">
        <span>Role: <strong>${escapeHtml(p.role || "Contributor")}</strong></span>
        <span>Status: <strong>${escapeHtml(p.status)}</strong></span>
      </div>
      <p style="margin-top:0;">${escapeHtml(p.summary)}</p>
      ${specsHtml ? `<div class="detail-section"><h4>Key Highlights &amp; Specs</h4><div class="specs-strip">${specsHtml}</div></div>` : ""}
      ${skillsHtml ? `<div class="detail-section"><h4>Tools &amp; Engineering Methods</h4><div class="tags-row">${skillsHtml}</div></div>` : ""}
      ${links.length ? `<div class="detail-section"><h4>External Links</h4><div style="display:flex;gap:8px;flex-wrap:wrap;">${links.join("")}</div></div>` : ""}
    `;

    openModal("modal-project-detail");
  }

  function openProjectForm(projectId) {
    const form = document.getElementById("project-form");
    form.reset();
    document.getElementById("pf-id").value = "";
    document.getElementById("pf-image-data").value = "";

    if (projectId) {
      const p = state.projects.find((item) => item.id === projectId);
      if (!p) return;
      document.getElementById("project-form-heading").textContent = "Edit Engineering Project";
      document.getElementById("pf-id").value = p.id;
      document.getElementById("pf-title").value = p.title;
      populateProjectFormSectionAndFolder(p.sectionId || "", p.folderId || "");
      document.getElementById("pf-status").value = p.status;
      document.getElementById("pf-course").value = p.course || "";
      document.getElementById("pf-term").value = p.term || "";
      document.getElementById("pf-role").value = p.role || "";
      document.getElementById("pf-diagram").value = p.diagram || "mechanical";
      document.getElementById("pf-image-data").value = p.imageData || "";
      document.getElementById("pf-summary").value = p.summary || "";
      document.getElementById("pf-specs").value = (p.specs || []).join(", ");
      document.getElementById("pf-skills").value = (p.skills || []).join(", ");
      document.getElementById("pf-repo").value = p.repoUrl || "";
      document.getElementById("pf-report").value = p.reportUrl || "";
    } else {
      document.getElementById("project-form-heading").textContent = "New Engineering Project";
      const defaultSec = activeSectionId !== "All" ? activeSectionId : "";
      const defaultFld = activeFolderId !== "All" ? activeFolderId : "";
      populateProjectFormSectionAndFolder(defaultSec, defaultFld);
    }

    openModal("modal-project-form");
  }

  function openContainerModal(kind, editId, parentSectionId, existingName) {
    document.getElementById("cf-kind").value = kind;
    document.getElementById("cf-id").value = editId || "";
    document.getElementById("cf-parent-section").value = parentSectionId || "";
    document.getElementById("cf-name").value = existingName || "";

    if (kind === "section") {
      document.getElementById("container-modal-heading").textContent = editId ? "Rename Section" : "New Section";
      document.getElementById("cf-name-label").textContent = "Section Name *";
      document.getElementById("cf-name").placeholder = "e.g., Formula SAE, Class Projects, Personal...";
    } else {
      document.getElementById("container-modal-heading").textContent = editId ? "Rename Folder" : "New Folder";
      document.getElementById("cf-name-label").textContent = "Folder Name *";
      document.getElementById("cf-name").placeholder = "e.g., EV Electrical, Motor Mount, CAD...";
    }

    openModal("modal-container-form");
    setTimeout(() => document.getElementById("cf-name").focus(), 30);
  }

  function openWorkModal(entryId, targetType) {
    const form = document.getElementById("work-form");
    form.reset();
    document.getElementById("wf-id").value = "";
    document.getElementById("wf-target").value = targetType || "work";
    const catGroup = document.getElementById("wf-category-group");
    catGroup.classList.toggle("hidden", targetType === "club");

    const delBtn = document.getElementById("wf-delete-btn");
    delBtn.classList.add("hidden");

    const list = targetType === "club" ? state.clubs || [] : state.workExperience || [];

    if (entryId) {
      const w = list.find((item) => item.id === entryId);
      if (!w) return;
      document.getElementById("work-modal-heading").textContent =
        targetType === "club" ? "Edit Club / Organization" : "Edit Work Experience";
      document.getElementById("wf-id").value = w.id;
      document.getElementById("wf-org").value = w.org || "";
      document.getElementById("wf-role").value = w.role || "";
      if (targetType !== "club") {
        document.getElementById("wf-category").value = w.category || "Engineering & Technical";
      }
      document.getElementById("wf-location").value = w.location || "";
      document.getElementById("wf-dates").value = w.dates || "";

      const lines = [];
      (w.bullets || []).forEach((b) => {
        lines.push(b.text);
        (b.sub || []).forEach((s) => lines.push("- " + s));
      });
      document.getElementById("wf-bullets").value = lines.join("\n");
      delBtn.classList.remove("hidden");
    } else {
      document.getElementById("work-modal-heading").textContent =
        targetType === "club" ? "Add Club / Organization" : "Add Work Experience";
    }

    openModal("modal-work-form");
  }

  function resizeImageToDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.getElementById("theme-icon").innerHTML = theme === "dark" ? "&#9728;" : "&#9790;";
  }

  function splitComma(val) {
    return val
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function resetProjectFiltersToAll() {
    activeSectionId = "All";
    activeFolderId = "All";
    document.getElementById("project-search").value = "";
    document.getElementById("project-status-filter").value = "All";
    renderSectionsBar();
    renderSectionBrowser();
    renderProjects();
  }

  function getCleanExportJson() {
    const exportPayload = {
      profile: state.profile,
      projectSections: state.projectSections || [],
      projectFolders: state.projectFolders || [],
      projects: state.projects || [],
      resumeSkills: state.resumeSkills || getResumeSkillsDefaults(),
      classes: state.classes || [],
      clubs: state.clubs || [],
      workExperience: state.workExperience || []
    };
    return JSON.stringify(exportPayload, null, 2);
  }

  function bind(id, evt, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener(evt, handler);
  }

  // Event Wiring
  function initEvents() {
    // Section scroll shortcuts
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".nav-tab").forEach((t) => t.classList.toggle("active", t === tab));
        if (tab.dataset.scroll === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (tab.dataset.scroll) {
          const target = document.getElementById(tab.dataset.scroll);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Work filter chips
    document.querySelectorAll("#work-filters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeWorkFilter = chip.dataset.workType;
        document.querySelectorAll("#work-filters .chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderWorkExperience();
      });
    });

    bind("project-search", "input", renderProjects);
    bind("project-status-filter", "change", renderProjects);
    bind("btn-empty-all-projects", "click", resetProjectFiltersToAll);
    bind("btn-print-portfolio", "click", () => window.print());

    // Theme toggle
    bind("btn-theme", "click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      setTheme(current === "dark" ? "light" : "dark");
    });

    // Close modals via close buttons or backdrop
    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.add("hidden");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop:not(.hidden)").forEach((m) => m.classList.add("hidden"));
      }
    });

    if (!IS_EDITOR) return;

    // Project Section & Folder buttons (Editor Only)
    bind("btn-new-section", "click", () => {
      openContainerModal("section", null, null, "");
    });

    bind("btn-rename-section", "click", () => {
      const sec = (state.projectSections || []).find((s) => s.id === activeSectionId);
      if (sec) openContainerModal("section", sec.id, null, sec.name);
    });

    bind("btn-delete-section", "click", () => {
      if (activeSectionId === "All") return;
      const sid = activeSectionId;
      state.projectSections = (state.projectSections || []).filter((s) => s.id !== sid);
      state.projectFolders = (state.projectFolders || []).filter((f) => f.sectionId !== sid);
      state.projects.forEach((p) => {
        if (p.sectionId === sid) {
          p.sectionId = "";
          p.folderId = "";
        }
      });
      activeSectionId = "All";
      activeFolderId = "All";
      saveState();
      renderAll();
      showToast("Section deleted (projects kept in All Projects)");
    });

    bind("btn-new-folder", "click", () => {
      if (activeSectionId === "All") return;
      openContainerModal("folder", null, activeSectionId, "");
    });

    bind("pf-section", "change", (e) => {
      populateProjectFormFoldersForSection(e.target.value, "");
    });

    bind("container-form", "submit", (e) => {
      e.preventDefault();
      const kind = document.getElementById("cf-kind").value;
      const id = document.getElementById("cf-id").value;
      const parentSectionId = document.getElementById("cf-parent-section").value;
      const name = document.getElementById("cf-name").value.trim();
      if (!name) return;

      if (kind === "section") {
        if (id) {
          const sec = (state.projectSections || []).find((s) => s.id === id);
          if (sec) sec.name = name;
        } else {
          const newSec = { id: uid("sec"), name };
          state.projectSections.push(newSec);
          activeSectionId = newSec.id;
          activeFolderId = "All";
        }
      } else {
        if (id) {
          const fld = (state.projectFolders || []).find((f) => f.id === id);
          if (fld) fld.name = name;
        } else {
          const newFld = { id: uid("fld"), sectionId: parentSectionId, name };
          state.projectFolders.push(newFld);
        }
      }

      saveState();
      closeModal("modal-container-form");
      renderAll();
      showToast(kind === "section" ? "Section saved" : "Folder saved");
    });

    // Visitor Preview toggle in editor.html
    bind("btn-preview-mode", "click", () => {
      visitorMode = !visitorMode;
      document.body.classList.toggle("visitor-mode", visitorMode);
      const label = document.getElementById("preview-mode-label");
      if (label) label.textContent = visitorMode ? "Edit Mode" : "Visitor View";
      renderSectionBrowser();
      showToast(visitorMode ? "Visitor Preview enabled" : "Returned to Edit Mode");
    });

    // Buttons opening modals
    ["btn-new-project-top", "btn-add-project", "btn-empty-add-project"].forEach((id) => {
      bind(id, "click", () => openProjectForm(null));
    });

    bind("btn-data-modal", "click", () => openModal("modal-data"));
    bind("btn-add-club", "click", () => openWorkModal(null, "club"));
    bind("btn-add-work", "click", () => openWorkModal(null, "work"));

    bind("btn-edit-skills", "click", () => {
      const sk = state.resumeSkills || { cadFea: [], toolsHardware: [], softOffice: [] };
      document.getElementById("sk-cad").value = (sk.cadFea || []).join(", ");
      document.getElementById("sk-hardware").value = (sk.toolsHardware || []).join(", ");
      document.getElementById("sk-soft").value = (sk.softOffice || []).join(", ");
      openModal("modal-skills-form");
    });

    bind("btn-edit-classes", "click", () => {
      document.getElementById("cl-list").value = (state.classes || []).join("\n");
      openModal("modal-classes-form");
    });

    bind("btn-edit-profile", "click", () => {
      const p = state.profile;
      document.getElementById("pr-name").value = p.name || "";
      document.getElementById("pr-major").value = p.major || "";
      document.getElementById("pr-grad").value = p.grad || "";
      document.getElementById("pr-honors").value = p.honors || "";
      document.getElementById("pr-bio").value = p.bio || "";
      document.getElementById("pr-email").value = p.email || "";
      document.getElementById("pr-github").value = p.github || "";
      document.getElementById("pr-linkedin").value = p.linkedin || "";
      openModal("modal-profile");
    });

    // Detail modal actions
    bind("detail-edit-btn", "click", () => {
      closeModal("modal-project-detail");
      openProjectForm(currentDetailProjectId);
    });

    bind("detail-delete-btn", "click", () => {
      if (!currentDetailProjectId) return;
      state.projects = state.projects.filter((p) => p.id !== currentDetailProjectId);
      saveState();
      closeModal("modal-project-detail");
      renderAll();
      showToast("Project deleted");
    });

    // Project Form Submit & Image Upload
    bind("pf-image", "change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      resizeImageToDataUrl(file, (dataUrl) => {
        document.getElementById("pf-image-data").value = dataUrl;
        showToast("Project image attached");
      });
    });

    bind("pf-clear-image", "click", () => {
      document.getElementById("pf-image").value = "";
      document.getElementById("pf-image-data").value = "";
      showToast("Switched back to blueprint SVG");
    });

    bind("project-form", "submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("pf-id").value || uid("proj");
      const sectionId = document.getElementById("pf-section").value;
      const folderId = sectionId ? document.getElementById("pf-folder").value : "";

      const proj = {
        id,
        title: document.getElementById("pf-title").value.trim(),
        sectionId,
        folderId,
        status: document.getElementById("pf-status").value,
        course: document.getElementById("pf-course").value.trim(),
        term: document.getElementById("pf-term").value.trim(),
        role: document.getElementById("pf-role").value.trim(),
        diagram: document.getElementById("pf-diagram").value,
        imageData: document.getElementById("pf-image-data").value,
        summary: document.getElementById("pf-summary").value.trim(),
        specs: splitComma(document.getElementById("pf-specs").value),
        skills: splitComma(document.getElementById("pf-skills").value),
        repoUrl: document.getElementById("pf-repo").value.trim(),
        reportUrl: document.getElementById("pf-report").value.trim()
      };

      const existingIdx = state.projects.findIndex((p) => p.id === id);
      if (existingIdx >= 0) {
        state.projects[existingIdx] = proj;
      } else {
        state.projects.unshift(proj);
      }

      saveState();
      closeModal("modal-project-form");
      renderAll();
      showToast("Engineering project saved");
    });

    // Skills Form Submit
    bind("skills-form", "submit", (e) => {
      e.preventDefault();
      state.resumeSkills = {
        cadFea: splitComma(document.getElementById("sk-cad").value),
        toolsHardware: splitComma(document.getElementById("sk-hardware").value),
        softOffice: splitComma(document.getElementById("sk-soft").value)
      };
      saveState();
      closeModal("modal-skills-form");
      renderAll();
      showToast("Skills updated");
    });

    // Classes Form Submit
    bind("classes-form", "submit", (e) => {
      e.preventDefault();
      const raw = document.getElementById("cl-list").value;
      state.classes = raw
        .split(/\n|,/)
        .map((s) => s.trim())
        .filter(Boolean);
      saveState();
      closeModal("modal-classes-form");
      renderAll();
      showToast("Applicable classes updated");
    });

    // Work / Club Form Submit & Delete
    bind("work-form", "submit", (e) => {
      e.preventDefault();
      const targetType = document.getElementById("wf-target").value;
      const id = document.getElementById("wf-id").value || uid(targetType === "club" ? "club" : "work");
      const lines = document
        .getElementById("wf-bullets")
        .value.split("\n")
        .map((l) => l.trimEnd())
        .filter((l) => l.trim().length > 0);

      const bullets = [];
      lines.forEach((line) => {
        if (/^\s*-\s+/.test(line) && bullets.length > 0) {
          bullets[bullets.length - 1].sub.push(line.replace(/^\s*-\s+/, "").trim());
        } else {
          bullets.push({ text: line.trim(), sub: [] });
        }
      });

      const entry = {
        id,
        org: document.getElementById("wf-org").value.trim(),
        role: document.getElementById("wf-role").value.trim(),
        location: document.getElementById("wf-location").value.trim(),
        dates: document.getElementById("wf-dates").value.trim(),
        bullets
      };

      if (targetType === "club") {
        state.clubs = state.clubs || [];
        const idx = state.clubs.findIndex((c) => c.id === id);
        if (idx >= 0) state.clubs[idx] = entry;
        else state.clubs.unshift(entry);
      } else {
        entry.category = document.getElementById("wf-category").value;
        state.workExperience = state.workExperience || [];
        const idx = state.workExperience.findIndex((w) => w.id === id);
        if (idx >= 0) state.workExperience[idx] = entry;
        else state.workExperience.unshift(entry);
      }

      saveState();
      closeModal("modal-work-form");
      renderAll();
      showToast(targetType === "club" ? "Club saved" : "Work experience saved");
    });

    bind("wf-delete-btn", "click", () => {
      const id = document.getElementById("wf-id").value;
      const targetType = document.getElementById("wf-target").value;
      if (!id) return;
      if (targetType === "club") {
        state.clubs = (state.clubs || []).filter((c) => c.id !== id);
      } else {
        state.workExperience = (state.workExperience || []).filter((w) => w.id !== id);
      }
      saveState();
      closeModal("modal-work-form");
      renderAll();
      showToast("Entry deleted");
    });

    // Profile Form
    bind("profile-form", "submit", (e) => {
      e.preventDefault();
      state.profile = {
        name: document.getElementById("pr-name").value.trim(),
        major: document.getElementById("pr-major").value.trim(),
        grad: document.getElementById("pr-grad").value.trim(),
        honors: document.getElementById("pr-honors").value.trim(),
        bio: document.getElementById("pr-bio").value.trim(),
        email: document.getElementById("pr-email").value.trim(),
        github: document.getElementById("pr-github").value.trim(),
        linkedin: document.getElementById("pr-linkedin").value.trim()
      };
      saveState();
      closeModal("modal-profile");
      renderAll();
      showToast("Profile updated");
    });

    // Copy JSON for index.html / Export / Import / Reset
    bind("btn-copy-json", "click", () => {
      const jsonStr = getCleanExportJson();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(jsonStr)
          .then(() => showToast("Copied JSON — paste into #portfolio-default-data in index.html"))
          .catch(() => fallbackCopyText(jsonStr));
      } else {
        fallbackCopyText(jsonStr);
      }
    });

    bind("btn-export-json", "click", () => {
      const blob = new Blob([getCleanExportJson()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "uconn-engineering-portfolio.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Exported portfolio JSON");
    });

    bind("input-import-json", "change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed || !Array.isArray(parsed.projects)) {
            throw new Error("Invalid format");
          }
          state = {
            resumeMigrated: true,
            v3Migrated: true,
            profile: parsed.profile || state.profile,
            projectSections: Array.isArray(parsed.projectSections) ? parsed.projectSections : [],
            projectFolders: Array.isArray(parsed.projectFolders) ? parsed.projectFolders : [],
            projects: parsed.projects,
            resumeSkills: parsed.resumeSkills || getResumeSkillsDefaults(),
            classes: Array.isArray(parsed.classes) ? parsed.classes : getResumeClassesDefaults(),
            clubs: Array.isArray(parsed.clubs) ? parsed.clubs : getResumeClubsDefaults(),
            workExperience: Array.isArray(parsed.workExperience)
              ? parsed.workExperience
              : getResumeWorkDefaults()
          };
          saveState();
          renderAll();
          closeModal("modal-data");
          showToast("Portfolio imported successfully");
        } catch (err) {
          showToast("Invalid JSON backup file", true);
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    bind("btn-reset-sample", "click", () => {
      state = createSeedState({
        linkedin: state.profile?.linkedin,
        github: state.profile?.github
      });
      activeSectionId = "All";
      activeFolderId = "All";
      saveState();
      renderAll();
      closeModal("modal-data");
      showToast("Restored resume data (kept LinkedIn/GitHub links)");
    });

    bind("btn-clear-all", "click", () => {
      state = createBlankState();
      activeSectionId = "All";
      activeFolderId = "All";
      saveState();
      renderAll();
      closeModal("modal-data");
      showToast("Started blank portfolio");
    });
  }

  function fallbackCopyText(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied JSON — paste into #portfolio-default-data in index.html");
    } catch (e) {
      showToast("Copy failed — use Export JSON File instead", true);
    }
    document.body.removeChild(ta);
  }

  // Initialize
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  setTheme(savedTheme);
  document.body.classList.toggle("visitor-mode", visitorMode);
  const previewLabel = document.getElementById("preview-mode-label");
  if (previewLabel) previewLabel.textContent = visitorMode ? "Edit Mode" : "Visitor View";
  initEvents();
  renderAll();
})();
