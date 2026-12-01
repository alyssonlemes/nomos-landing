import { Check, FileSpreadsheet, History, MessageSquare, Paperclip, Search } from "lucide-react";

import { ordem } from "@/components/motion/ordem";
import { Janela, Rotulo, Selo } from "@/components/mockups/Janela";

/* Dados ilustrativos. Os rótulos seguem as telas reais do Nomos. */

const CNJ = "0001234-56.2024.8.26.0100";

function Campo({ rotulo, valor, i }: { rotulo: string; valor: string; i: number }) {
  return (
    <div className="nm-peca rounded-xl border border-nm-line px-3 py-2.5" style={ordem(i)}>
      <Rotulo>{rotulo}</Rotulo>
      <p className="mt-1 truncate text-[13px] font-medium">{valor}</p>
    </div>
  );
}

export function TelaCadastro() {
  return (
    <Janela titulo="Processos · Novo processo">
      <Rotulo>Número CNJ</Rotulo>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <div className="flex min-w-0 flex-1 items-center rounded-xl border border-nm-line bg-nm-surface px-3 py-2.5">
          <span className="nm-digitar block overflow-hidden whitespace-nowrap font-mono text-[13px] tabular-nums">{CNJ}</span>
        </div>
        <span
          className="nm-peca inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-nm-accent px-3 text-[12px] font-semibold text-nm-on-accent"
          style={ordem(11)}
        >
          <Search className="size-3.5" /> Consultar DataJud
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Campo i={13} rotulo="Tribunal / Fórum" valor="TJSP" />
        <Campo i={14} rotulo="Órgão julgador" valor="2ª Vara Cível" />
        <Campo i={15} rotulo="Valor da causa" valor="R$ 48.500,00" />
        <Campo i={16} rotulo="Data de distribuição" valor="12/03/2024" />
      </div>
      <div className="nm-peca mt-4" style={ordem(18)}>
        <Rotulo>Partes identificadas</Rotulo>
        <ul className="mt-2 space-y-1.5 text-[13px]">
          <li className="flex items-center justify-between gap-2 rounded-lg bg-nm-subtle px-3 py-2">
            <span className="truncate">Maria A. Souza</span>
            <Selo>Polo ativo</Selo>
          </li>
          <li className="flex items-center justify-between gap-2 rounded-lg bg-nm-subtle px-3 py-2">
            <span className="truncate">Construtora Exemplo Ltda.</span>
            <Selo>Polo passivo</Selo>
          </li>
        </ul>
      </div>
    </Janela>
  );
}

const ANDAMENTOS = [
  { nome: "Juntada de petição", data: "18/11/2024" },
  { nome: "Conclusos para despacho", data: "02/12/2024" },
  { nome: "Publicação de despacho", data: "09/12/2024", nova: true },
];

