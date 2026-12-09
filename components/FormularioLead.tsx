'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CONTATO } from '@/lib/conteudo';
import { Alerta, Check, Seta } from './Icones';
import { EVENTO_INTERESSE, type Interesse } from './interesse';

type Campos = { nome: string; telefone: string; email: string; aceite: boolean };
type Erros = Partial<Record<keyof Campos, string>>;
type Estado = 'inicial' | 'enviando' | 'sucesso' | 'falha';

declare global { interface Window { dataLayer?: Record<string, unknown>[] } }
const evento = (event: string, dados: Record<string, unknown> = {}) => { (window.dataLayer ??= []).push({ event, ...dados }); };

function mascaraTelefone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validar(c: Campos): Erros {
  const e: Erros = {};
  const nome = c.nome.trim().replace(/\s+/g, ' ');
  if (!nome) e.nome = 'Digite seu nome e sobrenome.';
  else if (nome.split(' ').length < 2) e.nome = 'Falta o sobrenome. Digite nome e sobrenome.';
  const tel = c.telefone.replace(/\D/g, '');
  if (!tel) e.telefone = 'Digite seu telefone com DDD.';
  else if (tel.length < 10) e.telefone = 'Telefone incompleto. Ex.: (11) 91234-5678';
  if (!c.email.trim()) e.email = 'Digite seu e-mail.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) e.email = 'E-mail inválido. Confira o endereço.';
  if (!c.aceite) e.aceite = 'Marque a autorização para enviar.';
  return e;
}

