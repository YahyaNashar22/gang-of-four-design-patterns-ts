import type Document from "./Document.js";
import type { IState } from "./IState.js";
import PublishState from "./PublishState.js";
import { UserRoles } from "./UserRolesEnum.js";

class ModerationState implements IState {
  private _document: Document;

  public constructor(document: Document) {
    this._document = document;
  }

  public getState(): void {
    console.log("current state: ",this.constructor.name);
  }

  public publish(): void {
    if (this._document.currentUserRole === UserRoles.ADMIN) {
      this._document.state = new PublishState(this._document);
      console.log("Document is now published.");
    } else {
      console.log("You don't have enough permission to publish the document");
    }
  }
}

export default ModerationState;
