import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoBank.vn - Bảng Giá Tiền Điện Tử",
  description: "Cập nhật giá Bitcoin, Ethereum và hơn 10,000+ tiền điện tử theo thời gian thực. Theo dõi vốn hoá thị trường, khối lượng giao dịch và xu hướng giá.",
  keywords: "bitcoin, ethereum, tiền điện tử, giá crypto, thị trường crypto",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-[#0b1120] text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
