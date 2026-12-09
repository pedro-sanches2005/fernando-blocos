"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { EVENTO_ABRIR_COOKIES, lerConsentimento, salvarConsentimento } from "@/lib/analytics";

// Aviso de cookies (LGPD): o Google só grava cookies de medição e anúncios depois do "Aceitar".
// A escolha fica no navegador e pode ser trocada pelo link "Preferências de cookies" no rodapé.
export default function AvisoCookies() {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    if (!lerConsentimento()) setVer(true);
    const abrir = () => setVer(true);
    window.addEventListener(EVENTO_ABRIR_COOKIES, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR_COOKIES, abrir);
  }, []);
  const escolher = (aceito: boolean) => { salvarConsentimento(aceito); setVer(false); };

  return (
    <AnimatePresence>
      {ver && (
        <motion.aside className="aviso" role="region" aria-label="Aviso de cookies"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.3, delay: 0.6 }}>
          <p>
            <b>Cookies.</b> Usamos cookies do Google para medir as visitas e os nossos anúncios. Você escolhe se aceita.{" "}
            <Link href="/privacidade#cookies">Saiba mais</Link>
          </p>
          <div className="aviso-botoes">
            <button type="button" className="btn ghost" onClick={() => escolher(false)}>Recusar</button>
            <button type="button" className="btn" onClick={() => escolher(true)}>Aceitar</button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
