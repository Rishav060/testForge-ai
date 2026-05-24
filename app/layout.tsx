import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TestForge AI — AI-Powered Test Case Generator",
  description: "Generate enterprise-grade unit tests, integration tests, edge cases, and security test scenarios from product requirements in seconds.",
  keywords: ["test generation", "AI testing", "QA automation", "unit tests", "integration tests", "jest"],
  openGraph: {
    title: "TestForge AI",
    description: "From requirements to test suite in seconds.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-forge-bg text-forge-text antialiased">
        {children}
      </body>
    </html>
  );
}
