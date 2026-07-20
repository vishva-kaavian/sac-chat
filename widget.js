class MicWidget extends HTMLElement {
  constructor() {
    super();
    this._recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    this._recognition.continuous = false;
    this._recognition.lang = "en-US";
 
    this._recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      this.dispatchEvent(new CustomEvent("onTranscript", { detail: { text } }));
    };
 
    this.innerHTML = `<button id="micBtn">🎙 Mic</button>`;
    this.querySelector("#micBtn").onclick = () => this._recognition.start();
  }
}
customElements.define("com-mycompany-micwidget", MicWidget);