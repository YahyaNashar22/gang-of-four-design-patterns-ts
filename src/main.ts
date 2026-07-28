import StatePattern from "./behavioral/state/Pattern.js";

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
   const State = new StatePattern();
   State.run(); 
  }
}

export default Main;
