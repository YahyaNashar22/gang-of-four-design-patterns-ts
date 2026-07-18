import Car from "./models/CarModel.js";
import type Logger from "./models/Logger.js";

class Main {
  constructor(private logger: Logger) {}
  start() {
    console.log("Starting application...");

    const car = new Car("Mitsubishi");

    this.logger.Log(car.getModel());

    this.logger.Log(Car.name);
  }
}

export default Main;