export function FormularioLead() {
  const [campos, setCampos] = useState<Campos>({ nome: '', telefone: '', email: '', aceite: false });
  const [erros, setErros] = useState<Erros>({});
  const [tocados, setTocados] = useState<Partial<Record<keyof Campos, boolean>>>({});
  const [estado, setEstado] = useState<Estado>('inicial');
  const [interesse, setInteresse] = useState<Interesse>('informacoes');
  const [origem, setOrigem] = useState('hero');
  const iniciado = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // CTAs da página: marcam o interesse e focam o primeiro campo vazio
  useEffect(() => {
    const ouvir = (ev: Event) => {
      const { interesse: i, origem: o } = (ev as CustomEvent<{ interesse: Interesse; origem?: string }>).detail;
      setInteresse(i);
      if (o) setOrigem(o);
      setTimeout(() => {
        const vazio = form.current?.querySelector<HTMLInputElement>('input:not([type=checkbox]):placeholder-shown');
        vazio?.focus({ preventScroll: true });
      }, 450);
    };
    window.addEventListener(EVENTO_INTERESSE, ouvir);
    return () => window.removeEventListener(EVENTO_INTERESSE, ouvir);
  }, []);

  const atualizar = <K extends keyof Campos>(k: K, v: Campos[K]) => {
    if (!iniciado.current) { iniciado.current = true; evento('form_start', { origem }); }
    const novo = { ...campos, [k]: v };
    setCampos(novo);
    if (tocados[k] || k === 'aceite') setErros((e) => ({ ...e, [k]: validar(novo)[k] }));
  };

  // valida ao sair do campo, com pequeno atraso para a mensagem não empurrar o botão no meio do clique
  const sair = (k: keyof Campos) => {
    clearTimeout(timers.current[k]);
    timers.current[k] = setTimeout(() => {
      setTocados((t) => ({ ...t, [k]: true }));
      setErros((e) => ({ ...e, [k]: campos[k] ? validar(campos)[k] : e[k] }));
    }, 150);
  };

  const enviar = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar(campos);
    setErros(e);
    setTocados({ nome: true, telefone: true, email: true, aceite: true });
    const primeiro = (['nome', 'telefone', 'email', 'aceite'] as const).find((k) => e[k]);
    if (primeiro) {
      form.current?.querySelector<HTMLInputElement>(`[name="${primeiro}"]`)?.focus();
      evento('submit_error', { campo: primeiro });
      return;
    }
    setEstado('enviando');
    try {
      const params = new URLSearchParams(window.location.search);
      const payload = {
        nome: campos.nome.trim(), telefone: campos.telefone.replace(/\D/g, ''), email: campos.email.trim(),
        interesse, origem, consentimento: true, empreendimento: 'Solaris JD Guedala',
        utm: Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].map((k) => [k, params.get(k)]).filter(([, v]) => v)),
      };
      // Site estático: o lead vai direto para o endpoint do CRM/webhook definido no build.
      // Sem endpoint configurado, a página roda em modo demonstração e não envia dados.
      const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
      if (endpoint) {
        const resp = await fetch(endpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
        });
        if (!resp.ok) throw new Error(String(resp.status));
      } else {
        await new Promise((r) => setTimeout(r, 600));
        console.info('[Solaris] Modo demonstração: lead não enviado.', payload);
      }
      setEstado('sucesso');
      evento('submit_success', { interesse, origem });
    } catch {
      setEstado('falha');
      evento('submit_error', { campo: 'rede' });
    }
  };

  if (estado === 'sucesso') {
    const primeiroNome = campos.nome.trim().split(' ')[0];
    return (
      <div className="form" role="status">
        <div className="form__sucesso">
          <span className="form__sucesso-icone"><Check tamanho={26} color="#fff" /></span>
          <h2>{interesse === 'visita' ? 'Pedido de visita enviado.' : `Recebemos seus dados, ${primeiroNome}.`}</h2>
          <p>{interesse === 'visita'
            ? 'Um consultor da Engelux vai falar com você pelo telefone ou e-mail informado para confirmar dia, horário e local da visita.'
            : 'Um consultor da Engelux vai falar com você pelo telefone ou e-mail informado para apresentar as informações do Solaris JD Guedala.'}</p>
          <p className="form__sucesso-nota">O cadastro registra o seu interesse. Ele não reserva unidade nem gera compromisso de compra.</p>
        </div>
      </div>
    );
  }

  const enviando = estado === 'enviando';
  const campo = (k: 'nome' | 'telefone' | 'email', rotulo: string, props: Record<string, string>) => {
    const erro = tocados[k] ? erros[k] : undefined;
    return (
      <div className="campo">
        <label className="campo__rotulo" htmlFor={`lead-${k}`}>{rotulo}</label>
        <input
          id={`lead-${k}`} name={k} className="campo__entrada" disabled={enviando}
          value={campos[k]} aria-invalid={!!erro} aria-describedby={erro ? `lead-${k}-erro` : undefined}
          onChange={(e) => atualizar(k, k === 'telefone' ? mascaraTelefone(e.target.value) : e.target.value)}
          onBlur={() => sair(k)} {...props}
        />
        {erro && <p id={`lead-${k}-erro`} className="campo__erro"><Alerta tamanho={16} />{erro}</p>}
      </div>
    );
  };

  return (
    <form ref={form} className="form" noValidate onSubmit={enviar} aria-busy={enviando} aria-label="Fale com um consultor da Engelux">
      <div className="form__cab">
        <p className="form__titulo">Fale com um consultor</p>
        <p className="form__subtitulo">Receba plantas e valores ou agende sua visita.</p>
      </div>
      {estado === 'falha' && (
        <p className="form__alerta" role="alert"><Alerta />Não foi possível enviar agora. Seus dados continuam aqui; tente de novo em instantes.</p>
      )}
      {interesse === 'visita' && (
        <p className="form__interesse"><span>Você escolheu <strong>agendar uma visita</strong>. O consultor confirma dia, horário e local.</span>
          <button type="button" onClick={() => setInteresse('informacoes')}>Prefiro só receber informações</button></p>
      )}
      <div className="form__linha">
        {campo('nome', 'Nome completo', { type: 'text', autoComplete: 'name', placeholder: 'Seu nome e sobrenome', enterKeyHint: 'next' })}
        {campo('telefone', 'Telefone / WhatsApp', { type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national', placeholder: '(11) 91234-5678', enterKeyHint: 'next' })}
        {campo('email', 'E-mail', { type: 'email', inputMode: 'email', autoComplete: 'email', placeholder: 'voce@email.com', enterKeyHint: 'send' })}
        <div className="form__envio">
          <button type="submit" className="botao botao--primario" disabled={enviando}>
            {enviando ? 'Enviando…' : estado === 'falha' ? 'Tentar novamente' : interesse === 'visita' ? 'Pedir agendamento' : 'Receber informações'}
            {!enviando && <Seta />}
          </button>
        </div>
      </div>
      <hr className="form__separador" />
      <label className="check">
        <input type="checkbox" name="aceite" checked={campos.aceite} disabled={enviando}
          aria-invalid={!!(tocados.aceite && erros.aceite)} aria-describedby={tocados.aceite && erros.aceite ? 'lead-aceite-erro' : undefined}
          onChange={(e) => atualizar('aceite', e.target.checked)} />
        <span>
          Ao enviar, você autoriza a Engelux a entrar em contato sobre o Solaris JD Guedala pelos contatos informados, conforme a{' '}
          <a href={CONTATO.privacidade} target="_blank" rel="noopener">Política de Privacidade</a>.
        </span>
      </label>
      {tocados.aceite && erros.aceite && <p id="lead-aceite-erro" className="campo__erro" style={{ marginTop: 10 }}><Alerta tamanho={16} />{erros.aceite}</p>}
    </form>
  );
}
