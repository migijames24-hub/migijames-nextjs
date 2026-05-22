import type { ContactFormData, Client } from "@/types";

const LINE_CHANNEL_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN;
const LINE_ADMIN_ID      = process.env.LINE_ADMIN_USER_ID;
const LINE_NOTIFY_TOKEN  = process.env.LINE_NOTIFY_TOKEN;

// ── LINE Notify (ส่งหา Group/Token) ──────────────────────────────────
async function lineNotify(message: string): Promise<boolean> {
  if (!LINE_NOTIFY_TOKEN || LINE_NOTIFY_TOKEN === "your-line-notify-token") {
    console.log("LINE_NOTIFY_TOKEN is missing or placeholder. Skipping notification.");
    return false;
  }
  try {
    const res = await fetch("https://notify-api.line.me/api/notify", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LINE_NOTIFY_TOKEN}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ message }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ── LINE Messaging API (ส่ง Push Message) ────────────────────────────
async function linePushMessage(userId: string, messages: object[]) {
  if (!LINE_CHANNEL_TOKEN || LINE_CHANNEL_TOKEN === "your-line-channel-token") {
    console.log("LINE_CHANNEL_ACCESS_TOKEN is missing or placeholder. Skipping push.");
    return false;
  }
  try {
    const res = await fetch("https://api.line.me/v2/bot/message/push", {
      method: "POST",
      headers: {
        Authorization:  `Bearer ${LINE_CHANNEL_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ to: userId, messages }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ── Notify: ลูกค้าใหม่ติดต่อ ─────────────────────────────────────────
export async function notifyNewContact(data: ContactFormData) {
  const msg = [
    "\n💎 MigiJames — ลูกค้าใหม่!",
    `👤 ชื่อ: ${data.name}`,
    `📞 โทร: ${data.phone}`,
    data.email ? `📧 Email: ${data.email}` : "",
    data.lineId ? `💬 LINE ID: ${data.lineId}` : "",
    data.goal ? `🎯 เป้าหมาย: ${data.goal}` : "",
    data.message ? `💬 ข้อความ: ${data.message}` : "",
    `⏰ ${new Date().toLocaleString("th-TH")}`,
  ].filter(Boolean).join("\n");

  return lineNotify(msg);
}

// ── Notify: Astro Match ทำ ────────────────────────────────────────────
export async function notifyAstroMatch(name: string, phone: string, sign: string) {
  const msg = `\n🔮 วิเคราะห์ดวงใหม่!\n👤 ${name} | 📞 ${phone}\n♈ ราศี: ${sign}`;
  return lineNotify(msg);
}

// ── Push: แจ้งสถานะงาน → ลูกค้า ─────────────────────────────────────
export async function pushOrderStatus(
  lineUserId: string,
  clientName: string,
  productName: string,
  status: "in-progress" | "delivered"
) {
  const statusMsg = status === "delivered"
    ? "✅ ชิ้นงานพร้อมส่งมอบแล้วค่ะ"
    : "🔨 กำลังดำเนินการผลิตชิ้นงานค่ะ";

  const messages = [
    {
      type: "flex",
      altText: `MigiJames — อัปเดตสถานะ: ${productName}`,
      contents: {
        type: "bubble",
        body: {
          type: "box",
          layout: "vertical",
          spacing: "md",
          contents: [
            { type: "text", text: "MigiJames 💎", weight: "bold", color: "#C9A884", size: "sm" },
            { type: "text", text: `สวัสดีคุณ${clientName}`, weight: "bold", size: "lg", wrap: true },
            { type: "text", text: statusMsg, size: "md", color: "#5C4E43", wrap: true },
            { type: "separator", margin: "md" },
            { type: "text", text: `ชิ้นงาน: ${productName}`, size: "sm", color: "#8C7B6B", wrap: true },
          ],
        },
        footer: {
          type: "box",
          layout: "vertical",
          contents: [
            {
              type: "button",
              style: "primary",
              color: "#C9A884",
              action: { type: "uri", label: "ดูรายละเอียด", uri: `${process.env.NEXT_PUBLIC_SITE_URL}/portal` },
            },
          ],
        },
      },
    },
  ];

  return linePushMessage(lineUserId, messages);
}

// ── Push: ส่งผลวิเคราะห์ดวงให้ลูกค้า ──────────────────────────────────
export async function pushAstroResult(
  lineUserId: string,
  name: string,
  sign: string,
  gems: string[],
  message: string
) {
  const messages = [
    {
      type: "flex",
      altText: "ผลการวิเคราะห์ดวงและอัญมณีของคุณ",
      contents: {
        type: "bubble",
        hero: {
          type: "box",
          layout: "vertical",
          backgroundColor: "#F8F4EE",
          paddingAll: "20px",
          contents: [
            { type: "text", text: "🔮 ผลวิเคราะห์ดวง", weight: "bold", color: "#C9A884", size: "sm" },
            { type: "text", text: name, weight: "bold", size: "xl", margin: "sm" },
            { type: "text", text: `ราศี ${sign}`, size: "md", color: "#8C7B6B" },
          ],
        },
        body: {
          type: "box",
          layout: "vertical",
          spacing: "sm",
          contents: [
            { type: "text", text: `อัญมณีแนะนำ: ${gems.join(", ")}`, size: "sm", color: "#9B7A57", wrap: true },
            { type: "separator" },
            { type: "text", text: message, size: "sm", color: "#5C4E43", wrap: true, margin: "md" },
          ],
        },
        footer: {
          type: "box",
          layout: "vertical",
          contents: [
            {
              type: "button",
              style: "primary",
              color: "#C9A884",
              action: { type: "uri", label: "นัดปรึกษา", uri: `${process.env.NEXT_PUBLIC_SITE_URL}/contact` },
            },
          ],
        },
      },
    },
  ];

  return linePushMessage(lineUserId, messages);
}
