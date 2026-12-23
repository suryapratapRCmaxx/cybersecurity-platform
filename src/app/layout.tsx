import type { Metadata } from "next";
import "./globals.css";
import AppShell from "../components/layout/AppShellTemp";

export const metadata: Metadata = {
  title: "NEXUS | Security Intelligence",
  description:
    "Enterprise cybersecurity platform for security relationships, risk, investigation, and remediation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}