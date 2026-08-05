class MicWidget extends HTMLElement {

    constructor() {
        super();

        this._shadow = this.attachShadow({ mode: "open" });

        this._sourceUrl = "";

        this._iframe = null;
    }

    connectedCallback() {
        this._render();
    }

    //==========================================================
    // Properties
    //==========================================================

    set sourceUrl(value) {
        this._sourceUrl = value;
        this._render();
    }

    get sourceUrl() {
        return this._sourceUrl;
    }

    //==========================================================
    // Methods exposed to SAC
    //==========================================================

    startListening() {

        console.log("startListening() called");

        if (this._iframe && this._iframe.contentWindow) {

            this._iframe.contentWindow.postMessage({
                type: "START_LISTENING"
            }, "*");

        }

    }

    stopListening() {

        console.log("stopListening() called");

        if (this._iframe && this._iframe.contentWindow) {

            this._iframe.contentWindow.postMessage({
                type: "STOP_LISTENING"
            }, "*");

        }

    }

    setUserContext(userId, teams) {

        console.log("User Context");

        console.log(userId);

        console.log(teams);

        if (this._iframe && this._iframe.contentWindow) {

            this._iframe.contentWindow.postMessage({

                type: "USER_CONTEXT",

                userId: userId,

                teams: teams

            }, "*");

        }

    }

    //==========================================================
    // Rendering
    //==========================================================

    _render() {

        this._shadow.innerHTML = `
            <style>

                :host{

                    display:block;

                    width:100%;

                    height:100%;

                }

                iframe{

                    width:100%;

                    height:100%;

                    border:none;

                }

            </style>

            <iframe
                id="voiceFrame"
                src="${this._sourceUrl}"
                allow="microphone; autoplay"
                allowfullscreen>
            </iframe>
        `;

        this._iframe = this._shadow.getElementById("voiceFrame");

    }

}

customElements.define("com-mycompany-micwidget", MicWidget);