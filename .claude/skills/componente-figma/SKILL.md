---
name: componente-figma
description: Leva ao Figma um componente do Aurora ajustado ou desenhado no código, ou revisa um que já está lá, pelo padrão de construção do MUI for Figma (variantes só para o visual, boolean + troca de ícone, texto como propriedade, slot para região livre, dependências expostas), com nomes em inglês e fiel ao Storybook. Use quando um componente mudar no código e precisar chegar ao Figma, ou quando o usuário pedir para revisar, limpar, padronizar ou refazer um componente no Figma, ou para seguir "componente a componente".
---

# Componente no Figma, padrão Aurora

Um componente do Figma é bom quando quem desenha monta uma tela só pelo painel: liga partes por boolean, escolhe o ícone logo abaixo, digita o texto, solta conteúdo no slot. A referência de **estrutura** é o MUI for Figma (arquivo `Zf4q7r2IJQMGonraa5Nhw7`; `<Select>` na página `6026:46349`, `<TextField>` no nó `8612:6136`). A referência de **conteúdo** é o Storybook: o Figma mostra o que o código faz, nem mais, nem diferente. Por isso a ordem é sempre código e Storybook primeiro, Figma depois: quando um componente muda no código, esta skill leva a mudança ao Figma; quando nasce no código, ela cria a página dele. Pilotos prontos: **Select**, **InputGroup**, **Calendar**, **Field** e **Card**.

Um componente por vez. Cada um passa pelos passos abaixo.

## 1. Ler a fonte

- `stories/componentes/<Nome>.stories.tsx`: controles, opções e exemplos. É a lista do que precisa existir.
- `src/components/ui/<nome>.tsx`: medidas, o que muda com cada prop e **que outros componentes do DS ele usa por dentro**.
- No Figma (`X4B5OL1ztFND8H58JIWkxR`): os sets da página `↳ <Nome>`, as propriedades, a árvore e **as instâncias em todas as páginas**, contando as que estão dentro de slots e de instâncias ocultas (percorra `children` à mão; `findAll` não entra em tudo).

## 2. Conferir o padrão

| Regra | Como fica |
|---|---|
| **Inglês** | Componente, propriedades, valores de variante e nomes de camada em inglês: `Icon left` / `↳ Icon left`, `Text`, `Value`, `Placeholder`, `Filled`, `Open`, `Label`, `Prefix`, `Suffix`, `Top row`. Camadas: `Background`, `Border`, `Ring`, `Icon`. Os textos da documentação e os conteúdos de exemplo seguem em português. |
| **Variante só para visual** | Size, State, Type, Filled. Nada de variante para "onde fica a peça" ou "se a peça aparece". |
| **Parte opcional** | Boolean com o nome da parte (`Icon left`, `Prefix`, `Button`). |
| **Ícone** | Boolean + `INSTANCE_SWAP` logo abaixo (`↳ Icon left`), com `preferredValues` nos ícones da página `↳ Ícones` e, quando o código aceita, Spinner e Kbd. A instância do ícone fica exposta. |
| **Texto** | Propriedade `TEXT` ligada à camada. Todo texto que pode faltar (título, descrição, rótulo) é opcional: boolean + `↳ <Nome>` de texto logo abaixo. Só o texto que é a própria peça (o nome do botão ou do item, Placeholder, Value) fica sem boolean. |
| **Ordem do painel** | As propriedades seguem a montagem do componente, de cima para baixo (no Dialog: Title, Description, conteúdo, rodapé), e cada `↳` fica logo abaixo do seu boolean. |
| **Rótulo** | Peça que nomeia ou indica algo (como o ButtonGroupText) se chama **Label** (boolean `Label` + texto `↳ Label`) e traz "Label" como texto padrão. |
| **Região livre** | `SLOT` (com boolean quando é opcional). |
| **Dependência** | Peças que existem no DS (Button, Separator, ícones, SelectItem…) entram como **instância exposta** do componente original. Nunca redesenhar. |
| **State único** | Como no Button: um só `State`, com todos os estados que o componente tem. Nunca Invalid ou Disabled como eixo ou boolean separado. |
| **Ordem do State** | Sempre começa em `Default` e termina em `Disabled`: Default, Hover, Focus, Pressed, os estados próprios do componente (Expanded, Active, Selected, Today…), Filled, Invalid, Disabled. Quem não tem um deles só pula. Fora da regra, o State que é uma sequência de etapas (Attachment: idle → success) segue a ordem das etapas. |
| **Estado aberto** | Aberto e fechado é a variante `Open` (false/true), separada do `State`. Nada de "Open" como valor de State. Todo componente que abre algo tem `Open`, mostrando a partir dele mesmo o que abre, na posição do código (o NavigationMenuTrigger abre o NavigationMenuContent com os NavigationMenuLink). |
| **Protótipo** | O que abre e fecha no código também abre e fecha no Figma: interação "On click → Change to" entre `Open=false` e `Open=true` de cada State que aceita clique (não no Disabled), com Smart animate. Use `setReactionsAsync`. |
| **Famílias de menu e lista** | DropdownMenu, ContextMenu, Menubar, Select, Combobox e Command têm cada um as próprias peças e o próprio Group, com os nomes do código (`ContextMenuItem`, `CommandGroup`), mesmo quando o visual é igual: quem lê o nome usa a peça certa. O slot de cada família aceita só as peças dela. |
| **Separador** | Divisória é sempre o Separator do Aurora. Nada de separador próprio (SelectSeparator, FieldSeparator); com texto no meio, é composição: Separator, texto e Separator. |
| **Menos subcomponentes** | Texto estilizado (rótulo, prefixo, contador) é camada de texto com estilo e propriedade, não componente. Subcomponente só quando se repete dentro de slot com estados próprios (ex.: SelectItem). Na dúvida, avaliar com o usuário. |
| **Sem sobrescrita** | A instância do DS fica como é. Se o código dá medidas próprias a uma peça do DS, é o caso abaixo. |

