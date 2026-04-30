import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import taskRoutes from "./routes/taskRoutes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(helmet()); // Bảo vệ HTTP header
app.use(cors()); // Cho phép gọi từ domain khác (quan trọng khi deploy)
app.use(morgan("dev")); // Log request ra console dạng ngắn gọn
app.use(express.json()); // Parse JSON body
app.use("/tasks", taskRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Todo API is running!");
});

export default app;
