// Medição com a tag do Google (gtag) e o consentimento de cookies (LGPD).
// Sem consentimento, a tag roda no "modo de consentimento": não grava cookies nem identifica a pessoa.

export const CHAVE_CONSENTIMENTO = "fernando-consentimento"; // "aceito" | "recusado"
export const EVENTO_ABRIR_COOKIES = "fernando:abrir-cookies";

type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | undefined =>
  typeof window !== "undefined" ? (window as unknown as { gtag?: Gtag }).gtag : undefined;

// Envia um evento (ex.: clique no WhatsApp). Não faz nada se a tag não carregou.
export function evento(nome: string, params: Record<string, unknown> = {}) {
  gtag()?.("event", nome, params);
}

export function lerConsentimento(): "aceito" | "recusado" | null {
  try {
    const v = localStorage.getItem(CHAVE_CONSENTIMENTO);
    return v === "aceito" || v === "recusado" ? v : null;
  } catch { return null; }
}

export function salvarConsentimento(aceito: boolean) {
  try { localStorage.setItem(CHAVE_CONSENTIMENTO, aceito ? "aceito" : "recusado"); } catch { /* sem storage */ }
  const s = aceito ? "granted" : "denied";
  gtag()?.("consent", "update", { ad_storage: s, analytics_storage: s, ad_user_data: s, ad_personalization: s });
}

// Script que roda antes da tag: começa tudo negado e aplica a escolha já salva.
export const scriptConsentimento = (id: string) => `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var c=null;try{c=localStorage.getItem('${CHAVE_CONSENTIMENTO}')}catch(e){}
var s=c==='aceito'?'granted':'denied';
gtag('consent','default',{ad_storage:s,analytics_storage:s,ad_user_data:s,ad_personalization:s,wait_for_update:500});
gtag('set','ads_data_redaction',s!=='granted');
gtag('js',new Date());gtag('config','${id}');`;

// Link do último orçamento enviado (para reabrir o WhatsApp na página /obrigado).
export const CHAVE_ULTIMO_WHATS = "fernando-ultimo-whats";
