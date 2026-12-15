# Portfólio 2027

As três propostas partilham o Next.js, o React e os conteúdos do site atual. O texto do site continua em inglês. A página de comparação está em português.

Para voltar a abrir a prévia nesta worktree, com a porta 3277 livre, usa os comandos abaixo.

```sh
bun install --frozen-lockfile
bun run dev --hostname 127.0.0.1 --port 3277
```

[Comparar as versões](http://127.0.0.1:3277/2027) · [Belmonte](http://127.0.0.1:3277/2027/belmonte) · [Studio](http://127.0.0.1:3277/2027/studio) · [Journal](http://127.0.0.1:3277/2027/journal)

| Versão | O que experimentar | O que privilegia |
| --- | --- | --- |
| Belmonte | Pesquisa projetos pela tecnologia e filtra artigos e notas. Abre o Mira e segue para o artigo. | Identidade pessoal e acesso rápido ao conteúdo recente |
| Studio | Ativa a caneta ou o marcador e desenha no título. Experimenta desfazer, limpar e voltar ao cursor. | Uma amostra da interação do Mira e acesso direto ao código |
| Journal | Alterna entre notas e artigos, abre um texto e segue para a leitura seguinte. | Escrita técnica e consulta do arquivo |

## Belmonte

[Comparar as duas paisagens](http://127.0.0.1:3277/2027/paisagem) permite ver as capas em paralelo ou sobrepô-las e arrastar a divisória. Cada legenda abre a ilustração no tamanho original. O commit local `1666fec` guarda as três propostas iniciais completas.

A capa em uso é a primeira, com o rio e a bandeira vermelha. A imagem continua em [belmonte.webp](public/2027/belmonte.webp). A [alternativa](public/2027/belmonte-serra.webp) mantém a luz do entardecer e a escala do casario. As fotografias, o vídeo de drone e a [Melro](https://melro.io/#about) serviram de referência para os campos e a muralha de pedra sem bandeiras. A fachada branca voltada para a Covilhã fica fora do enquadramento. A vista é uma interpretação em pixel art.

[Projetos](http://127.0.0.1:3277/2027/belmonte/projects) e [textos](http://127.0.0.1:3277/2027/belmonte/writing) têm listas próprias. Os parâmetros `q` e `filter` permitem partilhar pesquisas. O rodapé e o melro respeitam a preferência do sistema por movimento reduzido.

As eólicas são uma camada SVG sobre a capa original. O botão do melro no topo pausa as animações. Ao chegar ao rodapé, o melro atravessa o vale até à calçada de pedra. O desenho ao anoitecer inspira-se na [Torre de Centum Cellas](https://www.cm-belmonte.pt/diretorio/centro-interpretativo-centum-cellas/) e interpreta livremente a paisagem. Os arquivos e as páginas de leitura conservam a faixa curta de relva.

O retrato em pixel art do Belmonte foi desenhado a partir das fotos de Pedro, com o cabelo preso e o melro no ombro. Apenas a ilustração é distribuída com o site. O retrato a tinta azul do Journal parte da fotografia usada no Studio. A biografia fala de aplicações para várias plataformas. A descrição do Cordel distingue o trabalho em Tauri da [versão pública em Swift](https://github.com/pc-gs/Cordel) para macOS.

## Publicar um projeto e contar a história

1. Em [content/projects.ts](content/projects.ts), usa o Mira como modelo. Escolhe um `slug` estável e aponta o link de tipo `source` para o repositório específico. O campo `order` define a posição na lista. O Studio destaca os primeiros dois projetos com `featured: true`.
2. Faz a descrição responder a uma pergunta simples. O que consegue fazer alguém que abre a aplicação pela primeira vez? No estudo de caso, explica o problema, uma decisão técnica e o resultado que conseguiste observar.
3. Para uma nota curta, cria um ficheiro em [content/log](content/log). Para um artigo, usa [content/blog](content/blog). O nome do ficheiro determina o endereço. Usa a data real, em formato `YYYY-MM-DD`, entre aspas. Inclui no texto uma ligação para o ficheiro ou exemplo que o leitor pode experimentar.
4. Faz a revisão antes de remover `draft: true`. O [artigo sobre o Mira](content/blog/inside-mira.md) permanece um rascunho. É a única exceção incluída nas três prévias de produção, definida em [data.ts](app/2027/data.ts). O blog e o RSS públicos continuam a excluí-lo em produção. O modo de desenvolvimento já mostrava rascunhos no site antigo.
5. Valida com `bun run typecheck`, `bun run lint` e `bun run build`. Os dados são locais e entram na compilação. Criar um repositório no GitHub por si só não altera o portfólio.

## Antes de escolher uma versão para produção

A rota `/` mantém o design anterior. As alterações aos conteúdos partilhados também aparecem no design anterior desta branch. As rotas de comparação têm `noindex` e não estão no sitemap. Continuam acessíveis pelo URL a quem tiver acesso ao servidor. Não as publiques com material confidencial.

Ao promover uma versão, leva a capa e o leitor para as rotas públicas existentes, conserva os endereços de artigos e projetos, remove o seletor de propostas e revê os metadados. Confirma os dados de disponibilidade e contacto em [content/profile.ts](content/profile.ts).

## Referências e decisões

Usei a [pesquisa pública de portfólios ilustrados no Pinterest](https://www.pinterest.com/search/pins/?q=personal%20portfolio%20web%20design%20illustration) para comparar a composição de capas, o contraste entre tipografia e desenho e a apresentação de projetos. O pedido de início de sessão limitou a consulta às prévias visíveis. As ilustrações da paisagem, do computador, das colinas e da tecla são originais, geradas para este estudo. A paisagem interpreta Belmonte de forma livre. A imagem da tecla representa a funcionalidade de ditado.

A foto vem do [perfil público de Pedro](https://github.com/pc-gs). Os ícones e a imagem da barra do Mira vêm de [Mira](https://github.com/pc-gs/MIRA) e [Cordel](https://github.com/pc-gs/Cordel). O [desafio bilingue](https://github.com/pc-gs/100-dias-de-claude-code) é apresentado como projeto em curso.

Consultei estas orientações sem instalar pacotes de skills na máquina. As contagens são aproximadas e correspondem à consulta do catálogo.

| Referência | Instalações | Decisão |
| --- | ---: | --- |
| [No AI Design Slop, Meng To](https://skills.sh/mengto/skills/no-ai-design-slop) | 4,9 mil | Rever o que tem função real e o que poderia pertencer a qualquer site. |
| [Impeccable, Paul Bakaus](https://skills.sh/pbakaus/impeccable/impeccable) | 489 mil | Verificar hierarquia, tipografia, contraste e adaptação ao ecrã. |
| [UI/UX Pro Max, Next Level Builder](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) | 514 mil | Usar os critérios de interação e acessibilidade. As paletas prontas dariam demasiado peso ao catálogo. |

Para reutilizar estas skills noutro projeto, os comandos opcionais do catálogo são os seguintes.

```sh
npx skills add https://github.com/mengto/skills --skill no-ai-design-slop
npx skills add https://github.com/pbakaus/impeccable --skill impeccable
npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
```
