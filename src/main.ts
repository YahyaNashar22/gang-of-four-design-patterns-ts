import StrategyPattern from "./behavioral/strategy/Pattern.js";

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
    const strategy = new StrategyPattern();
    strategy.run();
  }
}

export default Main;