export function TelaAcompanhamento() {
  return (
    <Janela titulo="Processos · Ficha do processo">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-mono text-[12px] text-nm-muted">{CNJ}</p>
          <p className="mt-1 truncate text-[15px] font-semibold">Procedimento Comum Cível</p>
        </div>
        <span
          className="nm-peca inline-flex shrink-0 items-center gap-1.5 rounded-full border border-nm-line px-2.5 py-1 text-[11px] font-medium"
          style={ordem(1)}
        >
          <span className="size-1.5 rounded-full bg-nm-ink" /> Acompanhando
        </span>
      </div>
      <div className="mt-5 flex gap-4 overflow-hidden border-b border-nm-line text-[12px] sm:gap-5">
        <span className="pb-2 text-nm-muted">Dados</span>
        <span className="-mb-px border-b-2 border-nm-ink pb-2 font-semibold">Andamentos</span>
        <span className="pb-2 text-nm-muted">Prazos (1)</span>
        <span className="pb-2 text-nm-muted">Publicações</span>
      </div>
      <ul className="mt-4 space-y-2.5">
        {ANDAMENTOS.map((a, i) => (
          <li key={a.nome} className="nm-peca flex items-start gap-3 rounded-xl border border-nm-line p-3" style={ordem(3 + i * 2)}>
            <History className="mt-0.5 size-4 shrink-0 text-nm-muted" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[13px] font-medium">{a.nome}</p>
                <span className="shrink-0 font-mono text-[11px] text-nm-muted">{a.data}</span>
              </div>
              {a.nova && (
                <p className="mt-1.5 text-[12px] leading-relaxed text-nm-muted">
                  Nova publicação recebida. <span className="font-medium text-nm-ink">A tratar.</span>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Janela>
  );
}

export function TelaPrazos() {
  return (
    <Janela titulo="Processos · Prazos">
      <div className="flex gap-2">
        <Selo forte>Em aberto</Selo>
        <Selo>Cumpridos</Selo>
      </div>
      <div className="nm-peca mt-4 rounded-xl border border-nm-line p-4" style={ordem(2)}>
        <p className="text-[11px] text-nm-muted">Publicação em 09/12/2024</p>
        <p className="mt-2 text-[13px] leading-relaxed">
          “…intime-se a parte autora para que se manifeste, no{" "}
          <mark className="rounded bg-nm-subtle px-1 font-semibold text-nm-ink">prazo de 15 dias</mark>, sobre a contestação.”
        </p>
        <div className="nm-peca mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-nm-line pt-3" style={ordem(5)}>
          <div>
            <Rotulo>Vencimento estimado</Rotulo>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums">02/01/2025</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg border border-nm-line px-2.5 py-1.5 text-[11px] font-medium">
            <Check className="size-3.5" /> Marcar cumprido
          </span>
        </div>
      </div>
      <div className="nm-peca mt-3 rounded-xl border border-dashed border-nm-line p-4" style={ordem(8)}>
        <p className="text-[11px] text-nm-muted">Andamento em 02/12/2024</p>
        <p className="mt-2 text-[12px] leading-relaxed text-nm-muted">O texto não traz a quantidade de dias. Confira o prazo na íntegra.</p>
      </div>
    </Janela>
  );
}

export function TelaJurimetria() {
  return (
    <Janela titulo="Jurimetria">
      <div className="ml-auto w-fit max-w-full rounded-2xl rounded-br-md bg-nm-subtle px-3.5 py-2.5 text-[12px] sm:text-[13px]">
        <span className="font-mono tabular-nums">{CNJ}</span> no TJSP
      </div>
      <div className="nm-peca mt-4 rounded-2xl border border-nm-line p-4" style={ordem(2)}>
        <Rotulo>Previsão de tramitação</Rotulo>
        <p className="mt-2 font-display text-3xl font-semibold tracking-tight tabular-nums">184 dias restantes</p>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-nm-subtle">
          <div className="nm-barra h-full w-[56%] rounded-full bg-nm-ink" style={ordem(4)} />
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
          {[
            ["Total", "420"],
            ["Decorrido", "236"],
            ["Restante", "184"],
          ].map(([rotulo, valor], i) => (
            <div key={rotulo} className="nm-peca rounded-xl bg-nm-subtle px-3 py-2" style={ordem(6 + i)}>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-nm-muted">{rotulo}</dt>
              <dd className="mt-0.5 font-semibold tabular-nums">{valor} dias</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="nm-peca mt-3 text-[11px] leading-relaxed text-nm-muted" style={ordem(10)}>
        Estimativa calculada com dados do DataJud e processos já encerrados.
      </p>
    </Janela>
  );
}

/** Assistente de jurimetria: saudação e exemplos reproduzem o texto do sistema. */
export function TelaAssistente() {
  return (
    <Janela titulo="Jurimetria · Assistente">
      <div className="nm-peca max-w-[92%] rounded-2xl rounded-bl-md border border-nm-line px-3.5 py-3 text-[12px] leading-relaxed" style={ordem(1)}>
        <p>Olá! Sou o assistente de jurimetria da Nomos. Posso ajudar de duas formas:</p>
        <p className="mt-2">
          <span className="font-semibold">Previsão de um processo</span> — envie o número CNJ e o tribunal.
        </p>
        <p className="mt-1">
          <span className="font-semibold">Tempo médio</span> — pergunte estatísticas da base local de processos já finalizados.
        </p>
      </div>
      <div
        className="nm-peca ml-auto mt-3 w-fit max-w-full rounded-2xl rounded-br-md bg-nm-subtle px-3.5 py-2.5 text-[12px] sm:text-[13px]"
        style={ordem(4)}
      >
        Qual o tempo médio no Cível do TJSP?
      </div>
      <div className="nm-peca mt-3 flex items-center gap-1.5 px-1 text-nm-muted" style={ordem(6)} aria-hidden="true">
        <span className="size-1.5 rounded-full bg-nm-muted/60" />
        <span className="size-1.5 rounded-full bg-nm-muted/40" />
        <span className="size-1.5 rounded-full bg-nm-muted/25" />
      </div>
    </Janela>
  );
}

function CartaoAtividade({ titulo, prioridade, extra = true }: { titulo: string; prioridade: string; extra?: boolean }) {
  return (
    <div className="rounded-xl border border-nm-line bg-nm-card p-2.5 shadow-[0_6px_16px_-12px_rgb(0_0_0/0.35)]">
      <p className="text-[12px] font-medium leading-snug">{titulo}</p>
      <div className="mt-2 flex items-center justify-between gap-1 text-nm-muted">
        <span className="text-[10px]">{prioridade}</span>
        {extra && (
          <span className="flex items-center gap-1.5 text-[10px]">
            <span className="inline-flex items-center gap-0.5">
              <MessageSquare className="size-3" />2
            </span>
            <span className="inline-flex items-center gap-0.5">
              <Paperclip className="size-3" />1
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

export function TelaAtividades() {
  return (
    <Janela titulo="Atividades">
      <div className="grid grid-cols-3 gap-2">
        <div className="space-y-2 rounded-xl bg-nm-subtle p-1.5 sm:p-2">
          <p className="px-1 text-[11px] font-semibold">A Fazer</p>
          <CartaoAtividade titulo="Reunião com o cliente" prioridade="Média" extra={false} />
          <div className="rounded-xl border border-dashed border-nm-line">
            <div className="nm-sai" style={ordem(3)}>
              <CartaoAtividade titulo="Réplica à contestação" prioridade="Alta" />
            </div>
          </div>
        </div>
        <div className="space-y-2 rounded-xl bg-nm-subtle p-1.5 sm:p-2">
          <p className="px-1 text-[11px] font-semibold">Em Andamento</p>
          <div className="nm-peca" style={ordem(6)}>
            <CartaoAtividade titulo="Réplica à contestação" prioridade="Alta" />
          </div>
          <CartaoAtividade titulo="Cálculo de liquidação" prioridade="Baixa" extra={false} />
        </div>
        <div className="space-y-2 rounded-xl bg-nm-subtle p-1.5 sm:p-2">
          <p className="px-1 text-[11px] font-semibold">Concluído</p>
          <CartaoAtividade titulo="Protocolo da inicial" prioridade="Alta" extra={false} />
        </div>
      </div>
      <div className="nm-peca mt-3 flex items-center gap-2 text-[11px] text-nm-muted" style={ordem(9)}>
        <span className="flex shrink-0 -space-x-1.5">
          {["MS", "RC", "AL"].map((ini) => (
            <span
              key={ini}
              className="inline-flex size-6 items-center justify-center rounded-full border-2 border-nm-card bg-nm-ink text-[9px] font-semibold text-nm-on-accent"
            >
              {ini}
            </span>
          ))}
        </span>
        Participantes, comentários e anexos em cada atividade.
      </div>
    </Janela>
  );
}

const STATUS = [
  { nome: "Ajuizamento", valor: 38 },
  { nome: "Contencioso", valor: 88 },
  { nome: "Recurso", valor: 46 },
  { nome: "Execução", valor: 28 },
  { nome: "Finalizado", valor: 18 },
];

export function TelaDashboard() {
  return (
    <Janela titulo="Dashboard">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px] font-semibold">Visão geral</p>
        <span
          className="nm-peca inline-flex items-center gap-1.5 rounded-lg border border-nm-line px-2.5 py-1.5 text-[11px] font-medium"
          style={ordem(8)}
        >
          <FileSpreadsheet className="size-3.5" /> Exportar para Excel
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["Processos ativos", "210"],
          ["Total de clientes", "164"],
          ["Ações novas", "12"],
        ].map(([rotulo, valor], i) => (
          <div key={rotulo} className="nm-peca rounded-xl border border-nm-line p-3" style={ordem(i)}>
            <p className="text-[10px] leading-tight text-nm-muted">{rotulo}</p>
            <p className="mt-1 font-display text-xl font-semibold tabular-nums">{valor}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-nm-line p-3">
        <p className="text-[11px] font-semibold">Processos por status</p>
        <div className="mt-3 flex h-28 items-end gap-2 sm:gap-3">
          {STATUS.map((s, i) => (
            <div key={s.nome} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1.5">
              <div className="nm-coluna mx-auto w-3/5 rounded-md bg-nm-ink" style={{ ...ordem(3 + i), height: `${s.valor}%` }} />
              <span className="truncate text-center text-[9px] text-nm-muted">{s.nome}</span>
            </div>
          ))}
        </div>
      </div>
    </Janela>
  );
}

const PERFIS = ["Administrador", "Gestor", "Membro", "Visualizador", "Assistente"];
const MODULOS_PERFIL = ["Processos", "Clientes", "Atividades", "Jurimetria"];
const ACOES = ["Visualizar", "Criar", "Editar", "Excluir"];

export function TelaPerfis() {
  // Perfil padrão "Assistente" (nomos-api/app/core/perfis.py): clientes e
  // atividades sem excluir; sem processos nem jurimetria.
  const permitido = (m: number, a: number) => (m === 1 || m === 2) && a < 3;
  let n = 0;
  return (
    <Janela titulo="Configurações · Perfis de acesso">
      <div className="flex flex-wrap gap-1.5">
        {PERFIS.map((p) => (
          <Selo key={p} forte={p === "Assistente"}>
            {p}
          </Selo>
        ))}
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-nm-muted">
        Apoio operacional, sem processos nem jurimetria. Vê apenas os próprios clientes.
      </p>
      <table className="mt-3 w-full text-left text-[12px]">
        <thead>
          <tr className="text-nm-muted">
            <th className="pb-2 font-medium">Módulo</th>
            {ACOES.map((a) => (
              <th key={a} className="pb-2 text-center text-[10px] font-medium">
                {a}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MODULOS_PERFIL.map((m, mi) => (
            <tr key={m} className="border-t border-nm-line">
              <td className="py-2.5 font-medium">{m}</td>
              {ACOES.map((a, ai) => (
                <td key={a} className="py-2.5 text-center">
                  {permitido(mi, ai) ? (
                    <span
                      className="nm-peca inline-flex size-5 items-center justify-center rounded-md bg-nm-ink text-nm-on-accent"
                      style={ordem(n++)}
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                  ) : (
                    <span className="inline-block size-5 rounded-md border border-nm-line" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Janela>
  );
}
