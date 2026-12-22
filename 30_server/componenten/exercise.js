class Exercise extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const template = document.createElement("template");
    template.innerHTML = /*html*/ `
        <style>
        .exercise {
            background-color: var(--primary-color);
            color: #fff;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-sizing: border-box;
            height: 100%;
        }

        .exercise__header {
          min-height: 10rem;
        }

        .exercise__title {
            border-bottom: 3px solid var(--primary-color-highlight);
            padding-bottom: 0.5rem;
        }

        .exercise__content {
            position: relative;
            padding-bottom: 56.25%;
        }

        .exercise__content iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }

        .exercise__action {
          border: 0;
          outline: 0;
          cursor: pointer;
          background-color: #fff;
          border-radius: 99px;
          padding: 1rem 1.5rem;
          font-size: 1rem;
          color: var(--primary-color);
          width: 100%;
        }
        </style>

        <div class="exercise">
            <div class="exercise__header">
              <h2 class="exercise__title"></h2>
              <p class="exercise__subtitle"></p>
            </div>
            <div class="exercise__content">
              <button class="exercise__action">Toon video</button>
            </div>
        </div>
      `;

    shadow.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    var title = this.getAttribute("title");
    var subtitle = this.getAttribute("subtitle");
    var videoKey = this.getAttribute("video-key");

    this.shadowRoot.querySelector(".exercise__title").innerText = title;
    this.shadowRoot.querySelector(".exercise__subtitle").innerText = subtitle;

    var button = this.shadowRoot.querySelector('.exercise__action');
    button.addEventListener('click', () => {
      this.shadowRoot.querySelector(".exercise__content").innerHTML = this.renderYoutubeVideo(videoKey);
    });
  }

  renderYoutubeVideo(videokey) {
    return /*html*/`<iframe
        class="exercise__video"
        src = "${`https://www.youtube-nocookie.com/embed/${videokey}`}"
        frameborder = "0"
        allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen></iframe>`
  }
}

customElements.define("codeclub-exercise", Exercise);

