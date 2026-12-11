import { z } from "zod";
import { subscribeToKit } from "@/lib/kit";

const Body = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  firstName: z.string().trim().max(80).optional().or(z.literal("")),
  // Honeypot: real people never see or fill this field.
  company: z.string().optional(),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }

  const { email, firstName, company } = parsed.data;

  // Bot filled the honeypot: pretend it worked, do nothing.
  if (company) {
    return Response.json({ ok: true });
  }

  const result = await subscribeToKit({ email, firstName: firstName || undefined });
  if (!result.ok) {
    console.error("[subscribe] failed", result.status, result.message);
    return Response.json(
      { ok: false, error: "Something went wrong on our end. Please try again in a moment." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true, ...(result.stub ? { stub: true } : {}) });
}
