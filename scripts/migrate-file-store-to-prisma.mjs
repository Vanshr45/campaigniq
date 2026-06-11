import { readFile } from "fs/promises";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const dataPath = path.join(process.cwd(), "data", "campaigniq.json");

async function main() {
  const raw = await readFile(dataPath, "utf8");
  const data = JSON.parse(raw);

  for (const user of data.users ?? []) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        id: user.id,
        name: user.name,
        password: user.password,
        createdAt: new Date(user.createdAt)
      },
      create: {
        id: user.id,
        name: user.name,
        email: user.email,
        password: user.password,
        createdAt: new Date(user.createdAt)
      }
    });
  }

  for (const session of data.sessions ?? []) {
    await prisma.chatSession.upsert({
      where: { id: session.id },
      update: {
        title: session.title,
        createdAt: new Date(session.createdAt),
        updatedAt: new Date(session.updatedAt),
        userId: session.userId ?? null
      },
      create: {
        id: session.id,
        title: session.title,
        createdAt: new Date(session.createdAt),
        updatedAt: new Date(session.updatedAt),
        userId: session.userId ?? null
      }
    });

    for (const message of session.messages ?? []) {
      await prisma.message.upsert({
        where: { id: message.id },
        update: {
          role: message.role,
          content: message.content,
          createdAt: new Date(message.createdAt),
          sessionId: session.id
        },
        create: {
          id: message.id,
          role: message.role,
          content: message.content,
          createdAt: new Date(message.createdAt),
          sessionId: session.id
        }
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
