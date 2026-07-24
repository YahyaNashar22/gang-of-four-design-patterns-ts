import DraftState from "./DraftState.js";
import type { IState } from "./IState.js";
import type { UserRoles } from "./UserRolesEnum.js";

class Document {
  public state: IState;
  public currentUserRole: UserRoles;

  public constructor(currentUserRole: UserRoles) {
    this.state = new DraftState(this);
    this.currentUserRole = currentUserRole;
  }
}

export default Document;
