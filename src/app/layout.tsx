import type { Metadata } from "next";
import "./globals.css";
import { MockAuthProvider } from "@/contexts/MockAuthContext";

export const metadata: Metadata = {
  title: "TalentFlex - Dashboard",
  description: "Modern talent management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <MockAuthProvider>
          {children}
        </MockAuthProvider>
      </body>
    </html>
  );
}
