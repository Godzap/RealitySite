"use client";

import { useEffect, useMemo, useState } from "react";

const navItems = [
  { label: "Solucoes", href: "#solucoes" },
  { label: "Para quem", href: "#publicos" },
  { label: "Inteligencia", href: "#inteligencia" },
  { label: "Cases", href: "#cases" },
  { label: "Teste agora", href: "#diagnostico" },
];

const pillars = [
  {
    title: "Alerta",
    eyebrow: "Monitoramento",
    text: "Indicadores de sinistralidade, aniversario de apolices e alertas para situacoes criticas antes da renovacao.",
    items: ["Dashboards executivos", "Highlights on-line", "Ranking de usuarios e procedimentos"],
  },
  {
    title: "Controle",
    eyebrow: "Auditoria",
    text: "Auditoria de contas medicas e investigacao de distorcoes para reduzir desperdicios, erros e cobrancas indevidas.",
    items: ["Checagem de contas", "Analise de altos custos", "Validacao clinica"],
  },
  {
    title: "Gestao",
    eyebrow: "Acao em saude",
    text: "Planos de acao orientados por dados, com apoio medico e acompanhamento populacional para empresas complexas.",
    items: ["Comites de saude", "Mapeamento de riscos", "Programas preventivos"],
  },
];

const cases = [
  {
    metric: "14 -> 4",
    title: "Menos cirurgias evitaveis",
    text: "Campanhas e revisao nutricional reduziram eventos de alto impacto em uma populacao de 1.500 vidas.",
  },
  {
    metric: "R$ 135 mil",
    title: "Distorcao identificada",
    text: "Analise independente apontou diferenca em procedimentos reportados e ajudou a corrigir o faturamento.",
  },
  {
    metric: "Antes da senha",
    title: "Risco antecipado",
    text: "Algoritmos de rastreio sinalizam casos de alto custo antes que virem surpresa no sinistro.",
  },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePillar, setActivePillar] = useState(2);
  const [lives, setLives] = useState(750);
  const [ticket, setTicket] = useState(620);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    whatsapp: "",
    company: "",
    sector: "",
    role: "",
    lives: "",
  });
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const annualCost = useMemo(() => lives * ticket * 12, [lives, ticket]);
  const avoidableWaste = useMemo(() => annualCost * 0.08, [annualCost]);

  function handleSubmit(event) {
    event.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email);
    const whatsappOk = formState.whatsapp.replace(/\D/g, "").length >= 10;

    if (
      !formState.name ||
      !emailOk ||
      !whatsappOk ||
      !formState.company ||
      !formState.sector ||
      !formState.role ||
      !formState.lives
    ) {
      setFormMessage("Preencha todos os campos com e-mail e WhatsApp validos.");
      return;
    }

    setFormMessage("Teste solicitado. Nossa equipe entrara em contato pelo WhatsApp informado.");
    setFormState({ name: "", email: "", whatsapp: "", company: "", sector: "", role: "", lives: "" });
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Reality">
          <span className="brand-mark">R</span>
          <span>Reality</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegacao principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="ghost-link" href="/login">
            Login
          </a>
          <a className="button button-primary" href="#diagnostico">
            Agendar reuniao
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Menu mobile">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Healthtech para saude suplementar</p>
            <h1>
              Gestao de saude da sua carteira de clientes com dados, alertas e acao.
            </h1>
            <p className="lead">
              Corretores entregam mais valor para seus clientes. Empresas ganham colaboradores
              mais saudaveis, produtivos e uma leitura clara dos custos do plano de saude.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#diagnostico">
                Faca um teste agora
              </a>
              <a className="button button-secondary" href="#inteligencia">
                Conhecer solucoes
              </a>
            </div>
            <div className="trust-row" aria-label="Indicadores de confianca">
              <span>LGPD</span>
              <span>Fundada em 2018</span>
              <span>+1 milhao de vidas analisadas</span>
              <span>Auditoria e data analytics</span>
            </div>
          </div>

          <div className="hero-panel" data-reveal>
            <div className="panel-toolbar">
              <span />
              <span />
              <span />
              <strong>Portal Reality</strong>
            </div>
            <div className="score-grid">
              <div>
                <small>Clientes monitorados</small>
                <strong>32</strong>
                <em>empresas em uma so visao</em>
              </div>
              <div>
                <small>Alertas medicos</small>
                <strong>18</strong>
                <em>casos priorizados no mes</em>
              </div>
            </div>
            <div className="chart" aria-label="Grafico demonstrativo">
              {[58, 66, 82, 74, 69, 55, 61].map((height, index) => (
                <span
                  key={index}
                  style={{ "--bar-height": `${height}%` }}
                  className={index === 5 ? "bar-active" : ""}
                />
              ))}
            </div>
            <div className="insight-card">
              <b>Highlight on-line</b>
              <p>Cliente com risco de reajuste alto: acionar plano de acao antes da renovacao.</p>
            </div>
          </div>
        </section>

        <section className="audience-band" id="publicos">
          <div className="section-shell">
            <div className="audience-grid">
              <article data-reveal>
                <span>01</span>
                <h2>Para corretoras</h2>
                <p>
                  Portal para visualizar e comparar clientes, entregar relatorios consultivos e
                  vender gestao de saude com mais autoridade.
                </p>
              </article>
              <article data-reveal>
                <span>02</span>
                <h2>Para empresas</h2>
                <p>
                  Inteligencia para RH, financeiro e diretoria entenderem custos, riscos
                  populacionais e prioridades de cuidado.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="problem-band">
          <div className="section-shell">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">O problema</p>
              <h2>Sem dados confiaveis, o plano vira apenas uma linha crescente de custo.</h2>
              <p>
                Dados fragmentados dificultam negociacao, prevencao e priorizacao dos principais
                ofensores de sinistro.
              </p>
            </div>
            <div className="stats-grid">
              {[
                ["20%+", "reajustes que pressionam o orcamento anual"],
                ["68%", "das empresas sem leitura clara dos ofensores"],
                ["90 dias", "para montar um plano de acao inicial"],
              ].map(([metric, text]) => (
                <article className="stat-card" data-reveal key={metric}>
                  <strong>{metric}</strong>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell split-section" id="inteligencia">
          <div data-reveal>
            <p className="eyebrow">Inteligencia de dados</p>
            <h2>Do relatorio bruto ao plano de acao.</h2>
            <p>
              A plataforma consolida utilizacao, perfil epidemiologico, custos, rankings e alertas
              para transformar a conversa com operadoras e empresas.
            </p>
          </div>
          <div className="feature-list" data-reveal>
            {[
              ["Previsao de reajuste", "Cenarios para negociar antes da renovacao."],
              ["Perfil populacional", "Cronicos, hiperconsultadores, gestantes e riscos."],
              ["Auditoria e transparencia", "Identificacao de erros, fraudes e distorcoes."],
              ["Relatorios com storytelling", "Leitura simples para diretoria, RH e corretora."],
            ].map(([title, text]) => (
              <div className="feature-item" key={title}>
                <span>+</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section-shell" id="solucoes">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Solucoes</p>
            <h2>Solucoes para pequenas, medias e grandes empresas.</h2>
          </div>
          <div className="tabs" data-reveal>
            <div className="tab-buttons" role="tablist" aria-label="Pilares da solucao">
              {pillars.map((pillar, index) => (
                <button
                  key={pillar.title}
                  type="button"
                  role="tab"
                  aria-selected={activePillar === index}
                  className={activePillar === index ? "is-active" : ""}
                  onClick={() => setActivePillar(index)}
                >
                  <small>{pillar.eyebrow}</small>
                  {pillar.title}
                </button>
              ))}
            </div>
            <article className="tab-panel">
              <p className="eyebrow">{pillars[activePillar].eyebrow}</p>
              <h3>{pillars[activePillar].title}</h3>
              <p>{pillars[activePillar].text}</p>
              <ul>
                {pillars[activePillar].items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="section-shell comparison-section">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Compare</p>
            <h2>Pacotes para cada nivel de gestao.</h2>
          </div>
          <div className="comparison-grid" data-reveal>
            {[
              ["Suri Alerta", "Indicadores, rankings, analise de risco e painel para acompanhar sinistralidade."],
              ["Suri Controle", "Inclui alertas on-line, auditoria de contas e historico de utilizacao."],
              ["Suri Gestao", "Abordagem consultiva, equipe medica, comites e planos de acao para grandes clientes."],
            ].map(([title, text]) => (
              <article key={title}>
                <h3>{title.replace("Suri", "Reality")}</h3>
                <p>{text}</p>
                <a href="#diagnostico">Fazer teste</a>
              </article>
            ))}
          </div>
        </section>

        <section className="calculator-band">
          <div className="section-shell calculator" data-reveal>
            <div>
              <p className="eyebrow">Simulador rapido</p>
              <h2>Estime o desperdicio atacavel na sua carteira.</h2>
              <p>
                Ajuste as variaveis para visualizar o tamanho da oportunidade antes de um
                diagnostico completo.
              </p>
            </div>
            <div className="calculator-card">
              <label>
                Vidas cobertas
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="50"
                  value={lives}
                  onChange={(event) => setLives(Number(event.target.value))}
                />
                <strong>{lives.toLocaleString("pt-BR")}</strong>
              </label>
              <label>
                Custo medio mensal por vida
                <input
                  type="range"
                  min="250"
                  max="1800"
                  step="10"
                  value={ticket}
                  onChange={(event) => setTicket(Number(event.target.value))}
                />
                <strong>{formatCurrency(ticket)}</strong>
              </label>
              <div className="result-box">
                <span>Potencial anual de desperdicio mapeavel</span>
                <strong>{formatCurrency(avoidableWaste)}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell" id="cases">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Cases inspirados no mercado</p>
            <h2>Cases de reducao de custo e aumento de saude.</h2>
          </div>
          <div className="case-grid">
            {cases.map((item) => (
              <article className="case-card" data-reveal key={item.title}>
                <strong>{item.metric}</strong>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell final-section" id="diagnostico">
          <div className="final-copy" data-reveal>
            <p className="eyebrow">Faca um teste agora</p>
            <h2>A Reality tem a ferramenta ideal para a gestao de planos empresariais.</h2>
            <p>
              Preencha o cadastro e vamos te mostrar como controlar custos, aumentar a saude dos
              beneficiarios e preparar melhores conversas com clientes e operadoras.
            </p>
          </div>

          <form className="lead-form" onSubmit={handleSubmit} data-reveal noValidate>
            <label>
              Nome completo
              <input
                type="text"
                placeholder="Seu nome"
                value={formState.name}
                onChange={(event) => setFormState({ ...formState, name: event.target.value })}
              />
            </label>
            <label>
              E-mail corporativo
              <input
                type="email"
                placeholder="voce@empresa.com.br"
                value={formState.email}
                onChange={(event) => setFormState({ ...formState, email: event.target.value })}
              />
            </label>
            <label>
              WhatsApp
              <input
                type="tel"
                placeholder="(11) 99999-9999"
                value={formState.whatsapp}
                onChange={(event) =>
                  setFormState({ ...formState, whatsapp: event.target.value })
                }
              />
            </label>
            <label>
              Empresa
              <input
                type="text"
                placeholder="Nome da empresa"
                value={formState.company}
                onChange={(event) => setFormState({ ...formState, company: event.target.value })}
              />
            </label>
            <label>
              Setor
              <select
                value={formState.sector}
                onChange={(event) => setFormState({ ...formState, sector: event.target.value })}
              >
                <option value="">Selecione</option>
                <option value="corretora">Corretora</option>
                <option value="empresa">Empresa</option>
                <option value="operadora">Operadora</option>
                <option value="hospital">Hospital</option>
              </select>
            </label>
            <label>
              Qual sua funcao?
              <select
                value={formState.role}
                onChange={(event) => setFormState({ ...formState, role: event.target.value })}
              >
                <option value="">Selecione</option>
                <option value="rh">RH / Beneficios</option>
                <option value="diretoria">Diretoria</option>
                <option value="corretor">Corretor</option>
                <option value="financeiro">Financeiro</option>
              </select>
            </label>
            <label>
              Quantidade de colaboradores
              <select
                value={formState.lives}
                onChange={(event) => setFormState({ ...formState, lives: event.target.value })}
              >
                <option value="">Selecione</option>
                <option value="100-500">100 a 500</option>
                <option value="501-1000">501 a 1.000</option>
                <option value="1000+">Mais de 1.000</option>
              </select>
            </label>
            <button className="button button-primary" type="submit">
              Agendar reuniao
            </button>
            {formMessage && <p className="form-message">{formMessage}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <span>Reality</span>
        <p>Gestao de saude corporativa com dados, auditoria e acao.</p>
        <a href="#top">Voltar ao topo</a>
      </footer>
    </>
  );
}
