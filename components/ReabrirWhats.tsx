"use client";
import { useEffect, useState } from "react";
import { CHAVE_ULTIMO_WHATS } from "@/lib/analytics";

// Na página /obrigado: reabre a conversa do último orçamento, caso o WhatsApp não tenha aberto.
export default function ReabrirWhats() {
  const [link, setLink] = useState<string | null>(null);
  useEffect(() => { try { setLink(sessionStorage.getItem(CHAVE_ULTIMO_WHATS)); } catch { /* sem storage */ } }, []);
  if (!link) return null;
  return (
    <a className="btn ob-zap" href={link} target="_blank" rel="noopener noreferrer">
      O WhatsApp não abriu? Toque aqui
    </a>
  );
}
