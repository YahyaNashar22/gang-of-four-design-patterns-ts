import type { IPattern } from "../../IPattern.js";
import Document from "./Document.js";
import { UserRoles } from "./UserRolesEnum.js";

class StatePattern implements IPattern {
  private document: Document;
  public constructor() {
    this.document = new Document(UserRoles.ADMIN);
  }
  public run(): void {
    this.document.state.getState();

    this.document.state.publish();

    this.document.state.getState();

    this.document.state.publish();

    this.document.state.getState();
  }
}

export default StatePattern;
