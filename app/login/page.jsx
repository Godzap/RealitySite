"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    if (!credentials.email || !credentials.password) {
      setMessage("Informe e-mail e senha para entrar.");
      return;
    }

    localStorage.setItem("reality-session", JSON.stringify({ email: credentials.email }));
    router.push("/inicio");
  }

  return (
    <main className="auth-page">
      <section className="auth-shell">
        <a className="brand auth-brand" href="/" aria-label="Reality">
          <span className="brand-mark">R</span>
          <span>Reality</span>
        </a>

        <div className="auth-grid">
          <div className="auth-copy">
            <p className="eyebrow">Area do cliente</p>
            <h1>Entre para acessar sua gestao de saude.</h1>
            <p>
              Esta tela ja esta pronta para receber autenticacao real quando o banco de dados for
              integrado. Por enquanto, qualquer e-mail e senha preenchem o fluxo.
            </p>
            <div className="auth-highlights">
              <span>Dashboards</span>
              <span>Clientes</span>
              <span>Alertas</span>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleLogin} noValidate>
            <h2>Login</h2>
            <label>
              E-mail
              <input
                type="email"
                placeholder="voce@empresa.com.br"
                value={credentials.email}
                onChange={(event) =>
                  setCredentials({ ...credentials, email: event.target.value })
                }
              />
            </label>
            <label>
              Senha
              <input
                type="password"
                placeholder="Digite sua senha"
                value={credentials.password}
                onChange={(event) =>
                  setCredentials({ ...credentials, password: event.target.value })
                }
              />
            </label>
            <button className="button button-primary" type="submit">
              Entrar
            </button>
            {message && <p className="form-message">{message}</p>}
            <a className="auth-back" href="/">
              Voltar para a landing page
            </a>
          </form>
        </div>
      </section>
    </main>
  );
}
