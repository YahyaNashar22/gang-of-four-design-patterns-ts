import type Document from "./Document.js";
import type { IState } from "./IState.js";
import ModerationState from "./ModerationState.js";

class DraftState implements IState {
  private _document: Document;

    public constructor(document: Document) {
        this._document = document;
    }

    public getState(): void {
        console.log("current state: ",this.constructor.name);
    }

  public publish(): void {
    this._document.state = new ModerationState(this._document);
    console.log("Document is now in 'Moderation' phase.")
  }
}

export default DraftState;
