import express from "express";
import mongoose from "mongoose";

const app = express();

app.use(express.json()); // parses JSON bodies into req.body
app.use(express.urlencoded({ extended: true }));

// Health check: reports whether the DB connection is alive
app.get("/health", (_req, res) => {
  // readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    database: connected
      ? "database connected successfully"
      : "database not connected",
  });
});

// Future routes get mounted here, e.g. app.use('/api/forms', formRoutes);

export default app;