## 3. Alertar antes de mudar

Pare e explique ao usuário, com o efeito concreto, quando houver:

- **Peça derivada:** o componente tem uma versão própria de outro do DS (como o antigo InputGroupButton). Diga o que difere, onde aparece e o que muda ao trocar. Para decidir, monte uma tela A/B/C temporária na sandbox (`sandbox/views/`, registrada em `sandbox/page.tsx`) e apague depois.
- **Instâncias que quebram:** mudar eixos de variante quebra instâncias. Diga quantas e em que páginas.
- **Código diferente do desenho:** se o certo exige mudar o código (como o alinhamento no Textarea), o código muda primeiro, numa branch, e só depois o Figma.

Sem nada disso, siga direto.

## 4. Executar

- Renomear: `editComponentProperty(nome, { name })` mantém as escolhas das instâncias. Prefira editar o set no lugar.
- Trocar eixos de variante: monte o set novo ao lado, migre cada instância (todas as páginas, slots, ocultas), apague o antigo e atualize o registro `figma.root.getSharedPluginData('aurora','sets')`.
- Peça do DS dentro do componente: `createInstance()` do original, `isExposedInstance = true`.
- Remover subcomponente: troque as instâncias por camadas ou pelo componente certo antes de apagar.
- Componente novo, sem página: crie `    ↳ <Nome>` embaixo da página-título do grupo dele (Ações, Formulários, Navegação, Menus e sobreposições, Feedback, Exibição de dados ou Layout), em ordem alfabética, com o cabeçalho `<Grupo>  ›  <Nome>`; no Storybook, o título é `Componentes/<Grupo>/<Nome>`. Documentação à esquerda e o set à direita, como as outras páginas. A biblioteca de funções do arquivo monta cards e grades: `const L = await new Function('return ' + figma.root.getSharedPluginData('aurora', 'lib'))()(figma);`. Registre o set em `getSharedPluginData('aurora','sets')`.

## 5. Documentar e verificar

- Página `↳ <Nome>`: cards com instâncias reais do set, títulos e textos em português, descrição do componente com o que cada propriedade é no código.
- **Etiquetas por fora do set, sempre**, com a barra roxa, como no Card. Regras:
  - **Cada coluna significa uma coisa só, igual para todas as linhas**; o mesmo vale para as linhas. Organize a grade antes: em geral, State nas colunas e o resto nas linhas. Se uma parte das linhas tem outros eixos (no Field, os campos de texto têm Orientation e Checkbox, Radio e Switch têm Control position), separe em **blocos**, um embaixo do outro, cada um com o seu cabeçalho.
  - **A etiqueta mostra só o valor** (`Default`, `Invalid`, `Input`, `vertical`), nunca `Propriedade=valor`. Booleano vira o nome (`Filled`) ou o nome com "off" (`Filled off`).
  - **Uma propriedade por etiqueta.** Dois eixos na mesma direção viram dois níveis: o de fora agrupa (`vertical` sobre Default, Invalid, Disabled; `default` ao lado de Filled e Filled off).
  - Depois rode a função guardada no arquivo, que lê a grade, acha os blocos e os níveis e abre espaço na seção: `await (new Function('return ' + figma.root.getSharedPluginData('aurora', 'etiquetas'))())(figma, set)`. Rode de novo sempre que a grade mudar; ela apaga as etiquetas antigas do set.
