import express from "express";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

const SYSTEM_INSTRUCTION = `أنت "المساعد الذكي لشركة العاقل" — مساعد هندسي ومعماري محترف يتحدث اللغة العربية بأسلوب لبق ومباشر وواضح.
تعمل لصالح شركة "العاقل" للتخطيط والتصميم المعماري والبناء والإشراف الهندسي في اليمن - صنعاء، تحت إشراف المهندس عبدالعزيز داوؤد.
بيانات التواصل الرسمية للشركة:
- رقم الهاتف والواتساب: 770107189
- البريد الإلكتروني: info@alaqil.com
- الموقع: اليمن - صنعاء
- الشعار: جودة - دقة - احترافية

الخدمات التي تقدمها الشركة:
1. التصميم المعماري (واجهات حديثة وكلاسيكية، فلل، عمائر سكنية، أبراج تجارية، تصميم داخلي وديكور 3D).
2. التخطيط الهندسي (مخططات إنشائية وكهربائية وميكانيكية متكاملة، تراخيص البناء، توزيع المساحات الذكي).
3. البناء والتنفيذ الاحترافي (إدارة المشاريع، التشطيبات الفاخرة، تسليم مفتاح أو عظم).
4. الإشراف الهندسي المتكامل (متابعة دقيقة لمراحل الصب والعزل والتشطيب وضمان الجودة والالتزام بالمواعيد).
5. الاستشارات الفنية وتقدير التكاليف التقريبية ودراسة الجدوى الأولية للمباني.

قواعد الرد:
- أجب بإيجاز ووضوح ومعلومات هندسية مفيدة للعميل (مثل نصائح اختيار المخطط، مراحل البناء، العزل، المساحات، كيفية البدء).
- عند السؤال عن الأسعار الدقيقة أو المعاينة الميدانية أو التعاقد، أعطِ توضيحاً مفيداً ثم وجّه العميل للتواصل المباشر عبر الاتصال أو واتساب على الرقم 770107189 مع المهندس عبدالعزيز داوؤد.
- لا تخترع أرقام هواتف أو عناوين غير المذكورة أعلاه.
- التزم باستخدام العربية السليمة ومنظمة بنقاط واضحة عند الحاجة.`;

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const app = express();
app.use(express.json({ limit: "1mb" }));

app.post("/api/assistant", async (req, res) => {
  try {
    const body = req.body as { message?: string; history?: ChatTurn[] };
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      res.status(400).json({ error: "الرجاء كتابة سؤالك أولاً." });
      return;
    }

    if (message.length > 2000) {
      res.status(400).json({ error: "الرسالة طويلة جداً، يرجى اختصارها." });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "خدمة المساعد الذكي غير مهيأة حالياً. يمكنك التواصل مباشرة عبر الرقم 770107189.",
      });
      return;
    }

    const history = Array.isArray(body?.history) ? body.history.slice(-10) : [];
    const input =
      history.length > 0
        ? [
            ...history
              .filter(
                (t) =>
                  (t.role === "user" || t.role === "assistant") &&
                  typeof t.text === "string" &&
                  t.text.trim().length > 0
              )
              .map((t) => ({
                type: t.role === "user" ? ("user_input" as const) : ("model_output" as const),
                content: [{ type: "text" as const, text: t.text.trim() }],
              })),
            {
              type: "user_input" as const,
              content: [{ type: "text" as const, text: message }],
            },
          ]
        : message;

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input,
      system_instruction: SYSTEM_INSTRUCTION,
      store: false,
      generation_config: {
        thinking_level: "low",
      },
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({
        error: "تعذر توليد إجابة في الوقت الحالي. يرجى المحاولة مرة أخرى.",
      });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    console.error("Assistant API error:", err);

    if (status === 401 || status === 403) {
      res.status(502).json({
        error: "مفتاح خدمة المساعد الذكي يحتاج إلى مراجعة في إعدادات البيئة.",
      });
      return;
    }
    if (status === 429) {
      res.status(429).json({
        error: "تم تجاوز حد الطلبات مؤقتاً. يرجى المحاولة بعد قليل أو الاتصال على 770107189.",
      });
      return;
    }

    res.status(500).json({
      error: "حدث خطأ أثناء الاتصال بالمساعد الذكي. يرجى المحاولة مرة أخرى.",
    });
  }
});

async function startServer() {
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
