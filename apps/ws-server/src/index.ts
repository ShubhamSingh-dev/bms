import "dotenv/config";
import { WebSocketServer } from "ws";
import { prisma } from "@repo/db";

const server = new WebSocketServer({
  port: 5001,
});

server.on("connection", async (socket) => {
  const user = await prisma.user.create({
    data: {
      username: Math.random().toString(),
      password: Math.random().toString(),
    },
  });
  console.log(user);
  socket.send("Hi there you are connected to ws server");
});
