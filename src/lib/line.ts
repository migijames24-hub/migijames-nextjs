import type { ContactFormData, Client } from "@/types";

const LINE_CHANNEL_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN;
const LINE_ADMIN_ID      = process.env.LINE_ADMIN_USER_ID;
const LINE_NOTIFY_TOKEN  = process.env.LINE_NOTIFY_TOKEN;
const SITE               = (process.env.NEXT_PUBLIC_SITE_URL || "https://migijames.com").replace(/\/$/, "");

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

// ── LINE Messaging API (ส่ง Multicast ให้แอดมินทุกคน) ──────────────────
async function lineSendAdminFlex(adminIds: string[], flexContents: object, altText: string = "🔔 มีการจองสิทธิ์นัดหมายใหม่เข้ามาค่ะ"): Promise<boolean> {
  if (!LINE_CHANNEL_TOKEN || LINE_CHANNEL_TOKEN === "your-line-channel-token" || adminIds.length === 0) {
    console.log("LINE Messaging API credentials or admin IDs missing. Skipping multicast.");
    return false;
  }
  try {
    const res = await fetch("https://api.line.me/v2/bot/message/multicast", {
      method: "POST",
      headers: {
        Authorization:  `Bearer ${LINE_CHANNEL_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: adminIds,
        messages: [
          {
            type: "flex",
            altText: altText,
            contents: flexContents,
          }
        ]
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ── Notify: ลูกค้าใหม่ติดต่อ ─────────────────────────────────────────
export async function notifyNewContact(data: ContactFormData) {
  // 1. ส่งการแจ้งเตือนแบบ LINE Notify ตัวหนังสือธรรมดาเป็นช่องทางหลัก/สำรอง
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

  const notifyPromise = lineNotify(msg);

  // 2. ส่งการแจ้งเตือนแบบ Premium Flex Message หาแอดมินทุกคนทาง LINE OA
  const adminIds = LINE_ADMIN_ID
    ? LINE_ADMIN_ID.split(",").map(id => id.trim()).filter(Boolean)
    : [];

  let flexPromise = Promise.resolve(false);
  if (adminIds.length > 0) {
    const flexBubble = {
      type: "bubble",
      hero: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#F8F4EE",
        paddingAll: "20px",
        contents: [
          {
            type: "text",
            text: "💎 MIGIJAMES · NEW BOOKING",
            weight: "bold",
            color: "#C9A884",
            size: "xs"
          },
          {
            type: "text",
            text: "มีรายการจองสิทธิ์ใหม่เข้ามา",
            weight: "bold",
            size: "lg",
            color: "#2C2420",
            margin: "sm"
          }
        ]
      },
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          {
            type: "box",
            layout: "vertical",
            spacing: "sm",
            contents: [
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "👤 ชื่อลูกค้า", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.name, size: "sm", color: "#2C2420", weight: "bold", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "📞 เบอร์โทร", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.phone, size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "💬 LINE ID", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.lineId || "ไม่ได้ระบุ", size: "sm", color: data.lineId ? "#06C755" : "#2C2420", weight: data.lineId ? "bold" : "regular", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "📧 อีเมล", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.email || "ไม่ได้ระบุ", size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "🎯 เป้าหมาย", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.goal || "ไม่ได้ระบุ", size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "📅 วันเกิด", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.birthdate || "ไม่ได้ระบุ", size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              }
            ]
          },
          {
            type: "separator"
          },
          ...(data.message ? [
            {
              type: "box",
              layout: "vertical",
              backgroundColor: "#FDFCF9",
              borderColor: "#E8D9C5",
              borderWidth: "1px",
              paddingAll: "12px",
              cornerRadius: "md",
              contents: [
                {
                  type: "text",
                  text: "📝 ข้อความเพิ่มเติม:",
                  size: "xs",
                  color: "#8C7B6B",
                  weight: "bold"
                },
                {
                  type: "text",
                  text: data.message,
                  size: "sm",
                  color: "#5C4E43",
                  margin: "xs",
                  wrap: true
                }
              ]
            }
          ] : [])
        ]
      },
      footer: {
        type: "box",
        layout: "horizontal",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "secondary",
            color: "#F8F4EE",
            height: "sm",
            action: {
              type: "uri",
              label: "📞 โทรหาลูกค้า",
              uri: `tel:${data.phone}`
            }
          },
          ...(data.lineId ? [
            {
              type: "button",
              style: "primary",
              color: "#06C755",
              height: "sm",
              action: {
                type: "uri",
                label: "💬 ทัก LINE",
                uri: `https://line.me/ti/p/~${data.lineId}`
              }
            }
          ] : [])
        ]
      }
    };
    flexPromise = lineSendAdminFlex(adminIds, flexBubble);
  }

  const [notifySuccess, flexSuccess] = await Promise.all([notifyPromise, flexPromise]);
  return notifySuccess || flexSuccess;
}

