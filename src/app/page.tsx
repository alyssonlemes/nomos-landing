import { Revelar } from "@/components/motion/Revelar";
import {
  TelaAssistente,
  TelaAtividades,
  TelaCadastro,
  TelaDashboard,
  TelaJurimetria,
  TelaPerfis,
  TelaPrazos,
} from "@/components/mockups/Telas";
import { Experiencia3D } from "@/components/experiencia/Experiencia3D";
import { IndiceLateral } from "@/components/navegacao/IndiceLateral";
import { Capitulo } from "@/components/sections/Capitulo";
import { CtaSection } from "@/components/sections/CtaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { RECURSOS } from "@/lib/conteudo";

const TELAS = {
  cadastro: <TelaCadastro />,
  prazos: <TelaPrazos />,
  atividades: <TelaAtividades />,
  jurimetria: <TelaJurimetria />,
  inteligencia: <TelaAssistente />,
  dashboard: <TelaDashboard />,
} as const;

const EQUIPE = [
  {
    titulo: "Perfis de acesso",
    texto: "Administrador, Gestor, Membro, Visualizador e Assistente, com permissão de visualizar, criar, editar e excluir por módulo.",
  },
  { titulo: "Convites", texto: "A equipe entra por convite, já com o perfil definido por quem administra o escritório." },
  { titulo: "Escritório isolado", texto: "Clientes, processos, atividades e usuários ficam restritos ao próprio escritório." },
];

export default function HomePage() {
  return (
    <>
      <Experiencia3D />
      <IndiceLateral />
      <main className="relative z-10">
        <HeroSection />

        {RECURSOS.map((recurso, i) => (
          <Capitulo
            key={recurso.id}
            id={recurso.id}
            numero={String(i + 1).padStart(2, "0")}
            rotulo={recurso.nome}
            titulo={recurso.titulo}
            texto={recurso.texto}
            tela={TELAS[recurso.id]}
            duracao={recurso.id === "inteligencia" || recurso.id === "cadastro" ? "240vh" : "200vh"}
          />
        ))}

        <Capitulo
          id="equipe"
          rotulo="Equipe"
          titulo="Cada pessoa vê o que lhe cabe."
          texto="O escritório define quem faz o quê. Cada perfil enxerga só os módulos e as ações que lhe foram liberados."
          tela={<TelaPerfis />}
          duracao="170vh"
          extra={
            <dl className="mt-8 space-y-5">
              {EQUIPE.map((item, i) => (
                <Revelar key={item.titulo} ordem={3 + i} className="border-l border-nm-line pl-5">
                  <dt className="text-[15px] font-semibold">{item.titulo}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-nm-muted">{item.texto}</dd>
                </Revelar>
              ))}
            </dl>
          }
        />

        <FaqSection />
        <CtaSection />
      </main>
    </>
  );
}
