import type { Meta, StoryObj } from "@storybook/react-vite"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Opcao, Opcoes, Simula, pagina, vitrine, type Interacao } from "./Opcoes"

const orientacoes = ["horizontal", "vertical"] as const
type Orientacao = (typeof orientacoes)[number]
const quantidades = ["2", "3"] as const
const interacoes: Interacao[] = ["Default", "Focus"]

type Controles = { orientacao: Orientacao; paineis: (typeof quantidades)[number]; alca: boolean; estado: Interacao }

const painel = (nome: string) => <div className="flex h-full items-center justify-center p-(--padding-2xl) text-label-sm">{nome}</div>

// Com 3, o segundo painel recebe um grupo na outra direção, como no exemplo do shadcn.
const grupo = ({ orientacao, paineis = "2", alca }: Omit<Controles, "estado" | "paineis"> & { paineis?: Controles["paineis"] }) => {
  const vertical = orientacao === "vertical"
  if (paineis === "2")
    return (
      <ResizablePanelGroup key={orientacao} orientation={vertical ? orientacao : undefined} className="min-h-48 rounded-3xl border-sm">
        <ResizablePanel defaultSize="50">{painel("Um")}</ResizablePanel>
        <ResizableHandle withHandle={alca || undefined} />
        <ResizablePanel defaultSize="50">{painel("Dois")}</ResizablePanel>
      </ResizablePanelGroup>
    )
  return (
    <ResizablePanelGroup key={orientacao} orientation={vertical ? orientacao : undefined} className="min-h-56 rounded-3xl border-sm">
      <ResizablePanel defaultSize="40">{painel(vertical ? "Topo" : "Barra lateral")}</ResizablePanel>
      <ResizableHandle withHandle={alca || undefined} />
      <ResizablePanel defaultSize="60">
        <ResizablePanelGroup orientation={vertical ? undefined : "vertical"}>
          <ResizablePanel defaultSize="40">{painel(vertical ? "Barra lateral" : "Topo")}</ResizablePanel>
          <ResizableHandle withHandle={alca || undefined} />
          <ResizablePanel defaultSize="60">{painel("Conteúdo")}</ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

const meta = {
  title: "Componentes/Layout/Resizable",
  render: (args) => grupo(args),
  parameters: pagina("Painéis lado a lado com uma divisória que se arrasta para mudar o tamanho de cada um. Pelo teclado, a divisória focada anda com as setas. O tamanho inicial de cada painel é `defaultSize`, em porcentagem quando é um texto sem unidade."),
  argTypes: {
    orientacao: { name: "Orientation", control: "inline-radio", options: orientacoes, description: "No código, `orientation` no `ResizablePanelGroup`. `vertical` empilha os painéis.", table: { category: "Aparência" } },
    paineis: { name: "Panels", control: "inline-radio", options: quantidades, description: "No código, 3 painéis são um `ResizablePanelGroup` dentro do segundo `ResizablePanel`, na outra direção: barra lateral, topo e conteúdo.", table: { category: "Aparência" } },
    alca: { name: "Handle", control: "boolean", description: "`withHandle` no `ResizableHandle`: um traço no meio da divisória, para mostrar que ela se arrasta.", table: { category: "Conteúdo" } },
    estado: { name: "State", control: "inline-radio", options: interacoes, description: "Simulado. Focada, a divisória ganha a linha de foco.", table: { category: "Estado" } },
  },
  args: { orientacao: "horizontal", paineis: "2", alca: true, estado: "Default" },
} satisfies Meta<Controles>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {
  name: "Padrão",
  decorators: [(Historia, { args }) => <div className="w-80"><Simula estado={args.estado} so="[data-slot=resizable-handle]"><Historia /></Simula></div>],
}

export const Orientacoes: Story = {
  name: "Orientation",
  parameters: vitrine("No código, `orientation`. Sem a propriedade, os painéis ficam lado a lado (`horizontal`)."),
  render: () => <Opcoes larga>{orientacoes.map((o) => <Opcao key={o} nome={o}><div className="w-full">{grupo({ orientacao: o, alca: true })}</div></Opcao>)}</Opcoes>,
}

export const Paineis: Story = {
  name: "Panels",
  parameters: vitrine("Até três painéis: um grupo dentro do outro, na outra direção. Com `horizontal`, barra lateral, topo e conteúdo; com `vertical`, topo, barra lateral e conteúdo."),
  render: () => <Opcoes larga>{orientacoes.map((o) => <Opcao key={o} nome={`3 · ${o}`}><div className="w-full">{grupo({ orientacao: o, paineis: "3", alca: true })}</div></Opcao>)}</Opcoes>,
}

export const Estados: Story = {
  name: "State",
  parameters: vitrine("Com e sem alça, e o Focus simulado."),
  render: () => (
    <Opcoes larga>
      <Opcao nome="Sem alça"><div className="w-full">{grupo({ orientacao: "horizontal", alca: false })}</div></Opcao>
      <Opcao nome="Com alça"><div className="w-full">{grupo({ orientacao: "horizontal", alca: true })}</div></Opcao>
      <Opcao nome="Focus"><div className="w-full"><Simula estado="Focus" so="[data-slot=resizable-handle]">{grupo({ orientacao: "horizontal", alca: true })}</Simula></div></Opcao>
    </Opcoes>
  ),
}
