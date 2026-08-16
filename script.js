// header scroll state
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  // mobile nav
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // project case studies
  const caseStudies = {
    bi: {
      cat: "FLAGSHIP PROJECT · BUSINESS INTELLIGENCE",
      title: "AI Business Intelligence Platform",
      tags: ["Business Analysis", "Data Analysis", "AI", "Business Intelligence"],
      overview: "A large-scale, full-stack business intelligence platform built as a portfolio project to explore how forecasting, anomaly detection, and AI-generated summaries can support faster business decisions.",
      problem: "Business decision-makers often have data spread across systems, but not the time to dig through it. Raw numbers without context or narrative are hard to act on quickly.",
      objective: "Design a platform that not only visualizes business data, but explains it — surfacing forecasts, flagging anomalies, and generating plain-language executive summaries.",
      approach: "The platform combines classical machine learning models with a language model layer. Scikit-learn handles forecasting, anomaly detection, and churn prediction on structured business data, while the Anthropic Claude API turns those outputs into readable executive summaries.",
      solution: "A FastAPI backend serves ML-driven insights to a React and TypeScript frontend, backed by PostgreSQL and containerized with Docker for consistent deployment. The result is a dashboard that pairs numbers with narrative.",
      features: [
        "Forecasting, anomaly detection, and churn prediction via Scikit-learn",
        "AI-generated executive summaries via the Anthropic Claude API",
        "FastAPI backend with a React + TypeScript frontend",
        "PostgreSQL data layer, containerized with Docker"
      ],
      learned: "How to connect a machine learning layer to a language layer so that business data doesn't just get visualized — it gets explained.",
      tools: ["Python", "Scikit-learn", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "Claude API"],
      visual: "kpi"
    },
    retail: {
      cat: "CASE STUDY · RETAIL ANALYTICS",
      title: "Retail Intelligence Platform",
      tags: ["Business Analysis", "Retail", "Data Visualization", "Product Design"],
      overview: "A simulated, production-style Enterprise Retail Intelligence Platform built to practice thinking like a data analyst inside a nationwide retail business — from raw transactions to an executive-ready dashboard.",
      problem: "A retail organization with data spread across stores, products, and customers struggles to see performance clearly — which stores, products, and segments are actually driving results.",
      objective: "Build a structured data foundation and a decision-support dashboard that gives business users a clear, trustworthy view of sales, margin, and inventory performance.",
      approach: "Working from the perspective of Business User → Requirement → Information → Interface → Decision, I designed a star-schema data warehouse (fact_sales, dim_customer, dim_product, dim_store, dim_date, fact_inventory) in PostgreSQL, with Python (Pandas, NumPy) handling data generation and ETL.",
      solution: "On top of the warehouse sits a multi-page Power BI executive dashboard covering revenue, margin, customer value, inventory turnover, and regional performance, supported by Excel-based analysis for ad hoc questions.",
      features: [
        "Star-schema PostgreSQL data warehouse with a Python ETL pipeline",
        "KPIs including revenue, gross margin, CLV, AOV, and inventory turnover",
        "Customer segmentation, product ranking, and regional comparison",
        "Multi-page Power BI executive dashboard"
      ],
      learned: "How to move from a business question to a schema design to a dashboard that a stakeholder could actually use to make a decision.",
      tools: ["PostgreSQL", "Python", "Pandas", "NumPy", "SQL", "Power BI", "Excel"],
      visual: "chart"
    },
    ims: {
      cat: "CASE STUDY · OPERATIONS SYSTEM",
      title: "Inventory Management System — CachePrint",
      tags: ["Business Analysis", "Process Improvement", "Inventory", "Web Application"],
      overview: "A three-tier inventory management system built for a real custom jersey and sublimation printing business, addressing a practical operational problem: knowing what stock is actually on hand.",
      problem: "The business relied on informal, manual tracking of ink, blanks, and materials — making it easy to run short on stock mid-order without warning, including tracking ink usage down to the milliliter across cartridge sizes.",
      objective: "Build a system that gives the business owner clear, structured visibility into inventory levels, so operational decisions are based on actual data rather than memory.",
      approach: "I mapped the real workflow first — including researching how to convert ink cartridge inventory into milliliters for accurate usage tracking — then designed a three-tier system: a React and Vite frontend, a Node.js/Express backend, and MongoDB for data storage.",
      solution: "The result is an 18-page frontend application with JWT authentication and a full backend, giving the business a working system to track stock, flag low inventory, and support day-to-day operations. A companion ink-tracking calculator supports the same operational problem.",
      features: [
        "18 frontend pages covering the full inventory workflow",
        "JWT-authenticated Node.js/Express backend",
        "MongoDB data layer with Mongoose ODM",
        "Companion ink inventory calculator (cartridge-to-milliliter conversion)"
      ],
      learned: "Working through real technical friction — MongoDB `_id` vs `.id` mismatches, string vs. ObjectId handling, and frontend context management — while keeping the focus on the actual business problem the system needed to solve.",
      tools: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
      visual: "table"
    }
  };

  const visualHTML = {
    kpi: `<div class="mock-kpi-row">
            <div class="mock-kpi"><div class="k-label">REVENUE TREND</div><div class="k-val up">▲ Forecast</div></div>
            <div class="mock-kpi"><div class="k-label">CHURN RISK</div><div class="k-val">Flagged</div></div>
            <div class="mock-kpi"><div class="k-label">ANOMALIES</div><div class="k-val">3 open</div></div>
          </div>
          <div class="mock-chart" style="height:160px;">
            <div class="bar" style="height:40%"></div><div class="bar" style="height:65%"></div>
            <div class="bar" style="height:35%"></div><div class="bar" style="height:80%"></div>
            <div class="bar" style="height:55%"></div><div class="bar" style="height:70%"></div>
            <div class="bar" style="height:90%"></div><div class="bar" style="height:60%"></div>
          </div>
          <div class="mock-ai"><span class="ai-tag">AI SUMMARY —</span> demo data · pattern shows seasonal lift in Q3, flagged for review</div>`,
    chart: `<div class="mock-kpi-row">
            <div class="mock-kpi"><div class="k-label">GROSS MARGIN</div><div class="k-val">Tracked</div></div>
            <div class="mock-kpi"><div class="k-label">TOP STORE</div><div class="k-val">Ranked</div></div>
            <div class="mock-kpi"><div class="k-label">TURNOVER</div><div class="k-val">Monitored</div></div>
          </div>
          <div class="mock-chart" style="height:160px;">
            <div class="bar" style="height:50%"></div><div class="bar" style="height:30%"></div>
            <div class="bar" style="height:75%"></div><div class="bar" style="height:45%"></div>
            <div class="bar" style="height:85%"></div><div class="bar" style="height:60%"></div>
            <div class="bar" style="height:40%"></div><div class="bar" style="height:70%"></div>
          </div>`,
    table: `<div class="mock-table" style="height:220px;">
            <div class="mock-row"><span>Jersey Blank — Navy</span><span class="stock-ok">In stock</span></div>
            <div class="mock-row"><span>Sublimation Ink — Cyan</span><span class="stock-low">Low stock</span></div>
            <div class="mock-row"><span>Transfer Paper A4</span><span class="stock-ok">In stock</span></div>
            <div class="mock-row"><span>Jersey Blank — White</span><span class="stock-low">Low stock</span></div>
            <div class="mock-row"><span>Heat Press Tape</span><span class="stock-ok">In stock</span></div>
            <div class="mock-row"><span>Sublimation Ink — Magenta</span><span class="stock-ok">In stock</span></div>
          </div>`
  };

  const overlay = document.getElementById('modalOverlay');
  const modalBody = document.getElementById('modalBody');
  const modalVisual = document.getElementById('modalVisual');
  const modalClose = document.getElementById('modalClose');

  function openCaseStudy(key) {
    const d = caseStudies[key];
    if (!d) return;
    modalVisual.innerHTML = visualHTML[d.visual];
    modalBody.innerHTML = `
      <div class="tags">${d.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <h3 id="modalTitle">${d.title}</h3>
      <div class="modal-cat">${d.cat}</div>
      <div class="modal-section"><div class="m-label">Overview</div><p>${d.overview}</p></div>
      <div class="modal-section"><div class="m-label">The Challenge</div><p>${d.problem}</p></div>
      <div class="modal-section"><div class="m-label">Objective</div><p>${d.objective}</p></div>
      <div class="modal-section"><div class="m-label">The Approach</div><p>${d.approach}</p></div>
      <div class="modal-section"><div class="m-label">The Solution</div><p>${d.solution}</p></div>
      <div class="modal-section"><div class="m-label">Key Features</div><ul>${d.features.map(f => `<li>${f}</li>`).join('')}</ul></div>
      <div class="modal-section"><div class="m-label">What I Learned</div><p>${d.learned}</p></div>
      <div class="modal-section"><div class="m-label">Technologies</div><div class="modal-tools">${d.tools.map(t => `<span class="tool-chip">${t}</span>`).join('')}</div></div>
    `;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }
  function closeCaseStudy() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.project[data-project]').forEach(p => {
    p.addEventListener('click', () => openCaseStudy(p.dataset.project));
    p.setAttribute('tabindex', '0');
    p.setAttribute('role', 'button');
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCaseStudy(p.dataset.project); } });
  });
  modalClose.addEventListener('click', closeCaseStudy);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCaseStudy(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeCaseStudy(); });

  // custom cursor — fine-pointer, non-touch devices only
  const canHover = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canHover) {
    document.documentElement.classList.add('has-custom-cursor');

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    const label = document.createElement('span');
    label.className = 'cursor-label';
    ring.appendChild(label);
    document.body.append(dot, ring);

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%,-50%)`;
      if (reduceMotion) {
        ringX = mouseX; ringY = mouseY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%,-50%)`;
      }
    });

    if (!reduceMotion) {
      function trail() {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%,-50%)`;
        requestAnimationFrame(trail);
      }
      requestAnimationFrame(trail);
    }

    document.addEventListener('mouseleave', () => ring.classList.add('is-hidden'));
    document.addEventListener('mouseenter', () => ring.classList.remove('is-hidden'));

    // state changes on interactive targets
    const linkTargets = 'a, button, .icon-btn, [role="button"]:not([data-project])';
    document.querySelectorAll(linkTargets).forEach(el => {
      el.addEventListener('mouseenter', () => { ring.classList.add('is-link'); label.textContent = ''; });
      el.addEventListener('mouseleave', () => ring.classList.remove('is-link'));
    });

    document.querySelectorAll('.project[data-project]').forEach(el => {
      el.addEventListener('mouseenter', () => { ring.classList.add('is-project'); label.textContent = 'VIEW'; });
      el.addEventListener('mouseleave', () => { ring.classList.remove('is-project'); label.textContent = ''; });
    });
  }
