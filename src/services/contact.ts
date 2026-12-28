import type { ContactFormData } from "../components/ContactForm";

export async function sendContactMessage(data: ContactFormData, token: string): Promise<void> {
  const messageResponse = await fetch("/api/contact", {
    method: "POST",
    body: JSON.stringify({ ...data, token }),
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(30000),
  });
  if (messageResponse.status !== 204) {
    throw new Error("Failed to send message");
  }
}
