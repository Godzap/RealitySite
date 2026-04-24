"use client";

import { useEffect, useState } from "react";

export default function InicioPage() {
  const [email, setEmail] = useState("");
  const [showBuilder, setShowBuilder] = useState(false);
  const [formDraft, setFormDraft] = useState({
    title: "",
    audience: "",
    questions: "Nome completo\nE-mail corporativo\nWhatsApp\nQuantidade de vidas",
  });
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    const session = localStorage.getItem("reality-session");

    if (session) {
      try {
        setEmail(JSON.parse(session).email || "");
      } catch {
        setEmail("");
      }
    }
  }, []);

  function handleCreateForm(event) {
    event.preventDefault();

    if (!formDraft.title || !formDraft.audience || !formDraft.questions) {
      setSavedMessage("Preencha titulo, publico e perguntas para salvar o rascunho.");
      return;
    }

    setSavedMessage("Formulario criado como rascunho. A publicacao entra quando ligarmos o banco.");
  }

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar">
        <a className="brand" href="/" aria-label="Reality">
          <span className="brand-mark">R</span>
          <span>Reality</span>
        </a>
        <nav>
          <a className="is-active" href="/inicio">
            Inicio
          </a>
          <a href="#moderacao">Moderacao</a>
          <a href="#formularios">Formularios</a>
          <a href="#atividade">Atividade</a>
        </nav>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Portal Reality</p>
            <h1>Bem-vindo a Reality</h1>
          </div>
          <div className="dashboard-actions">
            <button
              className="button button-primary"
              type="button"
              onClick={() => setShowBuilder(true)}
            >
              Criar formulario
            </button>
            <a className="button button-secondary" href="/">
              Sair
            </a>
          </div>
        </header>

        <div className="home-hero-card">
          <div>
            <span>Central de operacao</span>
            <h2>Organize formularios, revise leads e acompanhe tudo em um painel moderno.</h2>
            <p>
              Esta tela ja prepara a estrutura para moderacao, criacao de formularios e futuras
              conexoes com banco de dados. Por enquanto os dados ficam simulados no front-end.
            </p>
            {email && <small>Logado como {email}</small>}
          </div>
          <div className="hero-orbit" aria-hidden="true">
            <div>
              <strong>24</strong>
              <small>leads</small>
            </div>
            <div>
              <strong>06</strong>
              <small>formularios</small>
            </div>
            <div>
              <strong>03</strong>
              <small>pendencias</small>
            </div>
          </div>
        </div>

        <div className="dashboard-grid" id="atividade">
          {[
            ["Leads recebidos", "24", "Contatos vindos da landing page"],
            ["Formularios ativos", "6", "Pesquisas e diagnosticos publicados"],
            ["Aguardando revisao", "3", "Itens enviados para moderacao"],
          ].map(([title, metric, text]) => (
            <article key={title}>
              <small>{title}</small>
              <strong>{metric}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <section className="moderation-section" id="moderacao">
          <div className="section-title-row">
            <div>
              <p className="eyebrow">Area da moderacao</p>
              <h2>Revise o que precisa de aprovacao.</h2>
            </div>
            <span>3 pendencias</span>
          </div>

          <div className="moderation-grid">
            {[
              ["Lead novo", "Empresa com 501 a 1.000 vidas solicitou teste.", "Alta prioridade"],
              ["Formulario", "Diagnostico de saude corporativa aguardando revisao.", "Rascunho"],
              ["Conteudo", "Texto do CTA precisa aprovacao antes de publicar.", "Revisar"],
            ].map(([title, text, status]) => (
              <article key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <button type="button">{status}</button>
              </article>
            ))}
          </div>
        </section>

        <section className="forms-section" id="formularios">
          <div className="section-title-row">
            <div>
              <p className="eyebrow">Formularios</p>
              <h2>Crie formularios para diagnostico, triagem ou campanhas.</h2>
            </div>
            <button
              className="button button-primary"
              type="button"
              onClick={() => setShowBuilder((value) => !value)}
            >
              {showBuilder ? "Fechar criador" : "Criar formulario"}
            </button>
          </div>

          {showBuilder && (
            <form className="form-builder" onSubmit={handleCreateForm}>
              <label>
                Titulo do formulario
                <input
                  type="text"
                  placeholder="Ex: Diagnostico de saude empresarial"
                  value={formDraft.title}
                  onChange={(event) =>
                    setFormDraft({ ...formDraft, title: event.target.value })
                  }
                />
              </label>
              <label>
                Publico
                <select
                  value={formDraft.audience}
                  onChange={(event) =>
                    setFormDraft({ ...formDraft, audience: event.target.value })
                  }
                >
                  <option value="">Selecione</option>
                  <option value="empresas">Empresas</option>
                  <option value="corretoras">Corretoras</option>
                  <option value="beneficiarios">Beneficiarios</option>
                </select>
              </label>
              <label className="builder-wide">
                Perguntas
                <textarea
                  value={formDraft.questions}
                  onChange={(event) =>
                    setFormDraft({ ...formDraft, questions: event.target.value })
                  }
                />
              </label>
              <button className="button button-primary" type="submit">
                Salvar rascunho
              </button>
              {savedMessage && <p className="form-message">{savedMessage}</p>}
            </form>
          )}

          <div className="forms-list">
            {[
              ["Diagnostico empresarial", "Publicado", "12 respostas"],
              ["Mapeamento de saude", "Rascunho", "0 respostas"],
              ["Pesquisa de renovacao", "Em revisao", "4 respostas"],
            ].map(([title, status, responses]) => (
              <article key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{responses}</p>
                </div>
                <span>{status}</span>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
