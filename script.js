(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Verified Portfolio Data (strictly grounded in supplied PDF resume)
     ------------------------------------------------------------------------ */
  const PROJECT_ORDER = ["rover", "resumetailor", "yolov5", "smartemail", "ros2", "cad"];

  const DRIVE_CERTS_URL = "https://drive.google.com/drive/folders/1HKdfVrPZ0YUi7do05Kct_CpVnqLmh3Po?usp=sharing";

  const PROJECTS = {
    rover: {
      kicker: "Patent Filed · Robotics / Embedded",
      badge: "Patent Filed",
      isPatent: true,
      title: "Autonomous Agricultural Fertilizer Rover (Patent Filed)",
      category: "robotics",
      img: "assets/project-fertilizer-rover.jpg",
      alt: "Autonomous agricultural fertilizer rover chassis with Pixhawk flight controller, GPS mast, and LiDAR mounted on the front",
      desc: "Patent-filed autonomous agricultural rover integrating Pixhawk, ArduPilot, GPS/IMU and LiDAR-related sensing—validated through field testing of waypoint-based movement and mission-planning workflows.",
      highlights: [
        "Patent Filed",
        "Pixhawk + ArduPilot",
        "GPS / IMU Fusion",
        "LiDAR Sensing",
        "Waypoint Field Testing"
      ],
      tags: ["Patent Filed", "Pixhawk", "ArduPilot", "GPS / IMU", "LiDAR"],
      features: [
        "Delivered an autonomous rover concept, validated through field testing of waypoint-based movement, by integrating Pixhawk, ArduPilot, GPS/IMU and LiDAR sensing.",
        "Enabled autonomous field navigation by developing navigation and mission-planning workflows for waypoint-based movement.",
        "Initiative associated with Krashak Innovative Solutions and R&D grant planning."
      ],
      architecture: [
        "Flight / Rover Controller: Pixhawk running ArduPilot firmware.",
        "Positioning & Attitude: GPS receiver paired with onboard IMU telemetry.",
        "Perception Layer: LiDAR-related sensing for terrain/obstacle awareness.",
        "Mechanical & Actuation: Custom rover chassis and fertilizer-application subsystem."
      ]
    },
    resumetailor: {
      kicker: "Open-Source Web App · AI / FastAPI",
      badge: "Open Source",
      repo: "https://github.com/Atharv-69/resume-tailoring",
      title: "AI Resume Tailor",
      category: "ai",
      img: "assets/project-resume-tailor.jpg",
      alt: "AI Resume Tailor dark glassmorphic web application interface showing ATS keyword matching and one-page PDF/DOCX export",
      desc: "Built an open-source web application that tailors a master resume to a supplied job description and generates a one-page resume and cover letter in PDF and DOCX formats.",
      highlights: [
        "One-Page PDF & DOCX",
        "Evidence-Based ATS Match",
        "DOCX XML Style Cloning",
        "In-Memory Processing"
      ],
      tags: ["Python", "FastAPI", "Vanilla JS", "PyMuPDF", "ReportLab", "DOCX"],
      features: [
        "Implemented domain filtering and evidence-based ATS matching that flags job-description skills not supported by the source resume rather than fabricating skills or experience.",
        "Developed a custom-template workflow supporting default ATS or user-uploaded PDF/DOCX templates, including one-column and two-column sidebar layouts and configurable section ordering.",
        "Implemented DOCX XML style cloning and an automated PDF fit loop using PyMuPDF and ReportLab to preserve formatting while fitting the resume to one page.",
        "Designed in-memory file processing without storing uploaded files on disk."
      ],
      architecture: [
        "Backend API: Python and FastAPI orchestrating JD parsing, tailoring, and document export.",
        "Frontend Workflow: Vanilla JavaScript interface supporting default ATS and custom uploaded templates.",
        "Document Engine: PyMuPDF & ReportLab automated one-page fit loop plus DOCX XML style cloning.",
        "Privacy & Integrity: Evidence-only skill matching with zero on-disk file persistence."
      ]
    },
    yolov5: {
      kicker: "Computer Vision / Edge AI",
      badge: "Edge AI",
      title: "YOLOv5 Computer-Vision & Edge Detection",
      category: "ai robotics",
      img: "assets/project-yolov5-edge.jpg",
      alt: "YOLOv5 Computer-Vision and Edge Detection setup on Raspberry Pi with bounding-box overlay",
      desc: "Worked with YOLOv5 and OpenCV for object-detection workflows and explored deployment on Raspberry Pi, focusing on inference under resource-constrained hardware conditions.",
      highlights: [
        "YOLOv5 Object Detection",
        "OpenCV Frame Pipeline",
        "Raspberry Pi Deployment",
        "Edge Resource Optimization"
      ],
      tags: ["Python", "YOLOv5", "OpenCV", "Raspberry Pi"],
      features: [
        "End-to-end camera capture and object-detection workflow in Python and OpenCV.",
        "Exploration of model inference constraints on Raspberry Pi 4 single-board hardware.",
        "Bounding-box visualization and detection post-processing for real-world scenes."
      ],
      architecture: [
        "Capture & Preprocessing: OpenCV frame acquisition and input resizing.",
        "Inference Engine: YOLOv5 detection pipeline executed in Python.",
        "Target Compute: Raspberry Pi resource-constrained edge deployment.",
        "Integration Path: Designed to pair visual perception with embedded robotics."
      ]
    },
    smartemail: {
      kicker: "Self-Hosted AI SaaS · Local Ollama",
      badge: "Local LLM SaaS",
      repo: "https://github.com/Atharv-69/Smart-email-assistant",
      title: "Smart Email Assistant",
      category: "ai",
      img: "assets/project-smart-email-assistant.jpg",
      alt: "Smart Email Assistant dark glassmorphic local SaaS email co-pilot interface with readability score and Ollama badge",
      desc: "A self-hosted SaaS email co-pilot automating email drafting, rewriting, summarizing, and translation across 10+ languages using a FastAPI backend, React (TypeScript + Tailwind CSS) frontend, SQLite history, and local Ollama LLMs with zero paid cloud APIs.",
      highlights: [
        "100% Local Ollama LLMs",
        "FastAPI + React TS",
        "6-Style Rewrite & Tone",
        "PDF / DOCX / TXT Export"
      ],
      tags: ["FastAPI", "React", "TypeScript", "Tailwind CSS", "Ollama", "SQLite", "Docker"],
      features: [
        "AI Email & Reply generators with recipient/context forms, 6-style rewriter, tone converter, real-time grammar optimization, and ranked subject-line scoring.",
        "Bullet-point email summarizer extracting action items and deadlines, scenario follow-up builder, 10+ language translation, and 10 predefined professional templates.",
        "Readability (Flesch-Kincaid), reading-time, and spam-keyword analysis plus .txt, .pdf, and .docx export and SQLite local history with favorites."
      ],
      architecture: [
        "Frontend Client: React (Vite + Tailwind CSS, TypeScript) communicating over REST (Docker port 3000 / dev port 5173).",
        "Backend API: Python FastAPI + Uvicorn + SQLAlchemy on port 8000 with Swagger docs.",
        "Local AI Engine: Self-hosted Ollama on port 11434 running llama3.2:3b, qwen2.5:3b, or phi3:mini.",
        "Persistence & Deployment: SQLite database via SQLAlchemy and Docker Compose multi-service orchestration."
      ]
    },
    ros2: {
      kicker: "Robotics Simulation",
      badge: "Simulation",
      title: "ROS 2 & Robot Description Exploration",
      category: "design robotics",
      img: "assets/project-ros2-gazebo.jpg",
      alt: "ROS 2 Humble and Gazebo simulation viewport with URDF robot model and TF axes",
      desc: "Built introductory familiarity with ROS 2 Humble, Gazebo simulation, and URDF/Xacro robot-description files.",
      highlights: [
        "ROS 2 Humble",
        "Gazebo Simulation",
        "URDF / Xacro",
        "Kinematic Modeling"
      ],
      tags: ["ROS 2 Humble", "Gazebo", "URDF", "Xacro"],
      features: [
        "Authored modular robot descriptions using URDF and parameterized Xacro macros.",
        "Spawned and inspected robot models inside Gazebo physics simulation.",
        "Explored ROS 2 Humble nodes, topics, and coordinate transform concepts."
      ],
      architecture: [
        "Description Layer: URDF/Xacro links, joints, inertial, and collision tags.",
        "Simulation Environment: Gazebo world setup and mobile base testing.",
        "Middleware: ROS 2 Humble workspace and robot state publishing."
      ]
    },
    cad: {
      kicker: "Engineering Design",
      badge: "3D / CAD",
      title: "3D & CAD Design Work",
      category: "design",
      img: "assets/project-cad-design.jpg",
      alt: "3D CAD engineering render transitioning from parametric wireframe to anodized chassis",
      desc: "Technical design toolkit includes Fusion 360, Onshape and Blender for parametric mechanical parts, interior scene modelling, and vehicle animation.",
      highlights: [
        "Fusion 360 Parametric",
        "Onshape Assemblies",
        "Blender 3D Scenes",
        "Car Animation Study"
      ],
      tags: ["Blender", "Fusion 360", "Onshape"],
      features: [
        "Parametric 3D part modeling and assemblies in Fusion 360 and Onshape.",
        "Blender interior and environment scenes: Coffee Shop, Bedroom, and Gaming Room modelling.",
        "Blender Car Animation study alongside studio lighting and product visualization."
      ],
      architecture: [
        "Parametric CAD: Sketch-driven constraints and assemblies in Fusion 360 & Onshape.",
        "3D Modelling & Animation: Scene composition, shading, and motion in Blender.",
        "Hardware Prep: Iterative design aligned with physical prototyping needs."
      ]
    }
  };

  const CERTIFICATE_PROOFS = [
    { label: "NPTEL – Machine Learning", file: "Introduction To Machine Learning - IITKGP.pdf", type: "pdf" },
    { label: "NPTEL – Deep Learning for Visual Computing", file: "Deep Learning For Visual Computing.pdf", type: "pdf" },
    { label: "NPTEL – Robotics", file: "Robotics.pdf", type: "pdf" },
    { label: "NPTEL – Drone Systems & Control", file: "Drone Systems and Control.pdf", type: "pdf" },
    { label: "Coursera – Deep Learning Specialization", file: "Deep Learning Coursera.pdf", type: "pdf" },
    { label: "NPTEL Believer Star", file: "NPTEL BELIEVERS.jpg", type: "img" },
    { label: "NPTEL Motivated Learner Star", file: "NPTELSS1260101272.jpg", type: "img" },
    { label: "Microrobotics", file: "Microrobotics.pdf", type: "pdf" },
    { label: "Digital Land Surveying & Mapping", file: "Digital Land Surveying and Mapping (DLS&M).pdf", type: "pdf" },
    { label: "Remote Sensing Principles", file: "Remote Sensing_ Principles and Applications.pdf", type: "pdf" },
    { label: "Decarbonization of Buildings", file: "Architectural Approaches to Decarbonization of Buildings.pdf", type: "pdf" },
    { label: "NIT Hamirpur Workshop (2024)", file: "nit_hamirpur_workshop_2024.pdf", type: "pdf" },
    { label: "ML Training & Internship", file: "training and internship ml.pdf", type: "pdf" },
    { label: "Rover & Drones Workshop", file: "workshop on rover and drones.jpg", type: "img" }
  ];

  const CREDENTIALS = {
    acehack: {
      badge: "Winner Tier · National Hackathon",
      title: "AceHack 5.0 — Runner-up",
      meta: "Top 2 among 200+ participants · 36-hour national offline hackathon",
      desc: "Achieved Runner-up placement (Top 2 out of 200+ participants) at AceHack 5.0, recognized in the Algorand Technologies Bharat Track.",
      points: [
        "Competed across a 36-hour offline national engineering sprint.",
        "Recognized under the Algorand Technologies Bharat Track.",
        "Demonstrated rapid prototyping, technical execution, and pitch delivery under time constraints."
      ]
    },
    patent: {
      badge: "Intellectual Property · Robotics",
      title: "Patent Filed — Autonomous Agricultural Rover",
      meta: "App. No. 202511110757 · Filed 13/11/2025 · Krashak Innovative Solutions",
      desc: "Patent application 202511110757 (filed 13/11/2025 by Krashak Innovative Solutions; FER completed, examination undergoing) for the Autonomous Agricultural Fertilizer Rover.",
      points: [
        "Application No. 202511110757 · Filing Date: 13/11/2025 · Status: FER completed, examination undergoing.",
        "Integrates Pixhawk rover control, ArduPilot, GPS/IMU, and LiDAR sensing.",
        "Covers autonomous waypoint navigation and precision fertilizer application workflows."
      ]
    },
    "krashak-rnd": {
      badge: "R&D Grant Support",
      title: "Krashak Innovative Solutions R&D",
      meta: "Chief Technology Officer · Mar 2024 — Nov 2025 · Bikaner, Rajasthan",
      desc: "Contributed to technical planning and communication for an agricultural robotics R&D initiative at Krashak Innovative Solutions, associated with IIT Kharagpur and IIT Hyderabad R&D grant support.",
      points: [
        "Led technical contributions across agricultural robotics, embedded programming, mechanical design, and computer vision.",
        "Worked with Pixhawk, ArduPilot, GPS/IMU, LiDAR-related sensing, and embedded platforms during rover development and testing.",
        "Supported workshops and knowledge-sharing covering robotics, AI/ML, and drone systems."
      ]
    },
    "gec-bikaner": {
      badge: "Institutional Honor & NPTEL Stars",
      title: "GEC Bikaner Recognition & 2× NPTEL Star",
      meta: "B.Tech Civil Engineering · Expected 2027 · CGPA 7.7/10",
      desc: "Recognized by Government Engineering College Bikaner for innovation in robotics and autonomous-systems integration, alongside 2-time NPTEL Star honors.",
      points: [
        "2-time NPTEL Star: NPTEL Believer and NPTEL Motivated Learner.",
        "Class XII: Mary Gardiner Convent School (2023, 81%) · Class X: City Montessori School (2021, 93%).",
        "Maintained a 7.7/10 CGPA while serving as CTO at Krashak Innovative Solutions."
      ]
    },
    certifications: {
      badge: "14 Verified Certificate Proofs",
      title: "Certifications, NPTEL Stars & Workshop Proofs",
      meta: "View directly below or open the Google Drive folder",
      desc: "All verified certificates from NPTEL, Coursera, workshops, and technical training are archived locally for instant preview right here on the site.",
      points: [
        "NPTEL: Machine Learning, Deep Learning for Visual Computing, Robotics, Drone Systems & Control, Microrobotics.",
        "Coursera: Deep Learning Specialization · NPTEL Stars: Believer & Motivated Learner.",
        "Civil & Mapping: Digital Land Surveying & Mapping, Remote Sensing Principles, Decarbonization of Buildings."
      ],
      showProofs: true
    }
  };

  /* ------------------------------------------------------------------------
     1. One-Time Hero Orbit Hint (Auto-dismiss on timeout, scroll, or drag)
     ------------------------------------------------------------------------ */
  const heroOrbitHint = document.getElementById("hero-orbit-hint");
  const heroSection = document.getElementById("home");
  const webglCanvas = document.getElementById("webgl-canvas");

  if (heroOrbitHint) {
    let hintDismissed = false;
    let hintTimer = null;

    const onHeroScroll = () => {
      if (window.scrollY > 40) dismissOrbitHint();
    };

    function dismissOrbitHint() {
      if (hintDismissed) return;
      hintDismissed = true;
      if (hintTimer) clearTimeout(hintTimer);
      heroOrbitHint.classList.add("is-dismissed");
      window.removeEventListener("scroll", onHeroScroll);
      if (heroSection) heroSection.removeEventListener("pointerdown", dismissOrbitHint);
      if (webglCanvas) webglCanvas.removeEventListener("pointerdown", dismissOrbitHint);
    }

    if (window.scrollY > 40) {
      dismissOrbitHint();
    } else {
      hintTimer = setTimeout(dismissOrbitHint, 4500);
      window.addEventListener("scroll", onHeroScroll, { passive: true });
      if (heroSection) heroSection.addEventListener("pointerdown", dismissOrbitHint, { passive: true });
      if (webglCanvas) webglCanvas.addEventListener("pointerdown", dismissOrbitHint, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const hamburger = document.querySelector(".hamburger");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !hamburger) return;
    mobileDrawer.hidden = !open;
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (hamburger && mobileDrawer) {
    hamburger.addEventListener("click", () => setDrawerOpen(mobileDrawer.hidden));
    mobileDrawer.querySelectorAll("[data-close-drawer]").forEach((el) => {
      el.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Project Filtering + Spatial 3D Carousel (Primary Showcase)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-pill");
  const viewToggleBtns = document.querySelectorAll(".view-toggle__btn");
  const projectsCarousel = document.getElementById("projects-carousel");
  const projectsGrid = document.getElementById("projects-grid");
  const carouselViewport = document.querySelector(".spatial-carousel__viewport");
  const carouselTrack = document.getElementById("carousel-track");
  const carouselDots = document.getElementById("carousel-dots");
  const carouselCounter = document.getElementById("carousel-counter");
  const carouselPrev = document.getElementById("carousel-prev");
  const carouselNext = document.getElementById("carousel-next");
  const carouselInspect = document.getElementById("carousel-inspect");

  let activeFilter = "all";
  let activeProjectView = "carousel";
  let carouselKeys = [...PROJECT_ORDER];
  let carouselIndex = 0;

  const renderProjectsGrid = () => {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = carouselKeys
      .map((key) => {
        const p = PROJECTS[key];
        const badgeClass = p.isPatent ? "grid-card__badge grid-card__badge--patent" : "grid-card__badge";
        const badgeHtml = p.badge ? `<span class="${badgeClass}">${p.badge}</span>` : "";
        const tagsHtml = p.tags.slice(0, 5).map((t) => `<span class="tech-tag">${t}</span>`).join("");
        const repoLinkHtml = p.repo
          ? `<a class="grid-card__btn" href="${p.repo}" target="_blank" rel="noopener noreferrer">Repo &nearr;</a>`
          : "";
        return `
          <article class="grid-card ${p.isPatent ? "grid-card--patent" : ""}" data-grid-key="${key}">
            <button class="grid-card__media" type="button" data-grid-inspect="${key}" aria-label="Inspect ${p.title} architecture">
              <img src="${p.img}" alt="${p.alt}" />
              ${badgeHtml}
            </button>
            <div class="grid-card__body">
              <p class="grid-card__kicker">${p.kicker}</p>
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
              <div class="tech-tags">${tagsHtml}</div>
              <div class="grid-card__footer">
                <button class="grid-card__btn" type="button" data-grid-inspect="${key}">Architecture &nearr;</button>
                ${repoLinkHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    projectsGrid.querySelectorAll("[data-grid-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.dataset.gridInspect, btn);
      });
    });
  };

  const updateCarouselLayout = () => {
    if (!carouselTrack) return;
    const slides = carouselTrack.querySelectorAll(".carousel-slide");
    const total = slides.length;
    if (!total) return;
    carouselIndex = ((carouselIndex % total) + total) % total;

    slides.forEach((slide, idx) => {
      let offset = idx - carouselIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      const isCenter = offset === 0;
      slide.classList.toggle("is-center", isCenter);
      slide.style.zIndex = String(20 - abs);
      slide.style.opacity = abs > 2 ? "0" : String(Math.max(0.32, 1 - abs * 0.3));
      slide.style.pointerEvents = abs > 2 ? "none" : "auto";

      const spread = window.innerWidth < 640 ? 220 : 350;
      const tx = offset * spread;
      const tz = -abs * 195;
      const ry = offset * -24;
      const sc = isCenter ? 1 : 0.84;
      slide.style.transform = `translate(-50%, -50%) translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
    });

    if (carouselDots) {
      carouselDots.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
        const active = idx === carouselIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    if (carouselCounter) {
      carouselCounter.textContent = `${String(carouselIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
  };

  const renderCarouselSlides = () => {
    if (!carouselTrack) return;
    carouselKeys = PROJECT_ORDER.filter((key) => {
      if (activeFilter === "all") return true;
      return PROJECTS[key].category.split(" ").includes(activeFilter);
    });
    carouselIndex = 0;

    carouselTrack.innerHTML = carouselKeys
      .map((key, idx) => {
        const p = PROJECTS[key];
        const badgeClass = p.isPatent ? "carousel-slide__badge carousel-slide__badge--patent" : "carousel-slide__badge";
        const badgeHtml = p.badge ? `<span class="${badgeClass}">${p.badge}</span>` : "";
        const tagsHtml = p.tags.slice(0, 4).map((t) => `<span class="tech-tag">${t}</span>`).join("");
        return `
          <article class="carousel-slide" data-slide-idx="${idx}" data-slide-key="${key}">
            <div class="carousel-slide__media">
              ${badgeHtml}
              <img class="carousel-slide__img" src="${p.img}" alt="${p.alt}" draggable="false" />
            </div>
            <div class="carousel-slide__body">
              <p class="carousel-slide__kicker">${p.kicker}</p>
              <h3 class="carousel-slide__title">${p.title}</h3>
              <p class="carousel-slide__desc">${p.desc}</p>
              <div class="carousel-slide__tags">${tagsHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");

    if (carouselDots) {
      carouselDots.innerHTML = carouselKeys
        .map((key, idx) => `<button class="carousel-dot" type="button" role="tab" data-dot-idx="${idx}" aria-label="Show ${PROJECTS[key].title}"></button>`)
        .join("");

      carouselDots.querySelectorAll(".carousel-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          carouselIndex = Number(dot.dataset.dotIdx);
          updateCarouselLayout();
        });
      });
    }

    carouselTrack.querySelectorAll(".carousel-slide").forEach((slide) => {
      slide.addEventListener("click", () => {
        if (dragMoved) return;
        const idx = Number(slide.dataset.slideIdx);
        if (idx === carouselIndex) {
          openProjectModal(slide.dataset.slideKey, slide);
        } else {
          carouselIndex = idx;
          updateCarouselLayout();
        }
      });
    });

    updateCarouselLayout();
    renderProjectsGrid();
  };

  viewToggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProjectView = btn.dataset.projectView;
      const isGrid = activeProjectView === "grid";
      viewToggleBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (projectsCarousel) projectsCarousel.hidden = isGrid;
      if (projectsGrid) projectsGrid.hidden = !isGrid;
    });
  });

  let dragStartX = 0;
  let isCarouselDragging = false;
  let dragMoved = false;

  if (carouselViewport) {
    carouselViewport.addEventListener("pointerdown", (e) => {
      isCarouselDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
    });

    window.addEventListener("pointermove", (e) => {
      if (!isCarouselDragging) return;
      if (Math.abs(e.clientX - dragStartX) > 10) {
        dragMoved = true;
      }
    }, { passive: true });

    window.addEventListener("pointerup", (e) => {
      if (!isCarouselDragging) return;
      isCarouselDragging = false;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 48) {
        carouselIndex += dx < 0 ? 1 : -1;
        updateCarouselLayout();
      }
      setTimeout(() => { dragMoved = false; }, 40);
    });

    carouselViewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        carouselIndex += 1;
        updateCarouselLayout();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        carouselIndex -= 1;
        updateCarouselLayout();
      } else if (e.key === "Enter") {
        const key = carouselKeys[carouselIndex];
        if (key) openProjectModal(key, carouselViewport);
      }
    });
  }

  window.addEventListener("resize", updateCarouselLayout);

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCarouselSlides();
    });
  });

  if (carouselPrev) {
    carouselPrev.addEventListener("click", () => {
      carouselIndex -= 1;
      updateCarouselLayout();
    });
  }

  if (carouselNext) {
    carouselNext.addEventListener("click", () => {
      carouselIndex += 1;
      updateCarouselLayout();
    });
  }

  if (carouselInspect) {
    carouselInspect.addEventListener("click", () => {
      const key = carouselKeys[carouselIndex];
      if (key) openProjectModal(key, carouselInspect);
    });
  }

  renderCarouselSlides();

  /* ------------------------------------------------------------------------
     4. Accessible Modal Helpers (Project Architecture + Credentials)
     ------------------------------------------------------------------------ */
  let lastTrigger = null;

  const openModal = (modal, trigger) => {
    lastTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  };

  const closeAllModals = () => {
    document.querySelectorAll(".modal").forEach((m) => {
      m.hidden = true;
    });
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  const projectModal = document.getElementById("project-modal");
  const modalPanel = projectModal ? projectModal.querySelector(".modal-panel") : null;
  const modalPrevProject = document.getElementById("modal-prev-project");
  const modalNextProject = document.getElementById("modal-next-project");
  const modalProjectCounter = document.getElementById("modal-project-counter");

  let currentModalKey = PROJECT_ORDER[0];
  let suppressModalClickUntil = 0;

  const renderProjectModal = (key) => {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;

    currentModalKey = key;
    const list = carouselKeys.length ? carouselKeys : PROJECT_ORDER;
    const idx = Math.max(0, list.indexOf(key));

    document.getElementById("project-modal-img").src = data.img;
    document.getElementById("project-modal-img").alt = data.alt;
    document.getElementById("project-modal-kicker").textContent = data.kicker;
    document.getElementById("project-modal-title").textContent = data.title;
    document.getElementById("project-modal-desc").textContent = data.desc;

    document.getElementById("project-modal-highlights").innerHTML = data.highlights
      .map((item) => `<span class="highlight-chip">${item}</span>`)
      .join("");

    document.getElementById("project-modal-tags").innerHTML = data.tags
      .map((tag) => `<span class="tech-tag">${tag}</span>`)
      .join("");

    document.getElementById("project-modal-features").innerHTML = data.features
      .map((f) => `<li>${f}</li>`)
      .join("");

    document.getElementById("project-modal-arch").innerHTML = data.architecture
      .map((a) => `<li>${a}</li>`)
      .join("");

    if (modalProjectCounter) {
      modalProjectCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    }

    const modalRepoLink = document.getElementById("project-modal-repo");
    if (modalRepoLink) {
      modalRepoLink.href = data.repo || "https://github.com/Atharv-69";
      modalRepoLink.textContent = data.repo ? "View Repository on GitHub" : "View GitHub Profile";
    }
  };

  function openProjectModal(key, trigger) {
    if (!PROJECTS[key] || !projectModal) return;
    renderProjectModal(key);
    if (modalPanel) modalPanel.scrollTop = 0;
    openModal(projectModal, trigger);
  }

  const stepProjectModal = (delta) => {
    if (!projectModal || projectModal.hidden) return;
    const list = carouselKeys.length ? carouselKeys : PROJECT_ORDER;
    if (!list.length) return;
    const currentIdx = list.indexOf(currentModalKey);
    const baseIdx = currentIdx === -1 ? 0 : currentIdx;
    const nextIdx = ((baseIdx + delta) % list.length + list.length) % list.length;
    const nextKey = list[nextIdx];

    if (carouselKeys.includes(nextKey)) {
      carouselIndex = nextIdx;
      updateCarouselLayout();
    }

    renderProjectModal(nextKey);
    if (modalPanel) modalPanel.scrollTop = 0;
  };

  if (modalPrevProject) {
    modalPrevProject.addEventListener("click", () => stepProjectModal(-1));
  }

  if (modalNextProject) {
    modalNextProject.addEventListener("click", () => stepProjectModal(1));
  }

  if (projectModal && modalPanel) {
    let isModalDragging = false;
    let modalDragStartX = 0;
    let modalDragStartY = 0;
    let modalDragAxis = null;

    const resetModalDrag = () => {
      isModalDragging = false;
      modalDragAxis = null;
      modalPanel.classList.remove("is-dragging");
    };

    modalPanel.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest("a, button, input, select, textarea")) return;
      const rect = modalPanel.getBoundingClientRect();
      if (e.clientX - rect.left > modalPanel.clientWidth) return;

      isModalDragging = true;
      modalDragStartX = e.clientX;
      modalDragStartY = e.clientY;
      modalDragAxis = null;
    });

    window.addEventListener("pointermove", (e) => {
      if (!isModalDragging) return;
      const dx = e.clientX - modalDragStartX;
      const dy = e.clientY - modalDragStartY;

      if (!modalDragAxis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        if (Math.abs(dx) > Math.abs(dy) * 1.2) {
          modalDragAxis = "x";
          modalPanel.classList.add("is-dragging");
        } else {
          resetModalDrag();
        }
      }
    }, { passive: true });

    window.addEventListener("pointerup", (e) => {
      if (!isModalDragging) return;
      const dx = e.clientX - modalDragStartX;
      const dy = e.clientY - modalDragStartY;
      resetModalDrag();

      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        stepProjectModal(dx < 0 ? 1 : -1);
        suppressModalClickUntil = Date.now() + 180;
      }
    });

    window.addEventListener("pointercancel", resetModalDrag);

    projectModal.addEventListener("click", (e) => {
      if (Date.now() < suppressModalClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      setDrawerOpen(false);
      return;
    }
    if (projectModal && !projectModal.hidden) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepProjectModal(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepProjectModal(-1);
      }
    }
  });

  const certModal = document.getElementById("cert-modal");
  const certProofSection = document.getElementById("cert-proof-section");
  const certProofPills = document.getElementById("cert-proof-pills");
  const certProofViewer = document.getElementById("cert-proof-viewer");
  const certDriveLink = document.getElementById("cert-drive-link");

  const showCertificateProof = (proof) => {
    if (!certProofViewer || !proof) return;
    const fileUrl = `assets/certificates/${encodeURIComponent(proof.file)}`;
    certProofViewer.hidden = false;
    if (proof.type === "img") {
      certProofViewer.innerHTML = `<img class="cert-proof-img" src="${fileUrl}" alt="${proof.label}" />`;
    } else {
      certProofViewer.innerHTML = `<iframe class="cert-proof-frame" src="${fileUrl}" title="${proof.label}"></iframe>`;
    }
  };

  document.querySelectorAll("[data-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = CREDENTIALS[btn.dataset.cert];
      if (!data || !certModal) return;
      document.getElementById("cert-modal-badge").textContent = data.badge;
      document.getElementById("cert-modal-title").textContent = data.title;
      document.getElementById("cert-modal-meta").textContent = data.meta;
      document.getElementById("cert-modal-desc").textContent = data.desc;
      document.getElementById("cert-modal-points").innerHTML = data.points
        .map((p) => `<li>${p}</li>`)
        .join("");

      if (certProofSection && certProofPills && certProofViewer) {
        if (data.showProofs) {
          certProofSection.hidden = false;
          if (certDriveLink) {
            certDriveLink.href = DRIVE_CERTS_URL;
            certDriveLink.hidden = false;
          }
          certProofPills.innerHTML = CERTIFICATE_PROOFS
            .map((proof, idx) => `<button class="cert-proof-pill ${idx === 0 ? "is-active" : ""}" type="button" data-proof-idx="${idx}">${proof.label}</button>`)
            .join("");
          showCertificateProof(CERTIFICATE_PROOFS[0]);
          certProofPills.querySelectorAll(".cert-proof-pill").forEach((pill) => {
            pill.addEventListener("click", () => {
              const p = CERTIFICATE_PROOFS[Number(pill.dataset.proofIdx)];
              certProofPills.querySelectorAll(".cert-proof-pill").forEach((el) => el.classList.toggle("is-active", el === pill));
              showCertificateProof(p);
            });
          });
        } else {
          certProofSection.hidden = true;
          certProofViewer.hidden = true;
          certProofViewer.innerHTML = "";
          if (certDriveLink) certDriveLink.hidden = true;
        }
      }

      openModal(certModal, btn);
    });
  });

  /* ------------------------------------------------------------------------
     5. 3D Studio Monitor — 25 Core Skills Grid & Scroll-Zoom Rig
     ------------------------------------------------------------------------ */
  const FALLBACK_SVGS = {
    python: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M17.8 4c-5.8 0-5.4 2.5-5.4 2.5v2.6h5.5v.8H10.2S6.5 9.5 6.5 15.4c0 5.9 3.2 5.7 3.2 5.7h1.9v-2.7s-.1-3.2 3.1-3.2h5.4s3 0 3-2.9V7.1S23.6 4 17.8 4Zm-3 1.8a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="#3776AB"/><path d="M18.2 32c5.8 0 5.4-2.5 5.4-2.5v-2.6h-5.5v-.8h7.7s3.7.4 3.7-5.5c0-5.9-3.2-5.7-3.2-5.7h-1.9v2.7s.1 3.2-3.1 3.2h-5.4s-3 0-3 2.9v5.2S12.4 32 18.2 32Zm3-1.8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" fill="#FFD43B"/></svg>',
    c: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><polygon points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5" fill="#283593"/><path d="M23.2 21.5a6.5 6.5 0 1 1 0-7l-2.6 1.5a3.5 3.5 0 1 0 0 4l2.6 1.5Z" fill="#E2E8F0"/></svg>',
    cpp: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><polygon points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5" fill="#00599C"/><path d="M18.5 21.3a6.2 6.2 0 1 1 0-6.6l-2.4 1.4a3.4 3.4 0 1 0 0 3.8l2.4 1.4Z" fill="#FFFFFF"/><path d="M22.5 16.2v3.6M20.7 18h3.6M27.3 16.2v3.6M25.5 18h3.6" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/></svg>',
    embeddedC: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M13 4v3M18 4v3M23 4v3M13 29v3M18 29v3M23 29v3M4 13h3M4 18h3M4 23h3M29 13h3M29 18h3M29 23h3" stroke="#60A5FA" stroke-width="2" stroke-linecap="round"/><rect x="8" y="8" width="20" height="20" rx="4" fill="#1E293B" stroke="#4F7DF3" stroke-width="2"/><path d="M21.4 20.8a4.8 4.8 0 1 1 0-5.6l-1.9 1.1a2.6 2.6 0 1 0 0 3.4l1.9 1.1Z" fill="#93C5FD"/></svg>',
    ml: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><line x1="9" y1="11" x2="26" y2="9" stroke="#FDBA74" stroke-width="1.8"/><line x1="9" y1="11" x2="18" y2="26" stroke="#FB923C" stroke-width="1.8"/><line x1="26" y1="9" x2="18" y2="26" stroke="#F97316" stroke-width="1.8"/><line x1="18" y1="26" x2="28" y2="24" stroke="#FDBA74" stroke-width="1.8"/><circle cx="9" cy="11" r="4" fill="#E85D2A"/><circle cx="26" cy="9" r="3.5" fill="#F59E0B"/><circle cx="18" cy="26" r="4.2" fill="#FF6E35"/><circle cx="28" cy="24" r="2.8" fill="#FBBF24"/></svg>',
    dl: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M8 11l10-4M8 11l10 7M8 11l10 14M8 25l10-18M8 25l10-7M8 25l10 0M18 7l10 11M18 18h10M18 25l10-7" stroke="#FB923C" stroke-width="1.4" stroke-opacity="0.75"/><circle cx="8" cy="11" r="3" fill="#FF6E35"/><circle cx="8" cy="25" r="3" fill="#FF6E35"/><circle cx="18" cy="7" r="2.8" fill="#F59E0B"/><circle cx="18" cy="18" r="2.8" fill="#F59E0B"/><circle cx="18" cy="25" r="2.8" fill="#F59E0B"/><circle cx="28" cy="18" r="3.4" fill="#FDE047"/></svg>',
    vision: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M6 11V7h4M26 7h4v4M30 25v4h-4M10 29H6v-4" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/><path d="M6 18s4.5-7 12-7 12 7 12 7-4.5 7-12 7-12-7-12-7Z" fill="#0F172A" stroke="#38BDF8" stroke-width="1.8"/><circle cx="18" cy="18" r="3.6" fill="#0EA5E9"/><circle cx="18" cy="18" r="1.4" fill="#E0F2FE"/></svg>',
    opencv: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 5a5.5 5.5 0 1 0 4.8 8.2L18 10.5V5Z" fill="#FF3D00"/><path d="M10.5 18a5.5 5.5 0 1 0 4.8 8.2L10.5 23.5V18Z" fill="#00E676"/><path d="M25.5 18a5.5 5.5 0 1 0 4.8 8.2L25.5 23.5V18Z" fill="#2979FF"/></svg>',
    yolo: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M6 12V7a1 1 0 0 1 1-1h5M24 6h5a1 1 0 0 1 1 1v5M30 24v5a1 1 0 0 1-1 1h-5M12 30H7a1 1 0 0 1-1-1v-5" stroke="#00D8FF" stroke-width="2.2" stroke-linecap="round"/><rect x="11" y="11" width="14" height="14" rx="2.5" stroke="#38BDF8" stroke-width="1.8" fill="#082F49"/><circle cx="18" cy="18" r="2.6" fill="#00D8FF"/></svg>',
    preprocess: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><polygon points="6,8 30,8 21,19 21,28 15,30 15,19" fill="#10B981" fill-opacity="0.22" stroke="#10B981" stroke-width="2" stroke-linejoin="round"/><rect x="9" y="11" width="4" height="2.5" rx="1" fill="#34D399"/><rect x="16" y="11" width="4" height="2.5" rx="1" fill="#6EE7B7"/><rect x="23" y="11" width="4" height="2.5" rx="1" fill="#34D399"/></svg>',
    fastapi: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="14" fill="#009688"/><polygon points="19.5,8 12.5,19.5 17.5,19.5 16,28 23.5,16.5 18.5,16.5" fill="#FFFFFF"/></svg>',
    api: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><line x1="11" y1="18" x2="25" y2="10" stroke="#818CF8" stroke-width="2"/><line x1="11" y1="18" x2="25" y2="26" stroke="#818CF8" stroke-width="2"/><circle cx="9" cy="18" r="4" fill="#6366F1"/><circle cx="26" cy="10" r="3.5" fill="#A5B4FC"/><circle cx="26" cy="26" r="3.5" fill="#38BDF8"/></svg>',
    json: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M13 7c-2.5 0-3.5 1.4-3.5 3.8v4c0 1.6-1.2 2.7-2.8 3.2 1.6.5 2.8 1.6 2.8 3.2v4c0 2.4 1 3.8 3.5 3.8" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/><path d="M23 7c2.5 0 3.5 1.4 3.5 3.8v4c0 1.6 1.2 2.7 2.8 3.2-1.6.5-2.8 1.6-2.8 3.2v4c0 2.4-1 3.8-3.5 3.8" stroke="#FBBF24" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="14" r="1.6" fill="#FDE68A"/><circle cx="18" cy="22" r="1.6" fill="#FDE68A"/></svg>',
    pixhawk: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="7" y="7" width="22" height="22" rx="5" fill="#1E293B" stroke="#FF5B1E" stroke-width="2"/><polygon points="18,11 23.5,24 18,20.8 12.5,24" fill="#FF5B1E"/><path d="M18 4v3M18 29v3M4 18h3M29 18h3" stroke="#FDBA74" stroke-width="1.8" stroke-linecap="round"/></svg>',
    ardupilot: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="3.5" stroke="#F59E0B" stroke-width="1.8"/><circle cx="27" cy="9" r="3.5" stroke="#F59E0B" stroke-width="1.8"/><circle cx="9" cy="27" r="3.5" stroke="#F59E0B" stroke-width="1.8"/><circle cx="27" cy="27" r="3.5" stroke="#F59E0B" stroke-width="1.8"/><line x1="11.5" y1="11.5" x2="24.5" y2="24.5" stroke="#FDE68A" stroke-width="2"/><line x1="24.5" y1="11.5" x2="11.5" y2="24.5" stroke="#FDE68A" stroke-width="2"/><circle cx="18" cy="18" r="4.2" fill="#EF4444"/></svg>',
    lidar: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="12.5" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="1.6"/><circle cx="18" cy="18" r="7.5" stroke="#38BDF8" stroke-opacity="0.65" stroke-width="1.6"/><path d="M18 18 L27 9 A12.5 12.5 0 0 1 30.5 18 Z" fill="#38BDF8" fill-opacity="0.35"/><line x1="18" y1="18" x2="27.5" y2="8.5" stroke="#7DD3FC" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="18" r="2.6" fill="#0EA5E9"/></svg>',
    ros: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="2.6" fill="#60A5FA"/><circle cx="18" cy="10" r="2.6" fill="#93C5FD"/><circle cx="26" cy="10" r="2.6" fill="#60A5FA"/><circle cx="10" cy="18" r="2.6" fill="#93C5FD"/><circle cx="18" cy="18" r="2.6" fill="#FFFFFF"/><circle cx="26" cy="18" r="2.6" fill="#93C5FD"/><circle cx="10" cy="26" r="2.6" fill="#60A5FA"/><circle cx="18" cy="26" r="2.6" fill="#93C5FD"/><circle cx="26" cy="26" r="2.6" fill="#60A5FA"/></svg>',
    gazebo: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><polygon points="18,4 30,11 30,25 18,32 6,25 6,11" fill="#FF6B00" fill-opacity="0.18" stroke="#FF6B00" stroke-width="2"/><path d="M6 11l12 7 12-7M18 18v14" stroke="#FB923C" stroke-width="1.8"/><circle cx="18" cy="18" r="3" fill="#FF6B00"/></svg>',
    rpi: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 11c-2.5-3.2-6-2.8-6-2.8s.2 3.2 3.5 4.2" fill="#4ADE80"/><path d="M18 11c2.5-3.2 6-2.8 6-2.8s-.2 3.2-3.5 4.2" fill="#22C55E"/><rect x="10" y="12" width="16" height="17" rx="6" fill="#C51A4A"/><circle cx="15" cy="18" r="2" fill="#F43F5E"/><circle cx="21" cy="18" r="2" fill="#F43F5E"/><circle cx="18" cy="23.5" r="2" fill="#F43F5E"/></svg>',
    esp32: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="13" stroke="#E7352C" stroke-width="2.2"/><path d="M11 18a7 7 0 0 1 11.8-5" stroke="#F87171" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="18" r="4" fill="#E7352C"/><circle cx="25" cy="12" r="2" fill="#FCA5A5"/></svg>',
    arduino: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M25.5 12.5c5.8 0 5.8 11 0 11-5.8 0-9.2-11-15-11-5.8 0-5.8 11 0 11 5.8 0 9.2-11 15-11Z" stroke="#00979D" stroke-width="2.8"/><path d="M9 18h3M24 18h3M25.5 16.5v3" stroke="#5EEAD4" stroke-width="1.8" stroke-linecap="round"/></svg>',
    blender: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M7 18h10M12 11l6 5" stroke="#EA7600" stroke-width="2.8" stroke-linecap="round"/><circle cx="20" cy="20" r="8" fill="#EA7600"/><circle cx="20" cy="20" r="4.2" fill="#FFFFFF"/><circle cx="20" cy="20" r="2.2" fill="#265787"/></svg>',
    fusion: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><polygon points="10,6 28,6 24,12 16,12 16,16 24,16 21,21 16,21 16,30 10,30" fill="#FF6D00"/><polygon points="24,12 28,6 28,12" fill="#FF9E40"/></svg>',
    onshape: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><polygon points="18,4 30,11 18,18 6,11" fill="#60A5FA"/><polygon points="6,11 18,18 18,32 6,25" fill="#2563EB"/><polygon points="30,11 30,25 18,32 18,18" fill="#10B981"/><polygon points="18,12 23,15 23,21 18,24 13,21 13,15" fill="#07090F"/></svg>',
    sql: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><ellipse cx="18" cy="9" rx="10" ry="3.8" fill="#38BDF8"/><path d="M8 9v8c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8V9" fill="#0284C7" stroke="#7DD3FC" stroke-width="1.4"/><path d="M8 17v8c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-8" fill="#0369A1" stroke="#38BDF8" stroke-width="1.4"/><rect x="9" y="19" width="18" height="8" rx="2.5" fill="#07090F" fill-opacity="0.82"/><text x="18" y="25" text-anchor="middle" font-family="monospace" font-size="6.5" font-weight="700" fill="#7DD3FC">SQL</text></svg>'
  };

  const CORE_SKILLS = [
    {
      label: "Python",
      detail: "Python",
      meta: "Core language",
      color: "#3776AB",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      fallback: "python"
    },
    {
      label: "C",
      detail: "C",
      meta: "Systems language",
      color: "#A8B9CC",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
      fallback: "c"
    },
    {
      label: "C++",
      detail: "C++",
      meta: "Systems & robotics",
      color: "#00599C",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
      fallback: "cpp"
    },
    {
      label: "Embedded C",
      detail: "Embedded C",
      meta: "Microcontroller firmware",
      color: "#4F7DF3",
      fallback: "embeddedC"
    },
    {
      label: "Machine Learning",
      detail: "Machine Learning fundamentals",
      meta: "Applied ML",
      color: "#E85D2A",
      fallback: "ml"
    },
    {
      label: "Deep Learning",
      detail: "Deep Learning fundamentals",
      meta: "Neural networks",
      color: "#FF6E35",
      fallback: "dl"
    },
    {
      label: "Computer Vision",
      detail: "Computer Vision",
      meta: "Visual perception",
      color: "#38BDF8",
      fallback: "vision"
    },
    {
      label: "OpenCV",
      detail: "OpenCV",
      meta: "Frame & vision pipeline",
      color: "#5C3EE8",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg",
      fallback: "opencv"
    },
    {
      label: "YOLOv5",
      detail: "YOLOv5",
      meta: "Edge object detection",
      color: "#00D8FF",
      img: "https://cdn.simpleicons.org/yolo/00D8FF",
      fallback: "yolo"
    },
    {
      label: "Data Preprocessing",
      detail: "Data preprocessing fundamentals",
      meta: "Feature & data prep",
      color: "#10B981",
      fallback: "preprocess"
    },
    {
      label: "FastAPI",
      detail: "FastAPI",
      meta: "Python web APIs",
      color: "#009688",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      fallback: "fastapi"
    },
    {
      label: "API Integration",
      detail: "API integration concepts",
      meta: "Backend workflows",
      color: "#6366F1",
      fallback: "api"
    },
    {
      label: "JSON / CSV",
      detail: "JSON/CSV handling",
      meta: "Structured data",
      color: "#F59E0B",
      img: "https://cdn.simpleicons.org/json/F59E0B",
      fallback: "json"
    },
    {
      label: "Pixhawk",
      detail: "Pixhawk",
      meta: "Autopilot hardware",
      color: "#FF5B1E",
      fallback: "pixhawk"
    },
    {
      label: "ArduPilot",
      detail: "ArduPilot",
      meta: "Autonomous navigation",
      color: "#F59E0B",
      fallback: "ardupilot"
    },
    {
      label: "RPLIDAR",
      detail: "RPLIDAR",
      meta: "2D laser scanning",
      color: "#38BDF8",
      fallback: "lidar"
    },
    {
      label: "ROS 2 Humble",
      detail: "Basic ROS 2 Humble",
      meta: "Robotics middleware",
      color: "#60A5FA",
      img: "https://cdn.simpleicons.org/ros/60A5FA",
      fallback: "ros"
    },
    {
      label: "Gazebo",
      detail: "Basic Gazebo",
      meta: "Robot simulation",
      color: "#FF6B00",
      fallback: "gazebo"
    },
    {
      label: "Raspberry Pi 4",
      detail: "Raspberry Pi 4",
      meta: "Edge SBC compute",
      color: "#C51A4A",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/raspberrypi/raspberrypi-original.svg",
      fallback: "rpi"
    },
    {
      label: "ESP32",
      detail: "ESP32",
      meta: "Connected MCU",
      color: "#E7352C",
      img: "https://cdn.simpleicons.org/espressif/E7352C",
      fallback: "esp32"
    },
    {
      label: "Arduino",
      detail: "Arduino",
      meta: "Embedded prototyping",
      color: "#00979D",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg",
      fallback: "arduino"
    },
    {
      label: "Blender",
      detail: "Blender",
      meta: "3D modelling & animation",
      color: "#EA7600",
      img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg",
      fallback: "blender"
    },
    {
      label: "Fusion 360",
      detail: "Fusion 360",
      meta: "Parametric 3D CAD",
      color: "#FF6D00",
      fallback: "fusion"
    },
    {
      label: "Onshape",
      detail: "Onshape",
      meta: "Cloud CAD assemblies",
      color: "#3B82F6",
      fallback: "onshape"
    },
    {
      label: "SQL",
      detail: "Basic SQL knowledge from coursework",
      meta: "Relational queries",
      color: "#38BDF8",
      fallback: "sql"
    }
  ];

  const skillsGrid = document.getElementById("skills-screen-grid");
  const skillInspectorName = document.getElementById("skill-inspector-name");
  const skillInspectorMeta = document.getElementById("skill-inspector-meta");
  const defaultMetaText = `${CORE_SKILLS.length} tools & technologies`;

  let activeSkillLabel = null;

  const setDefaultInspector = () => {
    if (skillInspectorName) skillInspectorName.textContent = "Hover an icon to inspect";
    if (skillInspectorMeta) skillInspectorMeta.textContent = defaultMetaText;
  };

  const inspectSkill = (skill) => {
    if (skillInspectorName) skillInspectorName.textContent = skill.detail;
    if (skillInspectorMeta) skillInspectorMeta.textContent = skill.meta;
  };

  if (skillsGrid) {
    skillsGrid.innerHTML = "";

    CORE_SKILLS.forEach((skill) => {
      const tile = document.createElement("button");
      tile.className = "skill-tile";
      tile.type = "button";
      tile.style.setProperty("--skill", skill.color);
      tile.dataset.skill = skill.label;
      tile.setAttribute("aria-label", skill.detail);

      const iconWrap = document.createElement("span");
      iconWrap.className = "skill-tile__icon";

      if (skill.img) {
        const img = document.createElement("img");
        img.alt = skill.label;
        img.loading = "eager";
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        img.addEventListener("error", () => {
          iconWrap.innerHTML = FALLBACK_SVGS[skill.fallback] || "";
        });
        img.src = skill.img;
        iconWrap.appendChild(img);
      } else {
        iconWrap.innerHTML = FALLBACK_SVGS[skill.fallback] || "";
      }

      const nameEl = document.createElement("span");
      nameEl.className = "skill-tile__name";
      nameEl.textContent = skill.label;

      tile.append(iconWrap, nameEl);

      tile.addEventListener("pointerenter", () => inspectSkill(skill));
      tile.addEventListener("focus", () => inspectSkill(skill));

      tile.addEventListener("click", () => {
        const wasActive = tile.classList.contains("is-active");
        skillsGrid.querySelectorAll(".skill-tile.is-active").forEach((el) => {
          el.classList.remove("is-active");
        });
        if (wasActive) {
          activeSkillLabel = null;
          setDefaultInspector();
        } else {
          tile.classList.add("is-active");
          activeSkillLabel = skill.label;
          inspectSkill(skill);
        }
      });

      skillsGrid.appendChild(tile);
    });

    skillsGrid.addEventListener("pointerleave", () => {
      const pinned = CORE_SKILLS.find((s) => s.label === activeSkillLabel);
      if (pinned) {
        inspectSkill(pinned);
      } else {
        setDefaultInspector();
      }
    });

    setDefaultInspector();
  }

  /* 3D Scroll-Zoom Studio Monitor Animation */
  const monitorRunway = document.getElementById("monitor-runway");
  const monitorRig = document.getElementById("monitor-rig");

  if (monitorRunway && monitorRig) {
    let currentD = 0;
    let targetD = 0;
    let monitorRaf = null;

    const computeMonitorTarget = () => {
      const rect = monitorRunway.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = ((rect.top + rect.height * 0.5) - vh * 0.52) / (vh * 0.65);
      return Math.min(1, Math.max(-1, raw));
    };

    const applyMonitorPose = (d) => {
      const absD = Math.abs(d);
      let signed = 0;
      if (absD >= 0.28) {
        const ramp = (absD - 0.28) / 0.72;
        const eased = ramp * ramp * (3 - 2 * ramp);
        signed = Math.sign(d) * eased;
      }

      const mag = Math.abs(signed);
      const sc = 1 - mag * 0.14;
      const tz = -mag * 95;
      const rx = signed * 11;
      const ry = -signed * 5;
      const op = 1 - mag * 0.28;

      monitorRig.style.transform = `perspective(1800px) translate3d(0, 0, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      monitorRig.style.opacity = op.toFixed(3);
    };

    const resetMonitorPose = () => {
      if (monitorRaf) {
        cancelAnimationFrame(monitorRaf);
        monitorRaf = null;
      }
      monitorRig.style.transform = "";
      monitorRig.style.opacity = "";
    };

    const tickMonitor = () => {
      if (reducedMotion || window.innerWidth <= 900) {
        resetMonitorPose();
        return;
      }
      currentD += (targetD - currentD) * 0.16;
      if (Math.abs(targetD - currentD) < 0.0005) {
        currentD = targetD;
        applyMonitorPose(currentD);
        monitorRaf = null;
        return;
      }
      applyMonitorPose(currentD);
      monitorRaf = requestAnimationFrame(tickMonitor);
    };

    const scheduleMonitorUpdate = () => {
      if (reducedMotion || window.innerWidth <= 900) {
        resetMonitorPose();
        return;
      }
      targetD = computeMonitorTarget();
      if (!monitorRaf) {
        monitorRaf = requestAnimationFrame(tickMonitor);
      }
    };

    if (reducedMotion || window.innerWidth <= 900) {
      resetMonitorPose();
    } else {
      currentD = computeMonitorTarget();
      targetD = currentD;
      applyMonitorPose(currentD);
    }

    window.addEventListener("scroll", scheduleMonitorUpdate, { passive: true });
    window.addEventListener("resize", scheduleMonitorUpdate);
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (Fail-Open: visible unless .reveal-ready active)
     ------------------------------------------------------------------------ */
  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".section-header-split, .exp-card, .workshop-card, .workflow-col, .contact-form, .stat-block"
    );
    document.documentElement.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-revealed");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Tailored Resume Shortcut, Copy Email & Mailto Contact Form
     ------------------------------------------------------------------------ */
  const contactSection = document.getElementById("contact");
  const contactName = document.getElementById("contact-name");
  const contactEmail = document.getElementById("contact-email");
  const contactType = document.getElementById("contact-type");
  const contactLocation = document.getElementById("contact-location");
  const contactDetails = document.getElementById("contact-details");
  const formFeedback = document.getElementById("form-feedback");

  const tailoredResumeBtn = document.getElementById("tailored-resume-btn");
  if (tailoredResumeBtn) {
    tailoredResumeBtn.addEventListener("click", () => {
      if (contactType) contactType.value = "Resume Request";
      if (contactDetails && !contactDetails.value.trim()) {
        contactDetails.value = "Requesting a tailored resume version for [Role / Company].";
      }
      if (formFeedback) {
        formFeedback.textContent = "Pre-filled inquiry for a tailored resume. Add your name and email above, or use the direct Resume (PDF) link.";
      }
      if (contactName) {
        contactName.focus();
      } else if (contactSection) {
        contactSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    });
  }

  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "patelatharv30@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
        if (formFeedback) formFeedback.textContent = "Email address copied to clipboard: patelatharv30@gmail.com";
        setTimeout(() => {
          copyBtn.textContent = "Copy Email";
        }, 2200);
      } catch {
        if (formFeedback) formFeedback.textContent = "Email: patelatharv30@gmail.com";
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (contactName?.value || "").trim();
      const email = (contactEmail?.value || "").trim();
      const type = contactType?.value || "Engineering Inquiry";
      const location = (contactLocation?.value || "").trim();
      const details = (contactDetails?.value || "").trim();

      if (!name || !email || !details) {
        if (formFeedback) {
          formFeedback.textContent = "Please fill in your name, email address, and project/role details.";
        }
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${type} — ${name}`);
      const lines = [
        `Name: ${name}`,
        `Reply Email: ${email}`,
        `Inquiry Type: ${type}`,
        location ? `Location / Timeline: ${location}` : null,
        "",
        "Details:",
        details
      ].filter((line) => line !== null);

      const body = encodeURIComponent(lines.join("\n"));
      window.location.href = `mailto:patelatharv30@gmail.com?subject=${subject}&body=${body}`;
      if (formFeedback) {
        formFeedback.textContent = "Opening your email client with a pre-filled message to patelatharv30@gmail.com.";
      }
    });
  }
})();
