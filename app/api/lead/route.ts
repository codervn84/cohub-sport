import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, sport, level, goal, type, expertName } = body;

    if (!name || !phone || !sport) {
      return NextResponse.json({ error: "Thiếu thông tin bắt buộc" }, { status: 400 });
    }

    const timestamp = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    const sportLabels: Record<string, string> = {
      pickleball: "Pickleball", badminton: "Cầu lông", football: "Bóng đá / Futsal"
    };
    const levelLabels: Record<string, string> = {
      beginner: "Mới bắt đầu", basic: "Đã biết cơ bản", intermediate: "Trung cấp"
    };

    // 1. Google Sheets via Apps Script webhook
    const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (sheetsWebhookUrl) {
      await fetch(sheetsWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timestamp, name, phone,
          sport: sportLabels[sport] || sport,
          level: levelLabels[level] || level || "",
          goal: goal || "",
          type: type || "learner",
          expertName: expertName || "",
          status: "Mới",
        }),
      }).catch(() => {});
    }

    // 2. Email via Resend
    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.NOTIFY_EMAIL || "admin@cohubsport.vn";
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${resendKey}` },
        body: JSON.stringify({
          from: "CoHub Sport <noreply@cohubsport.vn>",
          to: [notifyEmail],
          subject: `🏃 Lead mới: ${name} – ${sportLabels[sport] || sport}`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
              <div style="background:#D85A30;padding:24px;border-radius:12px 12px 0 0">
                <h1 style="color:#fff;margin:0;font-size:22px">CoHub Sport · Lead mới</h1>
              </div>
              <div style="background:#fff;border:1px solid #eee;padding:24px;border-radius:0 0 12px 12px">
                <table style="width:100%;border-collapse:collapse">
                  <tr><td style="padding:8px 0;color:#888;width:140px">Thời gian</td><td style="padding:8px 0;font-weight:500">${timestamp}</td></tr>
                  <tr><td style="padding:8px 0;color:#888">Họ tên</td><td style="padding:8px 0;font-weight:500;font-size:18px;color:#D85A30">${name}</td></tr>
                  <tr><td style="padding:8px 0;color:#888">SĐT / Zalo</td><td style="padding:8px 0;font-weight:500;font-size:16px">${phone}</td></tr>
                  <tr><td style="padding:8px 0;color:#888">Môn học</td><td style="padding:8px 0;font-weight:500">${sportLabels[sport] || sport}</td></tr>
                  <tr><td style="padding:8px 0;color:#888">Trình độ</td><td style="padding:8px 0">${levelLabels[level] || "Chưa cho biết"}</td></tr>
                  <tr><td style="padding:8px 0;color:#888">Mục tiêu</td><td style="padding:8px 0">${goal || "—"}</td></tr>
                  ${expertName ? `<tr><td style="padding:8px 0;color:#888">HLV muốn kết nối</td><td style="padding:8px 0;font-weight:500">${expertName}</td></tr>` : ""}
                  <tr><td style="padding:8px 0;color:#888">Loại</td><td style="padding:8px 0">${type === "expert" ? "HLV muốn dạy" : "Học viên tìm HLV"}</td></tr>
                </table>
                <div style="background:#FAECE7;border-radius:8px;padding:16px;margin-top:20px">
                  <p style="margin:0;font-weight:600;color:#4A1B0C">⚡ Liên hệ lại trong 30 phút!</p>
                  <p style="margin:4px 0 0;color:#712B13;font-size:14px">Gọi hoặc nhắn Zalo: <strong>${phone}</strong></p>
                </div>
              </div>
            </div>`,
        }),
      }).catch(() => {});
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
