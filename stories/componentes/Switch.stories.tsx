import type { Meta, StoryObj } from "@storybook/react-vite"
import { useArgs } from "storybook/preview-api"

import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { Opcao, Opcoes, Simula, pagina, simulaEstado, vitrine } from "./Opcoes"

const tamanhos = ["sm", "default"] as const
// Altura de cada tamanho em switch.tsx (h-4 e h-5).
const alturas = { sm: 16, default: 20 } as const
// Um State só, como no Figma: Disabled e Invalid são estados, não controles à parte.
const estados = ["Default", "Focus", "Disabled", "Invalid"] as const

type Controles = { size: (typeof tamanhos)[number]; checked: boolean; estado: (typeof estados)[number] }

const meta = {
  title: "Componentes/Formulários/Switch",
  // O clique na amostra atualiza o controle Checked, e o controle atualiza a amostra.
  render: function Amostra({ size, checked, estado }) {
    const [, atualizar] = useArgs<Controles>()
    return (
      <Switch size={size === "default" ? undefined : size} checked={checked} onCheckedChange={(ligado) => atualizar({ checked: ligado })} disabled={estado === "Disabled" || undefined} aria-invalid={estado === "Invalid" || undefined} aria-label="Notificações" />
    )
  },
  parameters: pagina("Liga ou desliga algo na hora, como uma preferência."),
  argTypes: {
    size: { name: "Size", control: "inline-radio", options: tamanhos, description: "No código, a propriedade `size`.", table: { category: "Aparência" } },
    checked: { name: "Checked", control: "boolean", description: "No código, `checked` (ou `defaultChecked`, quando o próprio Switch guarda o valor).", table: { category: "Estado" } },
    estado: { name: "State", control: "inline-radio", options: estados, description: "Focus é simulado (o Switch não tem hover no código). Disabled é `disabled`: impede a mudança e esmaece. Invalid é `aria-invalid`: borda de erro.", table: { category: "Estado" } },
  },
  args: { size: "default", checked: true, estado: "Default" },
} satisfies Meta<Controles>

export default meta
type Story = StoryObj<typeof meta>

export const Padrao: Story = {
  name: "Padrão",
  decorators: [simulaEstado],
}

export const Tamanhos: Story = {
  name: "Size",
  parameters: vitrine("No código, `size`. A etiqueta traz a altura."),
  render: () => <Opcoes>{tamanhos.map((s) => <Opcao key={s} nome={`${s} · ${alturas[s]} px`}><Switch size={s} defaultChecked aria-label="Opção" /></Opcao>)}</Opcoes>,
}

export const Estados: Story = {
  name: "State",
  parameters: vitrine("Focus simulado."),
  render: () => (
    <Opcoes>
      <Opcao nome="Unchecked"><Switch aria-label="Opção" /></Opcao>
      <Opcao nome="Checked"><Switch defaultChecked aria-label="Opção" /></Opcao>
      <Opcao nome="Focus"><Simula estado="Focus"><Switch aria-label="Opção" /></Simula></Opcao>
      <Opcao nome="Disabled"><Switch disabled aria-label="Opção" /></Opcao>
      <Opcao nome="Invalid"><Switch aria-invalid aria-label="Opção" /></Opcao>
    </Opcoes>
  ),
}

export const Composicoes: Story = {
  name: "Composições",
  parameters: vitrine("Os exemplos do shadcn com o `Field`: nome, descrição e cartão de escolha. Com `data-disabled` ou `data-invalid` no Field, o nome acompanha o Switch."),
  render: () => (
    <Opcoes>
      <Opcao nome="Com nome"><Field orientation="horizontal" className="w-fit"><Switch id="sw-nome" /><FieldLabel htmlFor="sw-nome">Modo avião</FieldLabel></Field></Opcao>
      <Opcao nome="Com descrição">
        <Field orientation="horizontal">
          <FieldContent><FieldLabel htmlFor="sw-descricao">Usar em todos os aparelhos</FieldLabel><FieldDescription>A preferência vale onde você entrar.</FieldDescription></FieldContent>
          <Switch id="sw-descricao" />
        </Field>
      </Opcao>
      <Opcao nome="Disabled no Field"><Field orientation="horizontal" data-disabled className="w-fit"><Switch id="sw-desabilitado" disabled /><FieldLabel htmlFor="sw-desabilitado">Modo avião</FieldLabel></Field></Opcao>
      <Opcao nome="Invalid no Field">
        <Field orientation="horizontal" data-invalid>
          <FieldContent><FieldLabel htmlFor="sw-invalido">Aceito os termos</FieldLabel><FieldDescription>É preciso aceitar para continuar.</FieldDescription></FieldContent>
          <Switch id="sw-invalido" aria-invalid />
        </Field>
      </Opcao>
      <Opcao nome="Cartão de escolha">
        <FieldLabel htmlFor="sw-cartao">
          <Field orientation="horizontal">
            <FieldContent><FieldTitle>Usar em todos os aparelhos</FieldTitle><FieldDescription>Desliga quando você sai do app.</FieldDescription></FieldContent>
            <Switch id="sw-cartao" />
          </Field>
        </FieldLabel>
      </Opcao>
    </Opcoes>
  ),
}
