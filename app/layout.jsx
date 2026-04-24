import "./globals.css";

export const metadata = {
  title: "Reality - Gestao de saude empresarial",
  description:
    "Gestao inteligente de saude corporativa com dados, auditoria, alertas e planos de acao para reduzir custos com planos empresariais.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
