class MicWidget extends HTMLElement {
  constructor() {
    super();
    this._shadow = this.attachShadow({ mode: "open" });
    this._sourceUrl = "";
  }

  connectedCallback() {
    this._render();
  }

  // SAC calls this setter when the "sourceUrl" property is set
  set sourceUrl(value) {
    this._sourceUrl = value;
    this._render();
  }

  get sourceUrl() {
    return this._sourceUrl;
  }

  _render() {
    this._shadow.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          height: 100%;
        }
        iframe {
          width: 100%;
          height: 100%;
          border: none;
        }
      </style>
      <iframe
        src="${this._sourceUrl}"
        allow="microphone; autoplay"
        allowfullscreen
      ></iframe>
    `;
  }
}

customElements.define("com-mycompany-micwidget", MicWidget);