class MicWidget extends HTMLElement {
  constructor() {
    super();

    const shadow = this.attachShadow({ mode: "open" });

    shadow.innerHTML = `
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
        src="https://aria-voice-service.cfapps.us10-001.hana.ondemand.com/"
        allow="microphone; autoplay"
        allowfullscreen
      ></iframe>
    `;
  }
}

customElements.define("com-mycompany-micwidget", MicWidget);