// ── Notify: Astro Match ทำ ────────────────────────────────────────────
export async function notifyAstroMatch(data: {
  name: string;
  phone: string;
  birthdate: string;
  zodiacSign: string;
  element: string;
  goal: string;
  gems: string[];
}) {
  // 1. ส่งการแจ้งเตือนแบบ LINE Notify ตัวหนังสือธรรมดาเป็นช่องทางหลัก/สำรอง
  const msg = [
    "\n🔮 MigiJames — วิเคราะห์ดวงชะตาใหม่!",
    `👤 ชื่อ: ${data.name}`,
    `📞 โทร: ${data.phone}`,
    `📅 วันเกิด: ${data.birthdate}`,
    `♈ ราศี: ${data.zodiacSign} | ธาตุ: ${data.element}`,
    `🎯 เป้าหมาย: ${data.goal}`,
    `💎 อัญมณีแนะนำ: ${data.gems.join(", ")}`,
    `⏰ ${new Date().toLocaleString("th-TH")}`,
  ].join("\n");

  const notifyPromise = lineNotify(msg);

  // 2. ส่งการแจ้งเตือนแบบ Premium Flex Message หาแอดมินทุกคนทาง LINE OA
  const adminIds = LINE_ADMIN_ID
    ? LINE_ADMIN_ID.split(",").map(id => id.trim()).filter(Boolean)
    : [];

  let flexPromise = Promise.resolve(false);
  if (adminIds.length > 0) {
    const flexBubble = {
      type: "bubble",
      hero: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#FAF8F5", // Spiritual sanctuary cream
        paddingAll: "20px",
        contents: [
          {
            type: "text",
            text: "🔮 MIGIJAMES · ASTRO MATCH",
            weight: "bold",
            color: "#C9A884",
            size: "xs"
          },
          {
            type: "text",
            text: "วิเคราะห์อัญมณีคู่คลื่นพลังชีวิต",
            weight: "bold",
            size: "md",
            color: "#2C2420",
            margin: "sm"
          }
        ]
      },
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        contents: [
          {
            type: "box",
            layout: "vertical",
            spacing: "sm",
            contents: [
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "👤 ชื่อลูกค้า", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.name, size: "sm", color: "#2C2420", weight: "bold", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "📞 เบอร์โทร", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.phone, size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "📅 วันเกิด", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.birthdate, size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "♈ ราศี / ธาตุ", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: `ราศี${data.zodiacSign} · ธาตุ${data.element}`, size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "🎯 เป้าหมาย", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.goal, size: "sm", color: "#2C2420", flex: 7, wrap: true }
                ]
              },
              {
                type: "box",
                layout: "horizontal",
                contents: [
                  { type: "text", text: "💎 อัญมณี", size: "sm", color: "#8C7B6B", flex: 3 },
                  { type: "text", text: data.gems.join(", "), size: "sm", color: "#9B7A57", weight: "bold", flex: 7, wrap: true }
                ]
              }
            ]
          }
        ]
      },
      footer: {
        type: "box",
        layout: "horizontal",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "secondary",
            color: "#F8F4EE",
            height: "sm",
            action: {
              type: "uri",
              label: "📞 โทรหาลูกค้า",
              uri: `tel:${data.phone}`
            }
          }
        ]
      }
    };

    flexPromise = lineSendAdminFlex(adminIds, flexBubble, "🔮 มีการวิเคราะห์ดวงชะตาใหม่เข้ามาค่ะ");
  }

  const [notifySuccess, flexSuccess] = await Promise.all([notifyPromise, flexPromise]);
  return notifySuccess || flexSuccess;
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
              action: { type: "uri", label: "ดูรายละเอียด", uri: `${SITE}/portal` },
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
              action: { type: "uri", label: "นัดปรึกษา", uri: `${SITE}/contact` },
            },
          ],
        },
      },
    },
  ];

  return linePushMessage(lineUserId, messages);
}
