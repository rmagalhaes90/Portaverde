/**
 * PORTA VERDE — Editorial travel with Irish doorway motifs.
 * Deep navy, terracotta thresholds, Georgian arches, human Portuguese guidance.
 */
import { FormEvent, useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  DoorOpen,
  Menu,
  MessageCircle,
  Plane,
  Sparkles,
  X,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Consultoria que escuta",
    text: "A gente começa entendendo o seu momento, orçamento e objetivos para traçar uma rota que faça sentido.",
    tone: "terra",
  },
  {
    number: "02",
    title: "Escola na medida",
    text: "Comparamos cursos, datas e cidades entre escolas parceiras para você escolher com clareza.",
    tone: "green",
  },
  {
    number: "03",
    title: "Passagem alinhada",
    text: "Buscamos as opções que conversam com a sua matrícula, seu calendário e as exigências do processo.",
    tone: "blue",
  },
  {
    number: "04",
    title: "Presença até chegar",
    text: "Documentos, seguro e dúvidas de chegada: você não precisa atravessar essa etapa sozinho.",
    tone: "gold",
  },
];

const cities = [
  ["Dublin", "Ritmo de capital, mais oportunidades e uma comunidade brasileira maior."],
  ["Galway", "Uma cidade cultural, acolhedora e próxima das paisagens da costa oeste."],
  ["Cork", "Vida universitária, boa infraestrutura e escala mais tranquila para começar."],
  ["Limerick", "Mais imersão no cotidiano irlandês e uma experiência fora do óbvio."],
];

const steps = [
  ["01", "A conversa", "Você conta onde está hoje e para onde quer ir. Sem compromisso, sem discurso pronto."],
  ["02", "A sua rota", "Montamos possibilidades de cidade, escola, curso e datas para o seu cenário."],
  ["03", "A reserva", "Apoiamos a matrícula e organizamos os próximos documentos com você."],
  ["04", "O embarque", "Seguimos por perto para que os primeiros dias na Irlanda comecem mais leves."],
];

const benefits = [
  ["Tempo devolvido", "Menos abas abertas. Mais segurança para decidir."],
  ["Valores claros", "Escolhas explicadas antes de cada próximo passo."],
  ["Em português", "Orientação direta, no seu idioma e no seu ritmo."],
  ["Menos ruído", "A gente ajuda a evitar desencontros de datas e documentos."],
  ["Visão local", "Cidades e escolas comparadas pelo que importa para você."],
  ["Apoio contínuo", "Uma referência humana quando a mudança começa a acontecer."],
];

