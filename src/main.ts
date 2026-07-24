import Document from "./behavioral/state/Document.js";
import { UserRoles } from "./behavioral/state/UserRolesEnum.js";

class Main {
  public start(): void {
    console.log(`
      -----------------------
      | Started application |
      -----------------------
      \n
      `);
  }

  public run(): void {
    const document = new Document(UserRoles.ADMIN);
    document.state.getState();

    document.state.publish();

    document.state.getState();

    document.state.publish();

    document.state.getState();
  }
}

export default Main;
