"use client";
import { useEffect } from "react";
import { evento } from "@/lib/analytics";

// Mede cliques em qualquer link de WhatsApp, telefone ou email do site,
// sem precisar mexer em cada botão. Os eventos viram conversões no Google Ads.
export default function Medicao() {
  useEffect(() => {
    const clique = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      if (href.includes("wa.me/")) evento("clique_whatsapp", { numero: href.split("wa.me/")[1]?.split("?")[0] });
      else if (href.startsWith("tel:")) evento("clique_telefone", { numero: href.slice(4) });
      else if (href.startsWith("mailto:")) evento("clique_email");
    };
    document.addEventListener("click", clique, true);
    return () => document.removeEventListener("click", clique, true);
  }, []);
  return null;
}
