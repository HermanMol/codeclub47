class Navbar extends HTMLElement {
  menuItems = [
    { url: "/", label: "Nieuws" },
    { url: "https://opdrachten.codeclub-roosendaal.nl/opdrachten", label: "Opdrachten", target: "_blank" },
    { url: "https://opdrachten.codeclub-roosendaal.nl/kalender", label: "Kalender", target: "_blank" },
  ];

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const template = document.createElement("template");
    template.innerHTML = /*html*/ `
      <style>
        .topnav__header {
          border-bottom: 2px solid #e9e9e9;
          padding: 1rem 2rem;
          background-color: #fff;
        }

        .topnav__nav > a.topnav__logo {
          display: block;
          text-decoration: none;
          color: #333;
          font-weight: 500;
          margin-right: 3rem;
          width: 128px;
        }

        .topnav__logo > div:first-child {
          font-weight: bold;
          font-size: 1.5rem;
          color: var(--primary-color);
        }

        .topnav__logo > div:last-child {
          font-size: 1.25rem;
        }

        .topnav__nav {
          display: flex;
          align-items: center;
          overflow: auto;
        }

        .topnav__nav > a.topnav__item {
          text-decoration: none;
          color: #333;
          margin-right: 1.5rem;
          font-size: 1.25rem;
        }

        .topnav__nav > a.topnav__item > hr {
          opacity: 0;
          width: 0;
          height: 1px;
          background-color: var(--primary-color);
          margin: 0;
          transition: width 0.2s;
        }

        .topnav__nav > a.topnav__item:hover hr, .topnav__nav > a.topnav__item.selected > hr {
          opacity: 100;
          width: 100%;
        }

        .logo {
          height: 8rem;
        }
      </style>
      <header class="topnav__header">
        <nav class="topnav__nav">
          <a href="/" class="topnav__logo">
            <img src="./logo.png" alt="CodeClub Roosendaal" class="logo" />
          </a>
        ${this.menuItems
          .map(
            (item) =>
              /*html*/ `<a class="topnav__item" href="${item.url}"${item.target ? ` target="${item.target}"` : ""}>${item.label}<hr /></a>`,
          )
          .join("")}
        </nav>
      </header>
    `;

    shadow.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    var selected = this.getAttribute("selected");
    var index = this.menuItems.findIndex(
      (item) => item.label.toLowerCase() === selected.toLowerCase(),
    );
    if (index > -1) {
      this.shadowRoot
        .querySelectorAll(".topnav__item")
        [index].classList.add("selected");
    }
  }
}

customElements.define("codeclub-topnav", Navbar);
