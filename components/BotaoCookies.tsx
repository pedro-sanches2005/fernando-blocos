"use client";
import { EVENTO_ABRIR_COOKIES } from "@/lib/analytics";

// Reabre o aviso de cookies para a pessoa trocar a escolha (LGPD: revogar o consentimento a qualquer momento).
export default function BotaoCookies() {
  return (
    <button type="button" className="r-link" onClick={() => window.dispatchEvent(new Event(EVENTO_ABRIR_COOKIES))}>
      Preferências de cookies
    </button>
  );
}
