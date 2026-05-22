import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Fee Leak Detector – Find Hidden Stripe Fees Costing You Money",
  description: "Analyze your Stripe transactions to detect fee optimization opportunities, failed payment retry costs, and currency conversion waste."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e80d5420-fa97-4c85-a878-d42c4d8d32df"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
