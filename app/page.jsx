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
  const [leadStep, setLeadStep] = useState(0);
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
    math: "",
    consent: false,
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
    const mathOk = formState.math.trim() === "2";

    if (
      !formState.name ||
      !emailOk ||
      !whatsappOk ||
      !formState.company ||
      !formState.sector ||
      !formState.role ||
      !formState.lives ||
      !mathOk ||
      !formState.consent
    ) {
      setFormMessage("Preencha todos os campos, aceite o consentimento e responda 1 + 1.");
      return;
    }

    setFormMessage("Teste solicitado. Nossa equipe entrara em contato pelo WhatsApp informado.");
    setLeadStep(0);
    setFormState({
      name: "",
      email: "",
      whatsapp: "",
      company: "",
      sector: "",
      role: "",
      lives: "",
      math: "",
      consent: false,
    });
  }

  function goToLeadStep(nextStep) {
    if (nextStep === 1 && (!formState.name || !formState.email || !formState.whatsapp)) {
      setFormMessage("Informe nome, e-mail corporativo e WhatsApp para continuar.");
      return;
    }

    if (
      nextStep === 2 &&
      (!formState.company || !formState.sector || !formState.role || !formState.lives)
    ) {
      setFormMessage("Complete os dados da empresa antes de finalizar.");
      return;
    }

    setFormMessage("");
    setLeadStep(nextStep);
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
        <section className="hero section-shell hero-with-form">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Gestao de saude empresarial</p>
            <h1>Transforme dados do plano de saude em controle de custos.</h1>
            <p className="lead">
              A Reality ajuda empresas e corretoras a enxergar riscos, reduzir desperdicios e
              cuidar melhor dos beneficiarios com inteligencia de dados.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#diagnostico">
                Agendar reuniao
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

          <form className="hero-spa-form" onSubmit={handleSubmit} data-reveal noValidate>
            <div className="spa-form-head">
              <span>Fale com um especialista</span>
              <h2>Agende uma reuniao</h2>
              <p>Preencha os dados para receber uma analise inicial.</p>
            </div>

            <div className="spa-steps" aria-label="Etapas do formulario">
              {["Contato", "Empresa", "Confirmar"].map((step, index) => (
                <button
                  key={step}
                  type="button"
                  className={leadStep === index ? "is-active" : ""}
                  onClick={() => (index < leadStep ? setLeadStep(index) : goToLeadStep(index))}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {leadStep === 0 && (
              <div className="spa-step-panel">
                <label>
                  Nome completo*
                  <input
                    type="text"
                    placeholder="Seu nome"
                    value={formState.name}
                    onChange={(event) => setFormState({ ...formState, name: event.target.value })}
                  />
                </label>
                <label>
                  Email corporativo*
                  <input
                    type="email"
                    placeholder="voce@empresa.com.br"
                    value={formState.email}
                    onChange={(event) => setFormState({ ...formState, email: event.target.value })}
                  />
                </label>
                <label>
                  WhatsApp*
                  <input
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={formState.whatsapp}
                    onChange={(event) =>
                      setFormState({ ...formState, whatsapp: event.target.value })
                    }
                  />
                </label>
                <button className="button button-primary" type="button" onClick={() => goToLeadStep(1)}>
                  Continuar
                </button>
              </div>
            )}

            {leadStep === 1 && (
              <div className="spa-step-panel">
                <label>
                  Empresa*
                  <input
                    type="text"
                    placeholder="Nome da empresa"
                    value={formState.company}
                    onChange={(event) =>
                      setFormState({ ...formState, company: event.target.value })
                    }
                  />
                </label>
                <label>
                  Setor*
                  <select
                    value={formState.sector}
                    onChange={(event) =>
                      setFormState({ ...formState, sector: event.target.value })
                    }
                  >
                    <option value="">Selecione</option>
                    <option value="corretora">Corretora</option>
                    <option value="empresa">Empresa</option>
                    <option value="operadora">Operadora</option>
                    <option value="hospital">Hospital</option>
                  </select>
                </label>
                <label>
                  Qual sua funcao?*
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
                  Quantidade de colaboradores*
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
                <div className="spa-form-actions">
                  <button className="button button-secondary" type="button" onClick={() => setLeadStep(0)}>
                    Voltar
                  </button>
                  <button className="button button-primary" type="button" onClick={() => goToLeadStep(2)}>
                    Continuar
                  </button>
                </div>
              </div>
            )}

            {leadStep === 2 && (
              <div className="spa-step-panel">
                <label>
                  1 + 1 = ?*
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Resposta"
                    value={formState.math}
                    onChange={(event) => setFormState({ ...formState, math: event.target.value })}
                  />
                </label>
                <label className="consent-row">
                  <input
                    type="checkbox"
                    checked={formState.consent}
                    onChange={(event) =>
                      setFormState({ ...formState, consent: event.target.checked })
                    }
                  />
                  Declaro que concordo com o contato comercial e tratamento dos dados informados.
                </label>
                <div className="spa-form-actions">
                  <button className="button button-secondary" type="button" onClick={() => setLeadStep(1)}>
                    Voltar
                  </button>
                  <button className="button button-primary" type="submit">
                    Agendar reuniao
                  </button>
                </div>
              </div>
            )}

            {formMessage && <p className="form-message">{formMessage}</p>}
          </form>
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
            <label>
              1 + 1 = ?
              <input
                type="text"
                inputMode="numeric"
                placeholder="Resposta"
                value={formState.math}
                onChange={(event) => setFormState({ ...formState, math: event.target.value })}
              />
            </label>
            <label className="consent-row lead-consent">
              <input
                type="checkbox"
                checked={formState.consent}
                onChange={(event) => setFormState({ ...formState, consent: event.target.checked })}
              />
              Declaro que concordo com o contato e tratamento dos dados informados.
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
