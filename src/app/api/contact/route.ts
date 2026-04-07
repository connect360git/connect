import { NextResponse } from "next/server";
import emailjs from "@emailjs/nodejs";
import { db } from "@/lib/db";

// ============================================
// VALIDATION LIMITS
// ============================================
const MAX_NAME_LENGTH = 200;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 30;
const MAX_COUNTRY_LENGTH = 100;
const MAX_COMPANY_LENGTH = 200;
const MAX_CHALLENGE_LENGTH = 5000;

// ============================================
// RATE LIMITING (in-memory)
// ============================================
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(
  ip: string,
  limit = 5,
  windowMs = 60_000
): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}

// Cleanup stale entries every 10 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap) {
    if (now > entry.resetAt) rateLimitMap.delete(key);
  }
}, 600_000);

// ============================================
// SANITIZATION
// ============================================
function sanitize(str: string): string {
  return str.replace(/<[^>]*>/g, "").trim();
}

// ============================================
// TYPES
// ============================================
interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  country: string;
  company?: string;
  challenge?: string;
}

// ============================================
// HANDLER
// ============================================
export async function POST(request: Request) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Muitas tentativas. Tente novamente em 1 minuto." },
        { status: 429 }
      );
    }

    const data: ContactFormData = await request.json();

    // Sanitize all fields
    const name = sanitize(data.name || "");
    const email = sanitize(data.email || "").toLowerCase();
    const phone = sanitize(data.phone || "");
    const country = sanitize(data.country || "");
    const company = sanitize(data.company || "");
    const challenge = sanitize(data.challenge || "");

    // Validate required fields
    if (!name || !email || !phone || !country) {
      return NextResponse.json(
        { error: "Campos obrigatórios não preenchidos" },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (
      name.length > MAX_NAME_LENGTH ||
      email.length > MAX_EMAIL_LENGTH ||
      phone.length > MAX_PHONE_LENGTH ||
      country.length > MAX_COUNTRY_LENGTH ||
      company.length > MAX_COMPANY_LENGTH ||
      challenge.length > MAX_CHALLENGE_LENGTH
    ) {
      return NextResponse.json(
        { error: "Um ou mais campos excedem o tamanho permitido" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "E-mail inválido" },
        { status: 400 }
      );
    }

    // Send email via EmailJS (primary notification channel)
    let emailSent = false;
    try {
      emailjs.init({
        publicKey: process.env.EMAILJS_PUBLIC_KEY || "",
        privateKey: process.env.EMAILJS_PRIVATE_KEY || "",
      });

      await emailjs.send(
        process.env.EMAILJS_SERVICE_ID || "",
        process.env.EMAILJS_TEMPLATE_ID || "",
        {
          from_name: name,
          from_email: email,
          phone,
          country,
          company: company || "Não informado",
          challenge: challenge || "Não informado",
        }
      );

      emailSent = true;
      console.log("✅ EmailJS notification sent");
    } catch (emailError) {
      console.error("⚠️ EmailJS error:", emailError);
    }

    // Save to database (best-effort — Vercel has read-only filesystem)
    try {
      const contact = await db.contact.create({
        data: {
          name,
          email,
          phone,
          country,
          company: company || "Não informado",
          challenge: challenge || "Não informado",
        },
      });
      console.log("✅ Contact saved to database:", contact.id);
    } catch (dbError) {
      // Non-blocking: email was sent, form should still succeed
      console.warn("⚠️ Database save skipped (read-only env):", dbError);
    }

    if (!emailSent) {
      return NextResponse.json(
        { error: "Erro ao enviar mensagem. As variáveis de ambiente do EmailJS estão configuradas?" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Mensagem enviada com sucesso! Nossa equipe entrará em contato em breve.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error processing contact form:", error);
    return NextResponse.json(
      {
        error: "Erro ao processar solicitação. Por favor, tente novamente.",
      },
      { status: 500 }
    );
  }
}
