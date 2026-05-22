# CoHub Sport 🏃

Nền tảng kết nối HLV thể thao tại Hà Nội.

## Deploy lên Vercel (5 phút)

### Bước 1: Push lên GitHub
```bash
git init
git add .
git commit -m "Initial CoHub Sport"
git remote add origin https://github.com/YOUR_USERNAME/cohub-sport.git
git push -u origin main
```

### Bước 2: Deploy Vercel
1. Vào vercel.com → "New Project" → Import từ GitHub
2. Vercel tự detect Next.js, bấm Deploy
3. Web live tại: `cohub-sport-xxx.vercel.app`

### Bước 3: Cài Environment Variables trên Vercel
Vào Project Settings → Environment Variables, thêm:

| Key | Value | Cách lấy |
|-----|-------|----------|
| `RESEND_API_KEY` | `re_xxxx` | Đăng ký tại resend.com (free) |
| `NOTIFY_EMAIL` | `your@email.com` | Email nhận thông báo leads |
| `GOOGLE_SHEETS_WEBHOOK_URL` | URL Apps Script | Xem bước 4 |

### Bước 4: Setup Google Sheets nhận leads tự động
1. Mở Google Sheets mới → Tools → Apps Script
2. Dán code sau:
```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Thời gian","Họ tên","SĐT","Môn","Trình độ","Mục tiêu","Loại","HLV muốn kết nối","Trạng thái"]);
  }
  sheet.appendRow([data.timestamp,data.name,data.phone,data.sport,data.level,data.goal,data.type,data.expertName,data.status]);
  return ContentService.createTextOutput("ok");
}
```
3. Deploy → New deployment → Web App → Anyone → Copy URL
4. Dán URL vào `GOOGLE_SHEETS_WEBHOOK_URL`

### Bước 5: Setup Resend gửi email
1. Đăng ký resend.com (miễn phí 3.000 email/tháng)
2. Tạo API Key → copy vào `RESEND_API_KEY`
3. Verify domain hoặc dùng `onboarding@resend.dev` để test

## Development
```bash
npm install
npm run dev
```

## Cấu trúc dự án
```
app/
  page.tsx              # Trang chủ (Landing page)
  tim-hlv/page.tsx      # Tìm HLV (filter, search)
  hlv/[id]/page.tsx     # Profile HLV chi tiết
  tro-thanh-hlv/page.tsx # Đăng ký làm HLV
  api/lead/route.ts     # API nhận leads -> Email + Sheets
components/
  Navbar.tsx
  Footer.tsx
  LeadForm.tsx          # Form đăng ký (dùng ở nhiều nơi)
  ExpertCard.tsx        # Card HLV trong danh sách
lib/
  data.ts               # Data HLV, testimonials
```

## Thêm HLV mới
Mở `lib/data.ts` và thêm object vào mảng `experts`.

## Tùy chỉnh thông tin liên hệ
- Số Zalo: tìm `zalo.me/cohubsport` trong Footer.tsx
- Email: tìm `sport@cohub.vn`
- Địa chỉ: tìm `Cầu Giấy, Hà Nội`
