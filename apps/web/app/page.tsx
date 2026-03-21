import React from "react";
import { prisma } from "@repo/db/client";

export default async function Home() {
  const user = await prisma.user.findFirst();
  return (
    <div>
      <h1>Welcome, {user?.username}!</h1>
      <h3>Your password is: {user?.password}</h3>
    </div>
  );
}
