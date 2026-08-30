const NAV_ITEMS = [
  { href: "index.html", label: "Home", page: "home" },
  { href: "products.html", label: "Products", page: "products" },
  { href: "tablecloths.html", label: "Tablecloths", page: "tablecloths" },
  { href: "chair-covers.html", label: "Chair Covers", page: "chair-covers" },
  { href: "blankets.html", label: "Blankets", page: "blankets" },
  { href: "oem-odm.html", label: "OEM & ODM", page: "oem-odm" },
  { href: "about.html", label: "About", page: "about" },
  { href: "contact.html", label: "Contact", page: "contact" },
];

const CURRENT_PAGE = document.body.dataset.page || "";

function icon(name) {
  const shapes = {
    arrow:
      '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>',
    mail:
      '<path d="M4 6h16v12H4z"></path><path d="m4 7 8 6 8-6"></path>',
    bag:
      '<path d="M6 8h12l-1 12H7L6 8Z"></path><path d="M9 8a3 3 0 0 1 6 0"></path>',
    menu:
      '<path d="M4 7h16M4 12h16M4 17h16"></path>',
    phone:
      '<path d="M6 4h4l2 6-3 2a14 14 0 0 0 7 7l2-3 6 2v4a2 2 0 0 1-2 2C11 24 0 13 0 4a2 2 0 0 1 2-2Z" transform="translate(2 2)"></path>',
  };

  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${shapes[name] || shapes.arrow}
    </svg>
  `;
}

function buildHeader() {
  const links = NAV_ITEMS.map(
    (item) => `
      <a href="${item.href}" ${item.page === CURRENT_PAGE ? 'aria-current="page"' : ""}>${item.label}</a>
    `,
  ).join("");

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="IDO Textile home">
          <img src="assets/logo-mark.svg" alt="" aria-hidden="true">
          <span>
            <strong>IDO Textile</strong>
            <small>Home textile export</small>
          </span>
        </a>
        <button class="menu-toggle" type="button" data-menu-toggle aria-controls="site-nav" aria-expanded="false">
          ${icon("menu")}
          <span>Menu</span>
        </button>
        <nav class="nav" id="site-nav" aria-label="Main">
          ${links}
        </nav>
        <div class="header-actions">
          <a class="btn btn-ghost" href="contact.html">
            ${icon("mail")}
            <span>Contact</span>
          </a>
          <a class="btn btn-primary" href="contact.html#quote-form">
            ${icon("arrow")}
            <span>Request Quote</span>
          </a>
        </div>
      </div>
    </header>
  `;
}

function buildFooter() {
  const year = new Date().getFullYear();
  return `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <h3>IDO Textile Limited (Nantong)</h3>
          <p>Factory-direct home textiles for tablecloth, chair cover and blanket programs. OEM, ODM and private label support for global buyers.</p>
        </div>
        <div>
          <h3>Products</h3>
          <div class="footer-links">
            <a href="tablecloths.html">Tablecloths</a>
            <a href="chair-covers.html">Chair Covers</a>
            <a href="blankets.html">Blankets</a>
            <a href="products.html">All Categories</a>
          </div>
        </div>
        <div>
          <h3>Services</h3>
          <div class="footer-links">
            <a href="oem-odm.html">OEM & ODM</a>
            <a href="about.html">Company Profile</a>
            <a href="contact.html#quote-form">Request a Quote</a>
          </div>
        </div>
        <div>
          <h3>Contact</h3>
          <div class="footer-links">
            <a href="mailto:elaine@idotextile.com">elaine@idotextile.com</a>
            <a href="tel:+8617706287859">+86-17706287859</a>
            <span>No.501 Youth Road, Nantong, Jiangsu, China</span>
          </div>
        </div>
      </div>
      <div class="container footer-note">
        <span>© ${year} IDO Textile Limited (Nantong). Trade Assurance, OEM/ODM and private-label programs built for export buyers.</span>
      </div>
    </footer>
  `;
}

function setupMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", close);
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(event.target) || toggle.contains(event.target)) return;
    close();
  });
}

function setupMailtoForms() {
  document.querySelectorAll("[data-mailto-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const lines = [];

      for (const [key, value] of data.entries()) {
        if (String(value).trim()) {
          lines.push(`${key.replace(/_/g, " ")}: ${String(value).trim()}`);
        }
      }

      const subject = encodeURIComponent(form.dataset.subject || "IDO Textile Inquiry");
      const body = encodeURIComponent(lines.join("\n"));
      window.location.href = `mailto:elaine@idotextile.com?subject=${subject}&body=${body}`;
    });
  });
}

function init() {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) header.innerHTML = buildHeader();
  if (footer) footer.innerHTML = buildFooter();
  setupMenu();
  setupMailtoForms();
}

init();