const faqs = [
  ["A primeira conversa tem custo?", "Não. A conversa inicial é gratuita e serve para entendermos seu objetivo, sem compromisso de contratação."],
  ["Vocês cobram uma taxa sobre a escola?", "A proposta é apresentada com transparência antes de qualquer decisão. Na conversa, explicamos como funciona a intermediação com cada escola parceira."],
  ["Preciso já saber qual cidade quero?", "Não. Comparamos Dublin, Cork, Galway e Limerick de acordo com seu perfil, curso, orçamento e estilo de vida."],
  ["Posso pedir ajuda com a passagem aérea?", "Sim. Quando aplicável, buscamos opções que conversem com a data de início do curso e com o seu planejamento."],
  ["Vocês orientam sobre documentação?", "Orientamos sobre as etapas e os documentos normalmente envolvidos na sua jornada, incluindo seguro e comprovação financeira."],
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a className="brand" href="#inicio" aria-label="Porta Verde — voltar ao início">
      <img src="/manus-storage/portaverde-mark_b79b9440.png" alt="" className="brand__mark" />
      {!compact && <span>Porta <em>Verde</em><small>Intercâmbio · Irlanda</small></span>}
    </a>
  );
}

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {body && <p className="section-heading__body">{body}</p>}
    </div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);
  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="site-shell" id="inicio">
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="nav-frame">
          <Brand />
          <nav className="nav-links" aria-label="Navegação principal">
            <a href="#servicos">O caminho</a>
            <a href="#irlanda">A Irlanda</a>
            <a href="#processo">Como funciona</a>
            <a href="#perguntas">Dúvidas</a>
          </nav>
          <a className="nav-cta" href="#contato">Falar com a gente <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}>
            {mobileOpen ? <X size={22} /> : <Menu size={23} />}
          </button>
        </div>
        <div className={`mobile-nav ${mobileOpen ? "mobile-nav--open" : ""}`}>
          <a href="#servicos" onClick={closeMenu}>O caminho</a>
          <a href="#irlanda" onClick={closeMenu}>A Irlanda</a>
          <a href="#processo" onClick={closeMenu}>Como funciona</a>
          <a href="#perguntas" onClick={closeMenu}>Dúvidas</a>
          <a className="mobile-nav__cta" href="#contato" onClick={closeMenu}>Falar com a gente <ArrowUpRight size={16} /></a>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__image" role="img" aria-label="Porta georgiana terracota entreaberta em Dublin" />
          <div className="hero__grain" />
          <div className="hero__content content-frame">
            <div className="hero__copy reveal">
              <p className="eyebrow eyebrow--light"><span />Consultoria de intercâmbio · Irlanda</p>
              <h1 id="hero-title">Toda mudança começa <em>abrindo uma porta.</em></h1>
              <p className="hero__lede">Da escolha da escola à sua chegada, transformamos a vontade de estudar na Irlanda em um plano possível de seguir.</p>
              <div className="hero__actions">
                <a className="button button--primary" href="#contato">Agendar conversa gratuita <ArrowDownRight size={18} /></a>
                <a className="text-link text-link--light" href="#servicos">Conheça o caminho <span>↗</span></a>
              </div>
              <div className="hero__proof">
                <span>Sem taxa escondida</span><i /> <span>Atendimento em português</span><i /> <span>Do primeiro e-mail ao embarque</span>
              </div>
            </div>
            <div className="hero__stamp reveal" aria-label="Porta Verde — rota número 01">
              <span>Rota</span><strong>01</strong><small>Brasil → Irlanda</small>
            </div>
          </div>
          <a className="hero__scroll" href="#servicos" aria-label="Descer para conhecer os serviços"><span /> Explorar</a>
        </section>

        <section id="servicos" className="services content-frame">
          <SectionHeading eyebrow="O caminho, sem atalhos" title="Quatro portas. Uma rota que é sua." body="Cada etapa tem um apoio específico. Você começa por onde faz sentido e sabe o que vem depois." />
          <div className="service-grid">
            {services.map((service, index) => (
              <article className={`service-card service-card--${service.tone} reveal`} key={service.number} style={{ transitionDelay: `${index * 55}ms` }}>
                <div className="service-card__portal"><span className="service-card__arch" /><span className="service-card__slab" /><small>{service.number}</small></div>
                <div className="service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="service-card__number">PORTA {service.number}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="irlanda" className="ireland-section">
          <div className="content-frame ireland-layout">
            <div className="ireland-copy">
              <SectionHeading eyebrow="Por que a Irlanda" title="Um país pequeno. Uma vida que pode crescer muito." body="Inglês no dia a dia, permissão de trabalho durante os estudos e uma Europa inteira logo ali: a Irlanda equilibra oportunidade e acolhimento." />
              <div className="city-list">
                {cities.map(([city, text]) => <div className="city-item" key={city}><h3>{city}</h3><p>{text}</p></div>)}
              </div>
            </div>
            <div className="ireland-visual reveal">
              <img src="/manus-storage/portaverde-ireland-editorial_f34e51f4.jpg" alt="Porta aberta diante de uma paisagem da costa irlandesa" />
              <div className="ireland-visual__note"><Compass size={18} /><span><b>53.3498° N</b><br />Ilha da Irlanda</span></div>
            </div>
          </div>
        </section>

        <section id="processo" className="process-section content-frame">
          <SectionHeading eyebrow="Como funciona" title="Do primeiro “e se?” ao primeiro dia de aula." />
          <div className="process-line" aria-hidden="true" />
          <div className="process-grid">
            {steps.map(([number, title, text], index) => (
              <article className="process-step reveal" key={number} style={{ transitionDelay: `${index * 70}ms` }}>
                <span className="process-step__number">{number}</span>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="reason-section">
          <div className="content-frame reason-layout">
            <div className="reason-intro reveal">
              <p className="eyebrow"><span />Por que ir acompanhado</p>
              <h2>Deixar a dúvida para trás também é parte da viagem.</h2>
              <p>Você continua escolhendo. Só não precisa escolher no escuro.</p>
              <a className="text-link" href="#contato">Contar meu plano <span>↗</span></a>
            </div>
            <div className="benefits-list">
              {benefits.map(([title, text], index) => <div className="benefit-item reveal" style={{ transitionDelay: `${index * 45}ms` }} key={title}><span><Check size={15} /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="support-section content-frame">
          <div className="support-label"><Sparkles size={16} /> O que fica do nosso lado</div>
          <div className="support-grid">
            <article className="support-card reveal"><DoorOpen size={27} strokeWidth={1.55} /><h3>Plano com começo, meio e próximo passo</h3><p>Uma conversa boa vira uma rota concreta, não uma lista interminável de possibilidades.</p></article>
            <article className="support-card reveal" style={{ transitionDelay: "70ms" }}><Plane size={27} strokeWidth={1.55} /><h3>Detalhes que conversam entre si</h3><p>Curso, datas e deslocamento são organizados como partes da mesma viagem.</p></article>
            <article className="support-card reveal" style={{ transitionDelay: "140ms" }}><MessageCircle size={27} strokeWidth={1.55} /><h3>Uma referência humana no processo</h3><p>Dúvida importante merece resposta clara — em português e sem linguagem enrolada.</p></article>
          </div>
        </section>

        <section id="perguntas" className="faq-section">
          <div className="content-frame faq-layout">
            <div className="faq-intro"><SectionHeading eyebrow="Perguntas frequentes" title="Dúvida boa é a que você coloca na mesa." body="Se a sua não estiver aqui, a primeira conversa é o lugar certo para começar." /></div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => {
                const isOpen = openFaq === index;
                return <div className={`faq-item ${isOpen ? "faq-item--open" : ""}`} key={question}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen}>
                    <span>{question}</span><ChevronDown size={19} />
                  </button>
                  <div className="faq-item__answer"><p>{answer}</p></div>
                </div>;
              })}
            </div>
          </div>
        </section>

        <section id="contato" className="contact-section">
          <div className="contact__backdrop" />
          <div className="content-frame contact-layout">
            <div className="contact-copy reveal">
              <p className="eyebrow eyebrow--light"><span />Vamos conversar</p>
              <h2>A próxima porta pode ser a sua.</h2>
              <p>Conte um pouco de onde você está agora. A gente responde com atenção e sem roteiro engessado.</p>
              <div className="contact-direct">
                <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer"><span>WhatsApp</span> +55 (00) 00000-0000 <ArrowUpRight size={15} /></a>
                <a href="mailto:contato@portaverde.com.br"><span>E-mail</span> contato@portaverde.com.br <ArrowUpRight size={15} /></a>
              </div>
              <p className="contact-copy__note">Os dados de contato podem ser atualizados com os canais oficiais antes da publicação.</p>
            </div>
            <form className="contact-form reveal" onSubmit={submitForm}>
              <div className="contact-form__head"><span>Seu primeiro passo</span><b>Rota de conversa</b></div>
              <div className="field-pair"><label>Nome<input required type="text" name="nome" placeholder="Como podemos chamar você?" /></label><label>WhatsApp<input required type="tel" name="whatsapp" placeholder="(00) 00000-0000" /></label></div>
              <label>E-mail<input required type="email" name="email" placeholder="voce@email.com" /></label>
              <label>Em que momento você está?<select name="momento" defaultValue=""><option value="" disabled>Escolha uma opção</option><option>Estou pesquisando possibilidades</option><option>Já sei quando quero viajar</option><option>Já tenho uma cidade em mente</option><option>Quero alinhar escola e passagem</option></select></label>
              <label>Me conte um pouco<textarea name="mensagem" placeholder="Ex.: quero estudar inglês por 6 meses e ainda estou comparando cidades." /></label>
              <button className="button button--primary" type="submit">Enviar mensagem <ArrowDownRight size={18} /></button>
              <p className={`form-status ${formSent ? "form-status--visible" : ""}`} aria-live="polite">Recebemos seu pedido. Conecte este formulário ao seu e-mail ou CRM antes de publicar para receber as mensagens.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-frame footer-layout"><Brand /><p>© 2026 Porta Verde Intercâmbio. Todos os direitos reservados.</p><a href="#inicio">Voltar ao topo <ArrowUpRight size={14} /></a></div>
      </footer>
    </div>
  );
}
