import Main from "./main.js";
import Logger from "./models/Logger.js";

const app = new Main(new Logger());

app.start();
