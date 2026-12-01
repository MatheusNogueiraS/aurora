import { PencilIcon, ShoppingCartIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { brl, parcela, semItem, useAtendimento } from "../estado"
import { FinalizarAtendimento } from "./identificacao"

export function Resumo() {
  const { a, set, ir, produtos } = useAtendimento()
  const itens = produtos.filter((p) => a.carrinho[p.id])
  const remover = (id: string, nome: string) => {
    set((s) => ({ ...s, carrinho: semItem(s.carrinho, id) }))
    toast.add({ title: "Produto removido da proposta", description: nome })
  }

  if (!itens.length)
    return (
      <Card>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon"><ShoppingCartIcon /></EmptyMedia>
            <EmptyTitle>Nenhum produto na proposta</EmptyTitle>
            <EmptyDescription>Volte à simulação para escolher o que entra na proposta.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button onClick={() => ir("simulacao")}>Voltar à simulação</Button></EmptyContent>
        </Empty>
      </Card>
    )

  return (
    <div className="flex flex-col gap-(--gap-2xl)">
      {a.matriculas.map((m) => {
        const daMatricula = itens.filter((p) => p.matricula === m)
        if (!daMatricula.length) return null
        // Na conferência final os valores ficam à vista, numa tabela com os números alinhados (H5, H6).
        return (
          <Card key={m}>
            <CardHeader><CardTitle>INSS · Matrícula {m}</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produto</TableHead>
                    <TableHead className="text-right">Valor liberado</TableHead>
                    <TableHead className="text-right">Prazo</TableHead>
                    <TableHead>Seguro</TableHead>
                    <TableHead><span className="sr-only">Ações</span></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {daMatricula.map((p) => {
                    const { valor, prazo } = a.carrinho[p.id]
                    return (
                      <TableRow key={p.id}>
                        <TableCell className="whitespace-normal"><span className="text-label-sm">{p.nome}</span><br /><span className="text-muted">{p.detalhe}</span></TableCell>
                        <TableCell className="text-right tabular-nums">{brl(valor)}</TableCell>
                        <TableCell className="text-right tabular-nums">{prazo ? `${prazo}x de ${brl(parcela(valor, prazo))}` : "—"}</TableCell>
                        <TableCell>{p.seguro ? "Incluído" : "—"}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" aria-label={`Editar ${p.nome}`} onClick={() => ir("simulacao")}><PencilIcon /></Button>
                          <Button variant="ghost" size="icon" aria-label={`Remover ${p.nome}`} onClick={() => remover(p.id, p.nome)}><Trash2Icon /></Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )
      })}
      <FinalizarAtendimento />
    </div>
  )
}
