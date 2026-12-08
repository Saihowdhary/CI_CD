import express from "express";
import routes from "./routes/routes.js";
import connectDB from "./config/db.js";
import cors from "cors";

const expressApp = express();

expressApp.use(cors());
expressApp.use(express.json());
expressApp.use("/",routes);

connectDB().then(() => {
expressApp.listen(3000, () => {
  console.log("Server is running on port 3000");
});
}).catch((error) => {
  console.error("Failed to connect to the database:", error);
  process.exit(1);
});

export default expressApp;