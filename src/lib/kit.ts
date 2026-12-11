import "server-only";

const KIT_API = "https://api.kit.com/v4";

export type SubscribeResult = { ok: true; stub?: boolean } | { ok: false; status: number; message: string };

/**
 * Adds a subscriber to the Kit form that delivers the free chapter.
 * Kit v4: create (or upsert) the subscriber, then add them to the form by email.
 * Docs: https://developers.kit.com/api-reference/forms/add-subscriber-to-form-by-email-address
 *
 * Without KIT_API_KEY / KIT_FORM_ID set, runs in stub mode so the UI works locally.
 */
export async function subscribeToKit(input: { email: string; firstName?: string }): Promise<SubscribeResult> {
  const apiKey = process.env.KIT_API_KEY;
  const formId = process.env.KIT_FORM_ID;

  if (!apiKey || !formId) {
    console.info("[subscribe] Kit not configured; stub mode. Would subscribe:", input.email);
    return { ok: true, stub: true };
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Kit-Api-Key": apiKey,
  };

  try {
    const create = await fetch(`${KIT_API}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email_address: input.email,
        ...(input.firstName ? { first_name: input.firstName } : {}),
      }),
      cache: "no-store",
    });
    if (!create.ok && create.status !== 422) {
      return { ok: false, status: create.status, message: await safeMessage(create) };
    }

    const add = await fetch(`${KIT_API}/forms/${encodeURIComponent(formId)}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email_address: input.email }),
      cache: "no-store",
    });
    if (!add.ok) {
      return { ok: false, status: add.status, message: await safeMessage(add) };
    }
    return { ok: true };
  } catch (err) {
    console.error("[subscribe] Kit request failed", err);
    return { ok: false, status: 502, message: "Email service unavailable" };
  }
}

async function safeMessage(res: Response) {
  try {
    const data = (await res.json()) as { errors?: string[] };
    return data.errors?.join(", ") || res.statusText;
  } catch {
    return res.statusText;
  }
}
