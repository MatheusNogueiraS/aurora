import * as React from "react"
import { PlusIcon, Trash2Icon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { toast } from "@/components/ui/toast"
import { Anexo, Campo, Opcoes, reais, Secao, Secoes } from "./estado"

const necessidades = ["Médico/hospital", "Reforma da casa", "Quitar dívidas", "Viagem", "Educação", "Outra"]
const bancos = ["Banco do Brasil", "Bradesco", "Caixa", "Itaú", "Santander", "Bmg", "Outro"]

export function PainelCsc() {
  return (
    <Card size="sm" className="w-full shrink-0 xl:w-80">
      <CardContent>
        <Tabs defaultValue="csc">
          <TabsList variant="line" className="w-full">
            <TabsTrigger value="csc">CSC</TabsTrigger>
            <TabsTrigger value="argumento">Argumento</TabsTrigger>
            <TabsTrigger value="insight">Insight</TabsTrigger>
          </TabsList>
          <TabsContent value="csc" className="pt-(--padding-lg)"><Csc /></TabsContent>
          {/* O Figma não mostra o conteúdo destas abas: ficam como vazias até alguém desenhar. */}
          <TabsContent value="argumento"><SemConteudo /></TabsContent>
          <TabsContent value="insight"><SemConteudo /></TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function SemConteudo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Sem conteúdo ainda</EmptyTitle>
        <EmptyDescription>Esta aba não está desenhada no Figma de referência.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

function Csc() {
  const [renda, setRenda] = React.useState<"sim" | "nao">("sim")
  const camposRenda = (
    <>
      <Campo label="Atividade" defaultValue="Assistente no mercado" />
      <Campo label="Valor da renda" {...reais("2.123,00")} />
      <Field>
        <FieldLabel>Comprovante de renda</FieldLabel>
        <Anexo titulo="Adicionar comprovante" />
      </Field>
    </>
  )
  const historico = (
    <div className="flex items-center gap-(--gap-sm)">
      <ToggleGroup defaultValue={["atual"]} variant="outline" size="sm" aria-label="Qual CSC ver">
        <ToggleGroupItem value="atual">Atual</ToggleGroupItem>
        <ToggleGroupItem value="ultimo">Último</ToggleGroupItem>
      </ToggleGroup>
      <Button variant="ghost" size="sm" className="ml-auto" onClick={() => toast.add({ title: "Histórico de CSC", description: "A lista completa não faz parte desta POC." })}>Todos</Button>
    </div>
  )

  // Um grupo por assunto, montado como no exemplo Composições do Field (FieldSets com FieldSeparator).
  return (
    // 32 px entre a linha do histórico e as necessidades, para o topo não colar no conteúdo.
    <FieldGroup className="gap-(--gap-4xl)">
      {historico}
      <Secoes>
        <Necessidades rotulo="Necessidade imediata" atendida />
        <Necessidades rotulo="Necessidade futura" />
        <Secao titulo="Patrimônio e renda">
        <SimNao pergunta="Tem imóvel?" />
        <SimNao pergunta="Tem veículo?" />
        <SimNao pergunta="Tem plano de saúde?" />
        <SimNao pergunta="Tem investimentos?" />
        <SimNao pergunta="Tem renda adicional?" inicial={renda} aoMudar={setRenda} />
      </Secao>
      {/* Os dados da renda adicional formam um bloco próprio, separado do grupo das perguntas e sem título. */}
      {renda === "sim" && <FieldGroup>{camposRenda}</FieldGroup>}
      <Secao titulo="Outras informações">
        <Opcoes label="Banco principal do cliente" opcoes={bancos} defaultValue="Itaú" />
        <Field>
          <FieldLabel htmlFor="obs-gerais">Observações gerais</FieldLabel>
          <Textarea id="obs-gerais" placeholder="Algo importante sobre o cliente ou o atendimento" />
        </Field>
      </Secao>
      </Secoes>
    </FieldGroup>
  )
}

function Necessidades({ rotulo, atendida }: { rotulo: string; atendida?: boolean }) {
  const [ids, setIds] = React.useState([1])
  const base = React.useId()
  const remover = (id: number, i: number) => (
    <Button variant="ghost" size="icon-xs" aria-label={`Remover ${rotulo.toLowerCase()} ${i + 1}`} onClick={() => setIds(ids.filter((x) => x !== id))}><Trash2Icon /></Button>
  )
  const adicionar = (
    <Button variant="outline" className="w-full" onClick={() => setIds([...ids, Math.max(...ids) + 1])}>
      <PlusIcon /> Adicionar {rotulo.toLowerCase()}
    </Button>
  )
  // Cada necessidade é um bloco sem card e sem título: o nome do primeiro campo já diz o tipo da lista (imediata ou
  // futura). Com uma só, nada é numerado; com mais de uma, esse nome ganha um contador e a remoção, na mesma linha (Região comum).
  // Espaços: 16 entre campos e até o "Adicionar", que fica colado à lista, e 32 entre blocos (Proximidade).
  const varias = ids.length > 1
  return (
    <div className="flex flex-col gap-(--gap-2xl)">
      <div className="flex flex-col gap-(--gap-4xl)">
        {ids.map((id, i) => (
          <FieldGroup key={id}>
            <Field>
              <div className="flex items-center justify-between gap-(--gap-sm)">
                <FieldLabel htmlFor={`tipo-${base}-${id}`}>
                  {rotulo}
                  {varias && <Badge variant="outline">{i + 1}</Badge>}
                </FieldLabel>
                {varias && remover(id, i)}
              </div>
              <Select defaultValue={i === 0 ? "Médico/hospital" : undefined}>
                <SelectTrigger id={`tipo-${base}-${id}`} className="w-full"><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  <SelectGroup>{necessidades.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor={`obs-${base}-${id}`}>Observações</FieldLabel>
              <Textarea id={`obs-${base}-${id}`} placeholder="Descreva a necessidade e para quando ela é" defaultValue={i === 0 ? "Precisa pagar exames do oftalmo." : ""} />
            </Field>
            <Campo label="Valor" {...reais(i === 0 ? "200,00" : "")} />
            {atendida && <SimNao pergunta="Necessidade atendida?" inicial="sim" vertical />}
          </FieldGroup>
        ))}
      </div>
      {adicionar}
    </div>
  )
}

function SimNao({ pergunta, inicial = "nao", vertical, aoMudar }: { pergunta: string; inicial?: "sim" | "nao"; vertical?: boolean; aoMudar?: (v: "sim" | "nao") => void }) {
  const [valor, setValorInterno] = React.useState(inicial)
  const setValor = (v: "sim" | "nao") => {
    setValorInterno(v)
    aoMudar?.(v)
  }
  const id = React.useId()
  const opcoes = (
    <>
      <Field orientation="horizontal" className="w-auto">
        <RadioGroupItem value="sim" id={`${id}-sim`} />
        <FieldLabel htmlFor={`${id}-sim`}>Sim</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-auto">
        <RadioGroupItem value="nao" id={`${id}-nao`} />
        <FieldLabel htmlFor={`${id}-nao`}>Não</FieldLabel>
      </Field>
    </>
  )
  // Na vertical, a montagem documentada da story Radio: a pergunta como legenda e as opções embaixo.
  if (vertical)
    return (
      <FieldSet>
        <FieldLegend variant="label">{pergunta}</FieldLegend>
        <RadioGroup value={valor} onValueChange={(v) => setValor(v as "sim" | "nao")} className="flex gap-(--gap-2xl)">{opcoes}</RadioGroup>
      </FieldSet>
    )
  // Pergunta à esquerda e Sim/Não à direita, numa linha; o espaço entre as perguntas é o do FieldGroup.
  // Nota: esta linha é montada à mão. O DS não tem um jeito documentado de pôr um RadioGroup ao lado da pergunta
  // (a story Radio empilha a legenda e as opções, e o RadioGroup não tem orientação horizontal). Rever junto com a
  // documentação do FieldGroup e do FieldSet para o Figma, quando formos mexer no comportamento herdado do shadcn.
  return (
    <div className="flex items-center justify-between gap-(--gap-lg)">
      <span id={`${id}-pergunta`} className="text-label-sm">{pergunta}</span>
      <RadioGroup aria-labelledby={`${id}-pergunta`} value={valor} onValueChange={(v) => setValor(v as "sim" | "nao")} className="flex w-auto gap-(--gap-lg)">{opcoes}</RadioGroup>
    </div>
  )
}