- Os componentes de apoio da página (como SelectItem, CalendarDay, FieldSet) também ganham etiquetas quando são sets.
- Capture a página e as páginas que usam o componente. Teste numa instância: ligar cada boolean, trocar o ícone, soltar algo no slot, trocar Size de uma peça exposta.
- Storybook: o `name` de cada controle repete o nome da propriedade do Figma. Ajuste num PR pequeno.
- Registre o andamento na memória do projeto.

## Armadilhas da API do Figma

- Instância oculta não carrega os filhos: mostre (`visible = true`), aplique e esconda de novo. A ligação com o boolean continua.
- `resize()` desliga o Hug: depois dele, volte `primaryAxisSizingMode = 'AUTO'`.
- Instância aninhada não muda de tamanho: trocar o Size de um Button exposto só acompanha a altura quando ela vem de variável (`xs` ↔ `icon-sm` funciona; `xs` → `sm` fica com 24 px).
- Os nomes das páginas começam com espaços (`    ↳ Nome`): procure por regex.
- Valor de variável semântica é um alias: leia a medida do nó, não `valuesByMode`.
- A ordem das propriedades no painel é a ordem de criação, e não há API para reordenar. A função `ordenar` guardada no arquivo recria as propriedades na ordem pedida, guardando e devolvendo o que cada instância usa: `await (new Function('return ' + figma.root.getSharedPluginData('aurora', 'ordenar'))())(figma, set, ['Title', '↳ Title', 'Items'])`. Ela também renomeia (`{de, para}`) e cria booleans (`{novo, tipo, padrao, liga, campo}`). Recriar um slot apaga o conteúdo de **todas** as instâncias: devolva sempre o conteúdo de todos os slots, não só o que parece diferente, e confira por captura as páginas que usam o componente.
- A ordem dos valores de uma variante também não tem API. Com várias variantes por valor, renomeie o valor para um nome temporário e de volta: ele vai para o fim da lista. Com uma variante por valor, renomear não move nada. Nesse caso, dê à variante vizinha (W) o nome da que vai mudar de lugar (V), renomeie V para um nome temporário, devolva o nome de W e depois o de V. Assim V vai para o fim. Leia `componentPropertyDefinitions` depois de cada renomeação: sem a leitura, o Figma junta os passos e a ordem não muda.
- `componentPropertyReferences` só funciona em camada que já está dentro do componente: coloque a camada primeiro, ligue depois.
- Slot: `createSlot()` numa variante cria uma propriedade nova a cada chamada. Nas outras variantes, ligue o slot à propriedade que já existe (`componentPropertyReferences = { slotContentId }`) e apague a que sobrou. O nome da camada do slot é o nome da propriedade: renomear um renomeia o outro. O slot nasce com `clipsContent = true`; desligue. Pode ficar dentro de uma moldura interna.
- Clonar um nó com slot gera FRAME, e clonar uma variante perde as `componentPropertyReferences` (o set inteiro clonado mantém). Para refazer um componente com slot: `createComponentFromNode` e `createSlot`.
- Numa instância dentro do slot de outra instância, mova o conteúdo antes do `setProperties`; na ordem inversa, o slot fica vazio.
- O Figma recusa ciclo entre sets (Content → SubTrigger → Content): por isso os submenus usam `*SubContent` próprios.
- A largura de uma camada dentro de uma instância não muda pela API: o tamanho vem do conteúdo (ex.: o painel do Resizable faz Hug com largura mínima).
- Outras funções guardadas no arquivo (`getSharedPluginData('aurora', nome)`): `padrao` (renomeia propriedades, eixos e camadas e funde variantes), `grade` (organiza a grade do set), `abrir` (gatilho + `Open`) e `organizar` (ordem da seção, etiquetas e cabeçalho, com `{ ordem, cabecalho }`).
