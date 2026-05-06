import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt Token Cost Predictor — Predict AI Costs Before Running",
  description: "Estimate token usage and cost for prompts across OpenAI, Anthropic, and Google AI models before you run them."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6021ec66-afad-4bc0-a4be-bc89eb70735c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
