const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");
const { port } = require("./config/env");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (_req, res) => {
  res.send("AI Finance Backend is running...");
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/income", require("./routes/income"));
app.use("/api/expense", require("./routes/expense"));
app.use("/api/goals", require("./routes/goals"));
app.use("/api/investments", require("./routes/investments"));
app.use("/api/alerts", require("./routes/alerts"));
app.use("/api/reports", require("./routes/reports"));
app.use("/api/ai", require("./routes/ai"));

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` });
});

app.use(errorHandler);

module.exports = app;

if (require.main === module) {
  app.listen(port, () => console.log(`Server running on port ${port}`));
}
