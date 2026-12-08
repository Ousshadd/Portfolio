"use client";

import React, { type ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";

function PublicLayoutContent({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-foreground antialiased transition-colors duration-200">
      <Header lang={lang} />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <PublicLayoutContent>{children}</PublicLayoutContent>
    </LanguageProvider>
  );
}
