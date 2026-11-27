/**
 * Weberry Worker. Static pages are served straight from the assets (they never reach this code);
 * only /api/* runs here (see "run_worker_first" in wrangler.jsonc).
 *
 *   POST /api/contact  ->  emails the enquiry to CONTACT_TO
 */
import { EmailMessage } from "cloudflare:email";

interface Env {
    ASSETS: { fetch: (request: Request) => Promise<Response> };
    EMAIL: { send: (message: EmailMessage) => Promise<void> };
    CONTACT_TO: string;
    CONTACT_FROM: string;
    /** Secret: set with `wrangler secret put TURNSTILE_SECRET` */
    TURNSTILE_SECRET?: string;
}

interface ContactPayload {
    fullName?: unknown;
    businessName?: unknown;
    email?: unknown;
    mobile?: unknown;
    projectDetails?: unknown;
    website?: unknown; // honeypot: real visitors never see or fill this
    turnstileToken?: unknown;
}

const json = (body: Record<string, unknown>, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const clean = (value: unknown, max: number) =>
    typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function encodeHeader(value: string): string {
    if (!/[^\x20-\x7E]/.test(value)) return value;
    const bin = Array.from(new TextEncoder().encode(value), (b) => String.fromCharCode(b)).join("");
    return `=?utf-8?b?${btoa(bin)}?=`;
}

function buildMime(opts: { from: string; to: string; replyTo: string; subject: string; text: string; html: string }): string {
    const boundary = `----=_Part_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    return [
        "MIME-Version: 1.0",
        `From: Weberry Website <${opts.from}>`,
        `To: ${opts.to}`,
        `Reply-To: ${opts.replyTo}`,
        `Subject: ${encodeHeader(opts.subject)}`,
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        "",
        `--${boundary}`,
        "Content-Type: text/plain; charset=utf-8",
        "Content-Transfer-Encoding: 8bit",
        "",
        opts.text,
        "",
        `--${boundary}`,
        "Content-Type: text/html; charset=utf-8",
        "Content-Transfer-Encoding: 8bit",
        "",
        opts.html,
        "",
        `--${boundary}--`,
    ].join("\r\n");
}

async function passesTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
    const form = new URLSearchParams({ secret, response: token });
    if (ip) form.append("remoteip", ip);
    try {
        const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
        const result = (await res.json()) as { success?: boolean };
        return result.success === true;
    } catch {
        return false;
    }
}

async function handleContact(request: Request, env: Env): Promise<Response> {
    let body: ContactPayload;
    try {
        body = (await request.json()) as ContactPayload;
    } catch {
        return json({ error: "Invalid request" }, 400);
    }

    // Honeypot: bots fill every field. Pretend it worked so they do not retry.
    if (clean(body.website, 200)) return json({ message: "Thank you! We will get back to you soon." });

    // Cloudflare Turnstile: fail closed, so the form cannot be abused if the secret is missing
    if (!env.TURNSTILE_SECRET) {
        console.error("TURNSTILE_SECRET is not set");
        return json({ error: "The contact form is not available right now. Please email us directly." }, 500);
    }
    const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
    if (!token || !(await passesTurnstile(token, env.TURNSTILE_SECRET, request.headers.get("cf-connecting-ip")))) {
        return json({ error: "Human check failed. Please tick the box and try again." }, 403);
    }

    const fullName = clean(body.fullName, 100);
    const businessName = clean(body.businessName, 150);
    const email = clean(body.email, 200);
    const mobile = clean(body.mobile, 40);
    const projectDetails = typeof body.projectDetails === "string" ? body.projectDetails.trim().slice(0, 5000) : "";

    if (fullName.length < 2) return json({ error: "Please enter your name." }, 400);
    if (!EMAIL_REGEX.test(email)) return json({ error: "Please enter a valid email address." }, 400);
    if (projectDetails.length < 10) return json({ error: "Please tell us a little more about your project." }, 400);

    const text = [
        `Name: ${fullName}`,
        `Business: ${businessName || "-"}`,
        `Email: ${email}`,
        `Mobile: ${mobile || "-"}`,
        "",
        projectDetails,
    ].join("\n");
    const html = `
        <h2>New enquiry from the Weberry website</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Business:</strong> ${escapeHtml(businessName || "-")}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Mobile:</strong> ${escapeHtml(mobile || "-")}</p>
        <hr />
        <p style="white-space: pre-wrap;">${escapeHtml(projectDetails)}</p>`;

    try {
        const raw = buildMime({
            from: env.CONTACT_FROM,
            to: env.CONTACT_TO,
            replyTo: email,
            subject: `[Weberry website] Enquiry from ${fullName}`,
            text,
            html,
        });
        await env.EMAIL.send(new EmailMessage(env.CONTACT_FROM, env.CONTACT_TO, raw));
        return json({ message: "Thank you! We will get back to you soon." });
    } catch (err) {
        console.error("Contact email failed:", err instanceof Error ? err.message : err);
        return json({ error: "We could not send your message right now. Please email us directly." }, 500);
    }
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const { pathname } = new URL(request.url);
        if (pathname === "/api/contact") {
            if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
            return handleContact(request, env);
        }
        return env.ASSETS.fetch(request);
    },
};
