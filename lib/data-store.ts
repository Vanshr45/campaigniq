import { promises as fs } from "fs";
import path from "path";

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
};

export type StoredMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

export type StoredSession = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  messages: StoredMessage[];
};

type AppData = {
  users: StoredUser[];
  sessions: StoredSession[];
};

const DATA_PATH = path.join(process.cwd(), "data", "campaigniq.json");

const initialData: AppData = {
  users: [],
  sessions: []
};

async function ensureStore() {
  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });

  try {
    await fs.access(DATA_PATH);
  } catch {
    await fs.writeFile(DATA_PATH, JSON.stringify(initialData, null, 2), "utf8");
  }
}

export async function readStore() {
  await ensureStore();
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw) as AppData;
}

export async function writeStore(data: AppData) {
  await ensureStore();
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), "utf8");
}

export function createId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}
