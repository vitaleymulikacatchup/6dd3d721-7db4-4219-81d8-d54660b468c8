"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
    >
      <div className="min-h-screen bg-background text-foreground">
        <div className="text-center py-32">
          <h1 className="text-6xl font-bold mb-8">Welcome to Webild</h1>
          <p className="text-xl text-foreground/70 mb-12">No sections have been selected for this landing page.</p>
          <div className="text-sm text-foreground/50">
            <p>Please provide a plan with sections to generate the page content.</p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}