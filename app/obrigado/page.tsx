import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Rodape from "@/components/Rodape";
import ReabrirWhats from "@/components/ReabrirWhats";

// Página de confirmação do orçamento. Também serve de "conversão" no Google Ads (visita a /obrigado = orçamento enviado).
// Fica fora do Google (noindex) e do sitemap.
export const metadata: Metadata = {
  title: "Pedido enviado | Fernando Blocos",
  robots: { index: false, follow: false },
  alternates: { canonical: "/obrigado" },
};

export default function Obrigado() {
  return (
    <>
      <header className="lg-topo">
        <Link href="/" className="lg-volta" aria-label="Voltar para o catálogo da Fernando Blocos">
          <Image src="/logo.png" alt="" width={70} height={65} />
          <span>← Voltar ao catálogo</span>
        </Link>
      </header>
      <main id="conteudo" className="lg obrigado">
        <span className="ob-check" aria-hidden>✓</span>
        <span className="eyebrow">Fernando Blocos</span>
        <h1>Seu pedido foi para o WhatsApp!</h1>
        <p className="lg-resumo">
          Confira a conversa que abriu e toque em <strong>Enviar</strong>. Nossa equipe responde com preço, frete e prazo de entrega.
        </p>
        <div className="ob-acoes">
          <ReabrirWhats />
          <Link href="/#linha" className="btn ghost">Voltar ao catálogo</Link>
        </div>
      </main>
      <Rodape />
    </>
  );
}
