document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  root.setAttribute("data-theme", savedTheme);

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // 2. Mobile Nav
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger?.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // 3. Scroll Progress & Active Section Highlight
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (scrollTop >= top) currentId = sec.getAttribute("id");
    });
    navItems.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  });

  // 4. Reveal on Scroll + KPI Counter Animation
  const kpiAnimated = new Set();
  const animateKPI = (el) => {
    if (kpiAnimated.has(el)) return;
    kpiAnimated.add(el);
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const val = Math.floor(progress * target);
      el.textContent = `${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll(".kpi-value").forEach(animateKPI);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // 5. Copy to Clipboard & Toast
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  document.querySelectorAll(".copy-chip").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // 6. Case Study Modal
  const caseData = {
    audit: {
      badge: "COMPLIANCE AUDITING",
      title: "Pre-Submission Regulatory Gatekeeping & Consent Audit",
      org: "Teleminds Infotech Private Limited · Jan 2026 – Mar 2026",
      blocks: [
        {
          heading: "Operational Risk",
          body: "Converted outbound sales calls required strict adherence to Australian energy regulatory guidelines, mandatory disclosures, and verified customer consent before reaching client systems.",
        },
        {
          heading: "Control & Verification Workflow",
          body: "Audited 40+ converted sales calls daily (200+ weekly), evaluating customer eligibility, account details, and recorded consent to approve or reject submissions prior to final processing. Documented audit findings and delivered structured feedback to Australian clients and internal leads.",
        },
        {
          heading: "Measurable Outcome",
          body: "Maintained 98%+ audit accuracy and prevented non-compliant records from reaching client systems—reducing compliance discrepancies, chargebacks, and customer disputes by 15%+.",
        },
      ],
    },
    sap: {
      badge: "DATA INTEGRITY & CONTROLS",
      title: "SAP Customer & Billing Profile Integrity Control",
      org: "Tata Consultancy Services (TCS) · May 2026 – Present",
      blocks: [
        {
          heading: "Operational Risk",
          body: "High-volume customer records, billing profiles, and service accounts for a major Australian energy provider require continuous validation to prevent billing anomalies, privacy breaches, and regulatory escalations.",
        },
        {
          heading: "Control & Investigation Workflow",
          body: "Manage and validate 50+ customer records and billing profiles daily in SAP. Investigate complex account and billing discrepancies end-to-end while coordinating with operations, billing, and technical teams under strict SOPs and data privacy policies.",
        },
        {
          heading: "Measurable Outcome",
          body: "Sustained 99%+ SAP data accuracy, 85%+ First-Contact Resolution (FCR), and 98%+ adherence to client SLAs.",
        },
      ],
    },
    escalation: {
      badge: "ESCALATION & WORKFLOW",
      title: "Cross-Functional Escalation Triage & AC3 Rollout",
      org: "Teleperformance Global Services Pvt Ltd · May 2024 – Sep 2025",
      blocks: [
        {
          heading: "Operational Challenge",
          body: "International customer escalations required structured prioritization, transparent tracking, and seamless adoption of updated automated workflows across teams.",
        },
        {
          heading: "Execution & Coordination",
          body: "Tracked, prioritized, and resolved 35+ international customer escalations daily using enterprise ticketing systems, while collaborating across teams using AC3 to support new feature rollouts.",
        },
        {
          heading: "Measurable Outcome",
          body: "Delivered 95%+ SLA compliance with transparent case closure and smoother cross-functional adoption of automated workflows.",
        },
      ],
    },
  };

  const caseModal = document.getElementById("caseModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalOrg = document.getElementById("modalOrg");
  const modalBody = document.getElementById("modalBody");

  document.querySelectorAll(".case-card").forEach((card) => {
    card.addEventListener("click", () => {
      const data = caseData[card.dataset.case];
      if (!data) return;
      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalOrg.textContent = data.org;
      modalBody.innerHTML = data.blocks
        .map(
          (b) => `
          <div class="modal-block">
            <h4>${b.heading}</h4>
            <p>${b.body}</p>
          </div>`
        )
        .join("");
      caseModal.classList.add("open");
      caseModal.setAttribute("aria-hidden", "false");
    });
  });

  const closeCase = () => {
    caseModal.classList.remove("open");
    caseModal.setAttribute("aria-hidden", "true");
  };
  document.getElementById("closeCaseModal")?.addEventListener("click", closeCase);
  caseModal?.addEventListener("click", (e) => {
    if (e.target === caseModal) closeCase();
  });

  // 7. Contact Modal
  const contactModal = document.getElementById("contactModal");
  const openContact = () => {
    contactModal.classList.add("open");
    contactModal.setAttribute("aria-hidden", "false");
  };
  const closeContact = () => {
    contactModal.classList.remove("open");
    contactModal.setAttribute("aria-hidden", "true");
  };
  document.getElementById("openContactModal")?.addEventListener("click", openContact);
  document.getElementById("footerContactBtn")?.addEventListener("click", openContact);
  document.getElementById("closeContactModal")?.addEventListener("click", closeContact);
  contactModal?.addEventListener("click", (e) => {
    if (e.target === contactModal) closeContact();
  });

  // 8. Recruiter Quick-Brief Drawer
  const drawer = document.getElementById("recruiterDrawer");
  const qaAnswer = document.getElementById("qaAnswer");
  const qaMap = {
    aml: "<strong>AML / KYC Transferability:</strong> Manish has direct hands-on experience in regulatory compliance auditing, customer eligibility &amp; consent verification, pre-submission gatekeeping, SOP/data privacy adherence, and audit documentation—core operational skills behind CDD, EDD, and financial crime compliance.",
    sap: "<strong>SAP &amp; Data Integrity:</strong> At TCS, Manish validates 50+ customer records, billing profiles, and service accounts daily in SAP for an Australian energy provider, maintaining 99%+ data accuracy and resolving complex account discrepancies end-to-end.",
    metrics: "<strong>Key Verified Metrics:</strong> 99%+ SAP data accuracy · 98%+ audit &amp; SLA adherence · 200+ weekly compliance audits · 85%+ First-Contact Resolution (FCR) · 15%+ reduction in compliance discrepancies, chargebacks, and disputes.",
    edu: "<strong>Education &amp; Credentials:</strong> B.Tech in Computer Science &amp; Engineering from JIS College of Engineering (MAKAUT, 7.92 CGPA), Class XII (80.00%), Class X (79.91%), plus an 8th Year Senior Diploma in Drawing with Distinction.",
  };

  document.getElementById("openRecruiterDrawer")?.addEventListener("click", () => {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });
  document.getElementById("closeDrawer")?.addEventListener("click", () => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });

  document.querySelectorAll(".qa-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".qa-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      qaAnswer.innerHTML = qaMap[btn.dataset.qa] || "";
    });
  });

  // Escape key closes modals/drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCase();
      closeContact();
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
  });
});
