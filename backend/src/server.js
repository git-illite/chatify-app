import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/api/auth/signup", (req, res) => {
  res.send("Signup endpoint");
});
app.get("/api/auth/login", (req, res) => {
  res.send("Login endpoint");
});
app.get("/api/auth/logout", (req, res) => {
  res.send("Logout endpoint");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
