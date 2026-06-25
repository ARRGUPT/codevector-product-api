import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ success: true, message: "CodeVector Product API" });
});

app.all("{*path}", (req, res) => {
  throw ApiError.notFound(`Route ${req.originalUrl} not found`);
});

export default app;
