import type Document from "./Document.js";
import type { IState } from "./IState.js";

class PublishState implements IState {
  private _document: Document;

  public constructor(document: Document) {
    this._document = document;
  }

  public getState(): void {
    console.log("current state: ",this.constructor.name);
  }

  public publish(): void {
    console.log("Document already published");
    console.log(this._document.state);
  }
}

export default PublishState;
