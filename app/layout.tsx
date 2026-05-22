import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoHub Sport – Tìm HLV Pickleball, Cầu lông, Bóng đá tại Hà Nội",
  description: "Kết nối với HLV thể thao uy tín tại Hà Nội. Xem video kỹ thuật thật, đặt lịch học trong 24 giờ. Pickleball · Cầu lông · Bóng đá.",
  keywords: "HLV pickleball hà nội, gia sư cầu lông, huấn luyện viên bóng đá hà nội, cohub sport",
  openGraph: {
    title: "CoHub Sport – Tìm HLV Thể thao Hà Nội",
    description: "Kết nối HLV uy tín · Video kỹ năng thật · Đặt lịch trong 24h",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{fontFamily:"Inter, system-ui, sans-serif"}}>{children}</body>
    </html>
  );
}
