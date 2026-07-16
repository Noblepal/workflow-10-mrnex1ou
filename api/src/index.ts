import express from "express";
import cors from "cors";
import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { AppDataSource } from "./data-source";
import todoRoutes from "./routes/todos";

const app = express();
const PORT = parseInt(process.env.PORT || "4000", 10);

app.use(cors());
app.use(express.json());

// Swagger
const swaggerSpec = swaggerJsDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Todo API",
      version: "1.0.0",
      description: "Simple todo CRUD API",
    },
  },
  apis: [__dirname + "/routes/*.ts", __dirname + "/routes/*.js"],
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health — no DB dependency
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Routes
app.use("/api/todos", todoRoutes);

// Start
const start = async () => {
  try {
    if (process.env.AIME_PREVIEW_NO_DB !== "true") {
      await AppDataSource.initialize();
      console.log("Database connected");
    } else {
      console.log("Skipping DB connection (AIME_PREVIEW_NO_DB)");
    }
  } catch (err) {
    console.error("Database connection failed — continuing without DB:", err);
  }

  app.listen(PORT, () => {
    console.log(`API server listening on port ${PORT}`);
  });
};

start();
