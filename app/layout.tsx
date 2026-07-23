import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { helveticaNeue } from "@/lib/fonts";
import { Inter } from "next/font/google";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Learnlytics — Analyseur de performances académiques",
  description: "Transformez les feuilles de notes en diagnostic et en plan.",
  icons: {
    icon: "/repere-logo-icon.svg",
    shortcut: "/repere-logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={cn(helveticaNeue.className, "font-sans", inter.variable)}>
      <body className={cn(helveticaNeue.variable, "font-sans antialiased")}>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}