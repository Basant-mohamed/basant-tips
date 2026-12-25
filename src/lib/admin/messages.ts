import { randomUUID } from "node:crypto";
import { listAll, listPush, listReplace } from "@/lib/content/store";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  /** Set for requests from the "Work with me" page. */
  topic?: Topic;
  /** Page language the message was sent from. */
  locale: string;
  createdAt: string;
  read: boolean;
  /** Whether the email copy reached Resend. */
  emailed: boolean;
};

export const TOPICS = ["mentoring", "training", "talk"] as const;
export type Topic = (typeof TOPICS)[number];
export const TOPIC_LABELS: Record<Topic, string> = { mentoring: "1:1 mentoring", training: "Team training", talk: "Talk / interview" };

const KEY = "contact-messages";

export async function saveMessage(m: Omit<ContactMessage, "id" | "createdAt" | "read">): Promise<ContactMessage> {
  const full: ContactMessage = { ...m, id: randomUUID(), createdAt: new Date().toISOString(), read: false };
  await listPush(KEY, full);
  return full;
}

export async function getMessages(): Promise<ContactMessage[]> {
  return (await listAll(KEY)) as ContactMessage[];
}

export async function unreadCount(): Promise<number> {
  try {
    return (await getMessages()).filter((m) => !m.read).length;
  } catch {
    return 0;
  }
}

export async function updateMessages(change: (list: ContactMessage[]) => ContactMessage[]) {
  await listReplace(KEY, change(await getMessages()));
}
