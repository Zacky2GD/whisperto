import { v4 as uuidv4 } from "uuid";

export function generateConfessionId(): string {
  // Generate a short 10-char crypto-safe ID
  const full = uuidv4().replace(/-/g, "");
  return full.substring(0, 10);
}
