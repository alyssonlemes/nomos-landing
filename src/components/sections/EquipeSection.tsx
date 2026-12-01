import { TelaPerfis } from "@/components/mockups/Telas";
import { Cena } from "@/components/motion/Cena";
import { Revelar } from "@/components/motion/Revelar";

const ITENS = [
  {
    titulo: "Perfis de acesso",
    texto: "Administrador, Gestor, Membro, Visualizador e Assistente, com permissão de visualizar, criar, editar e excluir por módulo.",
  },
  {
    titulo: "Convites",
    texto: "A equipe entra por convite, já com o perfil definido por quem administra o escritório.",
  },
  {
    titulo: "Escritório isolado",
    texto: "Clientes, processos, atividades e usuários ficam restritos ao próprio escritório.",
  },
];

export function EquipeSection() {
  return (
    <section id="equipe" className="scroll-mt-16 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl [&>*]:min-w-0 gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <Revelar className="order-2 lg:order-1">
          <Cena>
            <TelaPerfis />
          </Cena>
        </Revelar>
        <div className="order-1 lg:order-2">
          <Revelar>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-nm-muted">Equipe</p>
          </Revelar>
          <Revelar ordem={1}>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
              Cada pessoa vê o que lhe cabe.
            </h2>
          </Revelar>
          <dl className="mt-10 space-y-7">
            {ITENS.map((item, i) => (
              <Revelar key={item.titulo} ordem={2 + i} className="border-l border-nm-line pl-5">
                <dt className="text-[15px] font-semibold">{item.titulo}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-nm-muted">{item.texto}</dd>
              </Revelar>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
