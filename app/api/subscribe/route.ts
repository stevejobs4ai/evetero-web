import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

type Signup = {
  email: string;
  consent: boolean;
  ageConfirmed: boolean;
  createdAt: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SIGNUPS_PATH = path.join(process.cwd(), "data", "signups.json");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const consent = body?.consent === true;
    const ageConfirmed = body?.ageConfirmed === true;

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!consent || !ageConfirmed) {
      return NextResponse.json(
        { error: "You must provide consent and confirm age to subscribe." },
        { status: 400 },
      );
    }

    await mkdir(path.dirname(SIGNUPS_PATH), { recursive: true });

    let signups: Signup[] = [];
    try {
      const existing = await readFile(SIGNUPS_PATH, "utf-8");
      const parsed = JSON.parse(existing);
      if (Array.isArray(parsed)) {
        signups = parsed;
      }
    } catch {
      signups = [];
    }

    signups.push({
      email,
      consent,
      ageConfirmed,
      createdAt: new Date().toISOString(),
    });

    await writeFile(SIGNUPS_PATH, `${JSON.stringify(signups, null, 2)}\n`, "utf-8");

    // TODO: wire in Kit/Mailchimp API when ESP is configured

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
