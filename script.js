(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Verified Portfolio Data (strictly grounded in supplied portfolio content)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    rover: {
      kicker: "Featured · Robotics / Embedded",
      title: "Autonomous Agricultural Fertilizer Rover",
      img: "assets/project-fertilizer-rover.jpg",
      alt: "Autonomous Agricultural Fertilizer Rover studio render showing Pixhawk, GPS mast and LiDAR scan rings",
      desc: "Contributed to an autonomous agricultural rover concept integrating Pixhawk, ArduPilot, GPS/IMU and LiDAR-related sensing. Worked on navigation and mission-planning workflows and supported waypoint-based field testing.",
      highlights: [
        "Patent Filed",
        "Pixhawk + ArduPilot",
        "GPS / IMU Fusion",
        "LiDAR Sensing",
        "Waypoint Field Testing"
      ],
      tags: ["Pixhawk", "ArduPilot", "GPS / IMU", "LiDAR", "Patent Filed"],
      features: [
        "Autonomous waypoint navigation and mission-planning workflow configuration.",
        "Integration of GPS/IMU localization with LiDAR-related obstacle/environment sensing.",
        "Field-level waypoint testing and hardware-software validation across rover iterations.",
        "Initiative associated with Krashak Innovative Solutions and R&D planning."
      ],
      architecture: [
        "Flight / Rover Controller: Pixhawk running ArduPilot firmware.",
        "Positioning & Attitude: GPS receiver paired with onboard IMU telemetry.",
        "Perception Layer: LiDAR-related sensing for terrain/obstacle awareness.",
        "Mechanical & Actuation: Custom rover chassis and fertilizer-application subsystem."
      ]
    },
    yolov5: {
      kicker: "Computer Vision / Edge AI",
      title: "YOLOv5 Computer-Vision & Edge Detection",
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
    agenthire: {
      kicker: "AI Application Concept",
      title: "AgentHire AI — Candidate Matching",
      img: "assets/project-agenthire-ai.jpg",
      alt: "AgentHire AI dark glassmorphic candidate matching UI mockup",
      desc: "Worked on a candidate-screening concept that processes candidate profiles and job descriptions for relevance scoring, exploring embedding-based comparisons and ranking.",
      highlights: [
        "Semantic Embeddings",
        "Profile-to-JD Scoring",
        "Ranked Shortlisting",
        "Python Backend"
      ],
      tags: ["Python", "Candidate Matching", "Embeddings"],
      features: [
        "Structured ingestion of candidate resumes/profiles alongside job descriptions.",
        "Embedding-based semantic similarity comparison beyond exact keyword matching.",
        "Relevance scoring and candidate ranking workflow for faster screening review."
      ],
      architecture: [
        "Input Layer: Parsing candidate profiles and role requirement text.",
        "Vector Representation: Embedding generation for skills, experience, and JDs.",
        "Scoring Engine: Similarity computation and ranked relevance output in Python.",
        "Application Concept: Designed for structured recruiter/hiring evaluation."
      ]
    },
    resumetailor: {
      kicker: "Open-Source Web App · AI / FastAPI",
      title: "AI Resume Tailor — Open-Source Resume Tailoring",
      img: "assets/project-resume-tailor.jpg",
      alt: "AI Resume Tailor dark glassmorphic web application interface showing ATS keyword matching and one-page PDF/DOCX export",
      desc: "Built a web application that tailors a master resume to a supplied job description and generates a one-page resume and cover letter in PDF and DOCX formats.",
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
    ros2: {
      kicker: "Robotics Simulation",
      title: "ROS 2 & Robot Description Exploration",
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
        "Simulation Environment: Gazebo world setup and differential/mobile base testing.",
        "Middleware: ROS 2 Humble workspace and robot state publishing."
      ]
    },
    cad: {
      kicker: "Engineering Design",
      title: "3D & CAD Design Work",
      img: "assets/project-cad-design.jpg",
      alt: "3D CAD engineering render transitioning from parametric wireframe to anodized chassis",
      desc: "Technical design toolkit includes Fusion 360, Onshape and Blender for parametric mechanical parts, assemblies, and product visualization.",
      highlights: [
        "Fusion 360 Parametric",
        "Onshape Assemblies",
        "Blender Visualization",
        "Hardware Prototyping"
      ],
      tags: ["Blender", "Fusion 360", "Onshape"],
      features: [
        "Parametric 3D part modeling and assemblies in Fusion 360 and Onshape.",
        "Blender interior and environment scenes: Coffee Shop, Bedroom, and Gaming Room modelling.",
        "Blender Car Animation study alongside studio lighting and product visualization."
      ],
      architecture: [
        "Parametric CAD: Sketch-driven constraints and assemblies in Fusion 360 & Onshape.",
        "Visualization: Shading, lighting, and studio renders in Blender.",
        "Manufacturing Prep: Iterative design aligned with physical prototyping needs."
      ]
    }
  };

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
      meta: "Krashak Innovative Solutions · Agricultural Robotics",
      desc: "Patent filed for the Autonomous Agricultural Fertilizer Rover concept integrating autonomous navigation and precision sensing.",
      points: [
        "Integrates Pixhawk flight/rover control, ArduPilot, GPS/IMU, and LiDAR-related sensing.",
        "Covers autonomous mission-planning and agricultural field-application workflows."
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
      badge: "Institutional Honor",
      title: "Government Engineering College Bikaner Recognition",
      meta: "B.Tech Civil Engineering · Expected 2027 · CGPA 7.7/10",
      desc: "Recognized by Government Engineering College Bikaner for innovation in robotics and autonomous-systems integration.",
      points: [
        "Bridged civil engineering coursework with multidisciplinary hardware, robotics, and AI prototyping.",
        "Maintained a 7.7/10 CGPA while serving as CTO at Krashak Innovative Solutions."
      ]
    },
    certifications: {
      badge: "Verified Coursework",
      title: "NPTEL & Coursera Technical Certifications",
      meta: "Machine Learning, Deep Learning, Drones & Robotics",
      desc: "Completed structured technical certifications spanning artificial intelligence, visual computing, aerial systems, and robotics.",
      points: [
        "NPTEL: Machine Learning",
        "NPTEL: Deep Learning for Visual Computing",
        "NPTEL: Drone Systems & Control",
        "NPTEL: Robotics",
        "Coursera: Deep Learning Specialization"
      ]
    }
  };

  /* ------------------------------------------------------------------------
     1. Fixed Interactive Cyber-Physical / LiDAR Canvas Backdrop
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("frame-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scrollRatio = 0;
    let pointerX = 0.5;
    let pointerY = 0.4;
    let nodes = [];

    const initNodes = () => {
      const count = Math.min(68, Math.max(28, Math.floor((width * height) / 26000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: (i % 5 === 0) ? 2.4 : 1.4,
        accent: i % 7 === 0 ? "orange" : "cobalt"
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle obsidian radial wash
      const cx = width * (0.68 - scrollRatio * 0.16) + (pointerX - 0.5) * 40;
      const cy = height * (0.36 + scrollRatio * 0.22) + (pointerY - 0.5) * 30;

      const cobaltGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.48);
      cobaltGlow.addColorStop(0, "rgba(36, 107, 255, 0.22)");
      cobaltGlow.addColorStop(0.5, "rgba(36, 107, 255, 0.05)");
      cobaltGlow.addColorStop(1, "rgba(5, 2, 5, 0)");
      ctx.fillStyle = cobaltGlow;
      ctx.fillRect(0, 0, width, height);

      const ox = width * (0.24 + scrollRatio * 0.14);
      const oy = height * (0.68 - scrollRatio * 0.18);
      const orangeGlow = ctx.createRadialGradient(ox, oy, 10, ox, oy, Math.max(width, height) * 0.42);
      orangeGlow.addColorStop(0, "rgba(255, 91, 30, 0.16)");
      orangeGlow.addColorStop(0.55, "rgba(255, 91, 30, 0.03)");
      orangeGlow.addColorStop(1, "rgba(5, 2, 5, 0)");
      ctx.fillStyle = orangeGlow;
      ctx.fillRect(0, 0, width, height);

      // LiDAR concentric telemetry rings anchored around focal center
      const ringBase = Math.min(width, height) * 0.16;
      const sweepAngle = time * 0.00035 + scrollRatio * Math.PI * 1.4;
      for (let rIdx = 1; rIdx <= 4; rIdx++) {
        const radius = ringBase * rIdx * 0.9;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = rIdx % 2 === 0 ? "rgba(75, 139, 255, 0.09)" : "rgba(255, 255, 255, 0.05)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Active sweep arc
        ctx.beginPath();
        ctx.arc(cx, cy, radius, sweepAngle + rIdx * 0.5, sweepAngle + rIdx * 0.5 + 0.75);
        ctx.strokeStyle = rIdx === 2 ? "rgba(255, 91, 30, 0.36)" : "rgba(75, 139, 255, 0.28)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Neural / Spatial mesh nodes & edges
      const maxDist = 148;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.18;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(140, 180, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.accent === "orange"
          ? "rgba(255, 110, 53, 0.65)"
          : "rgba(130, 175, 255, 0.55)";
        ctx.fill();
      }

      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    };

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    resize();
    updateScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", (e) => {
      pointerX = e.clientX / Math.max(1, width);
      pointerY = e.clientY / Math.max(1, height);
    }, { passive: true });

    requestAnimationFrame(drawFrame);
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
     3. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-pill");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      setDrawerOpen(false);
    }
  });

  /* Project Architecture Modal */
  const projectModal = document.getElementById("project-modal");
  const openProjectModal = (key, trigger) => {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;

    document.getElementById("project-modal-img").src = data.img;
    document.getElementById("project-modal-img").alt = data.alt;
    document.getElementById("project-modal-kicker").textContent = data.kicker;
    document.getElementById("project-modal-title").textContent = data.title;
    document.getElementById("project-modal-desc").textContent = data.desc;

    const highlightsEl = document.getElementById("project-modal-highlights");
    highlightsEl.innerHTML = data.highlights
      .map((item) => `<span class="highlight-chip">${item}</span>`)
      .join("");

    const tagsEl = document.getElementById("project-modal-tags");
    tagsEl.innerHTML = data.tags
      .map((tag) => `<span class="tech-tag">${tag}</span>`)
      .join("");

    document.getElementById("project-modal-features").innerHTML = data.features
      .map((f) => `<li>${f}</li>`)
      .join("");

    document.getElementById("project-modal-arch").innerHTML = data.architecture
      .map((a) => `<li>${a}</li>`)
      .join("");

    openModal(projectModal, trigger);
  };

  document.querySelectorAll(".project-card").forEach((card) => {
    const key = card.dataset.project;
    const mediaBtn = card.querySelector(".project-card__media");
    const archBtn = card.querySelector("[data-open-project]");
    if (mediaBtn) {
      mediaBtn.addEventListener("click", () => openProjectModal(key, mediaBtn));
    }
    if (archBtn) {
      archBtn.addEventListener("click", () => openProjectModal(key, archBtn));
    }
  });

  /* Credential Modal */
  const certModal = document.getElementById("cert-modal");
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
      openModal(certModal, btn);
    });
  });

  /* ------------------------------------------------------------------------
     5. 4-Quadrant Tech Stack Accordions + Orbital Ring Sync
     ------------------------------------------------------------------------ */
  const QUAD_LABELS = {
    ai: "AI / ML & Vision",
    embedded: "Embedded & Systems",
    robotics: "Robotics & Simulation",
    cad: "3D CAD, Software & Site"
  };

  const paletteCards = document.querySelectorAll(".palette-card");
  const ringSegs = document.querySelectorAll(".ring-seg");
  const ringNodes = document.querySelectorAll(".ring-node");
  const orbitLabel = document.getElementById("orbit-active-label");

  const setActiveQuad = (quad) => {
    ringSegs.forEach((seg) => seg.classList.toggle("is-active", seg.dataset.quad === quad));
    ringNodes.forEach((node) => node.classList.toggle("is-active", node.dataset.quad === quad));
    if (orbitLabel && QUAD_LABELS[quad]) {
      orbitLabel.textContent = QUAD_LABELS[quad];
    }
  };

  paletteCards.forEach((card) => {
    const head = card.querySelector(".palette-card__head");
    const body = card.querySelector(".palette-card__body");
    const chevron = card.querySelector(".palette-card__chevron");
    const quad = card.dataset.quad;

    card.addEventListener("mouseenter", () => setActiveQuad(quad));

    if (head && body) {
      head.addEventListener("click", () => {
        const isOpen = card.classList.toggle("is-open");
        body.hidden = !isOpen;
        head.setAttribute("aria-expanded", String(isOpen));
        if (chevron) chevron.innerHTML = isOpen ? "&#9652;" : "&#9662;";
        setActiveQuad(quad);
      });
    }
  });

  /* ------------------------------------------------------------------------
     6. Request Resume Shortcut, Copy Email & Mailto Contact Form
     ------------------------------------------------------------------------ */
  const contactSection = document.getElementById("contact");
  const contactName = document.getElementById("contact-name");
  const contactEmail = document.getElementById("contact-email");
  const contactType = document.getElementById("contact-type");
  const contactLocation = document.getElementById("contact-location");
  const contactDetails = document.getElementById("contact-details");
  const formFeedback = document.getElementById("form-feedback");

  document.querySelectorAll(".js-request-resume").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (contactType) contactType.value = "Resume Request";
      if (contactDetails) {
        contactDetails.value = "Hi Atharv, I would like to request your latest resume for an upcoming engineering role.";
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      setTimeout(() => {
        if (contactName) contactName.focus({ preventScroll: true });
      }, 450);
    });
  });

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
