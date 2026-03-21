import "dotenv/config";
import express from "express";
import { prisma } from "@repo/db";

const app = express();
app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.post("/signup", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const user = await prisma.user.create({
    data: {
      username: username,
      password: password,
    },
  });

  res.json({
    status: 200,
    message: "Signup Successfull",
    id: user.id,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on https://localhost:${PORT}`);
});
