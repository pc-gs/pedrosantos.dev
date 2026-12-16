# Portfólio 2027

Belmonte é a versão escolhida para a página inicial. Em produção, os projetos estão em `/work`, os textos em `/writing` e a carta em `/contact`. As propostas alternativas e a comparação em português estão disponíveis em desenvolvimento.

Para voltar a abrir a prévia nesta worktree, com a porta 3277 livre, usa os comandos abaixo.

```sh
bun install --frozen-lockfile
bun run dev --hostname 127.0.0.1 --port 3277
```

[Comparar as versões](http://127.0.0.1:3277/2027) · [Belmonte](http://127.0.0.1:3277/2027/belmonte) · [Studio](http://127.0.0.1:3277/2027/studio) · [Journal](http://127.0.0.1:3277/2027/journal)

| Versão | O que experimentar | O que privilegia |
| --- | --- | --- |
| Belmonte | Pesquisa projetos pela tecnologia e filtra artigos e notas. Experimenta a demonstração do Mira. | Identidade pessoal e acesso rápido ao conteúdo recente |
| Studio | Ativa a caneta ou o marcador e desenha no título. Experimenta desfazer, limpar e voltar ao cursor. | Uma amostra da interação do Mira e acesso direto ao código |
| Journal | Alterna entre notas e artigos, abre um texto e segue para a leitura seguinte. | Escrita técnica e consulta do arquivo |

## Belmonte

[Comparar as duas paisagens](http://127.0.0.1:3277/2027/paisagem) permite ver as capas em paralelo ou sobrepô-las e arrastar a divisória. Cada legenda abre a ilustração no tamanho original. O commit local `1666fec` guarda as três propostas iniciais completas.

A capa em uso é a primeira, com o rio e a bandeira vermelha. A imagem continua em [belmonte.webp](public/2027/belmonte.webp). A [alternativa](public/2027/belmonte-serra.webp) mantém a luz do entardecer e a escala do casario. As fotografias, o vídeo de drone e a [Melro](https://melro.io/#about) serviram de referência para os campos e a muralha de pedra sem bandeiras. A fachada branca voltada para a Covilhã fica fora do enquadramento. A vista é uma interpretação em pixel art.

[Projetos](http://127.0.0.1:3277/2027/belmonte/projects) e [textos](http://127.0.0.1:3277/2027/belmonte/writing) têm listas próprias. Os parâmetros `q` e `filter` permitem partilhar pesquisas. Prime `/` para pesquisar e Esc para limpar a pesquisa. As páginas individuais de Belmonte têm a opção “Copy link”.

A capa de Belmonte mostra até dois projetos ativos, por ordem de prioridade. O campo `status: "ongoing"` em [content/projects.ts](content/projects.ts) identifica o trabalho atual. Hoje são Mira e Melro.io. Os projetos anteriores mantêm as páginas individuais e os links para o código. Quando só se conhece o ano de início, a página indica “Started in” sem atribuir uma data de fim.

“Writing” dá prioridade às duas publicações técnicas mais recentes. Um artigo ou nota com a etiqueta `meta` aparece no arquivo completo, acessível em “All writing”. A demonstração vive no estudo de caso do Mira. A versão anterior com o mapa na capa ficou guardada no commit local `7904acb`.

[Experimentar o Mira](http://127.0.0.1:3277/2027/belmonte/work/mira#demo) abre uma demonstração de desenho no navegador. Escolhe uma cor e traça o caminho da ponte ao castelo com o rato ou o dedo. Para voltar a deslocar a página sobre o mapa, escolhe a seta ou prime Esc. O desenho fica apenas na página e desaparece ao recarregar.

A abertura apresenta Pedro e Belmonte. A história do primeiro botão começa no suporte técnico e retoma a ideia no convite por email. O computador junto à introdução responde a um clique ou a Enter. O exemplo de aprendizagem com IA parte do [README do Mira](https://github.com/pc-gs/MIRA).

As eólicas, as nuvens, os pássaros e os reflexos do rio são camadas SVG sobre a capa original. Na entrada, o melro pousa por um instante no P de Pedro e volta a voar. A página respeita a preferência por movimento reduzido do sistema. Em [A note from Belmonte](http://127.0.0.1:3277/2027/belmonte#about), o retrato entra pelo canto e o melro atravessa o vale até ao ombro. Clicar no retrato repete a cena. Com movimento reduzido, o retrato já aparece na posição final.

### A carta para Belmonte

Em [A note from Belmonte](http://127.0.0.1:3277/#about), “Email me” desenrola o pergaminho sobre a página. O [endereço direto](http://127.0.0.1:3277/contact) abre a mesma carta. O ícone ao lado de “Email me” e a opção “Copy email” copiam o endereço ou permitem selecioná-lo à mão. Esc fecha a carta e devolve o foco ao botão. O rascunho fica na página até ao envio ou até saíres dela.

A [rota de envio](app/api/send-email/route.ts) usa o Resend e as [verificações do servidor](lib/letter-server.ts). O formulário só mostra a dobra, a cera e o voo quando o servidor confirma que o Resend aceitou a mensagem. “Replay flight” repete a animação sem reenviar a carta. Com movimento reduzido, o melro aparece com a carta no bico numa imagem fixa.

A versão postal está guardada na branch `codex/belmonte-carta` (commit `fe6abfa`). A versão medieval vive em `codex/belmonte-pergaminho`. Para comparar, abre cada versão numa worktree e usa portas diferentes. Com credenciais reais, o botão “Send letter” envia email. Para testar sem entregas, define `RESEND_BASE_URL` para um servidor local que simule `POST /emails` e usa uma `RESEND_API_KEY` fictícia.

### A paisagem e o retrato

O desenho ao anoitecer inspira-se na [Torre de Centum Cellas](https://www.cm-belmonte.pt/diretorio/centro-interpretativo-centum-cellas/) e interpreta livremente a paisagem. Os arquivos e as páginas de leitura conservam a faixa curta de relva.

O retrato em pixel art do Belmonte foi desenhado a partir das fotos de Pedro, com o cabelo preso e o melro no ombro. Apenas a ilustração é distribuída com o site. O retrato a tinta azul do Journal parte da fotografia usada no Studio. A biografia fala de aplicações para várias plataformas. A descrição do Cordel distingue o trabalho em Tauri da [versão pública em Swift](https://github.com/pc-gs/Cordel) para macOS.

## Publicar um projeto e contar a história

1. Em [content/projects.ts](content/projects.ts), usa o Mira como modelo. Escolhe um `slug` estável e aponta o link de tipo `source` para o repositório específico. O campo `order` define a posição na lista. Usa `status: "ongoing"` para trabalho ativo em Belmonte. O Studio destaca os primeiros dois projetos com `featured: true`, mesmo que já tenham sido concluídos.
2. Faz a descrição responder a uma pergunta simples. O que consegue fazer alguém que abre a aplicação pela primeira vez? No estudo de caso, explica o problema, uma decisão técnica e o resultado que conseguiste observar.
3. Para uma nota curta, cria um ficheiro em [content/log](content/log). Para um artigo, usa [content/blog](content/blog). O nome do ficheiro determina o endereço. Usa a data real, em formato `YYYY-MM-DD`, entre aspas. Inclui no texto uma ligação para o ficheiro ou exemplo que o leitor pode experimentar. Para associar o texto a um projeto, adiciona o respetivo slug no cabeçalho YAML, por exemplo `project: "mira"`. Isto liga as duas páginas e permite pesquisar pelo nome do projeto em “Writing”.
4. Faz a revisão antes de remover `draft: true`. O [artigo sobre o Mira](content/blog/inside-mira.md) permanece um rascunho. As listas de [textos](app/2027/data.ts) excluem rascunhos, tal como o blog e o RSS em produção.
5. Valida com `bun run typecheck`, `bun run lint` e `bun run build`. Os dados são locais e entram na compilação. Criar um repositório no GitHub por si só não altera o portfólio.

## Antes de escolher uma versão para produção

A rota `/` mantém o design anterior. As alterações aos conteúdos partilhados também aparecem no design anterior desta branch. As rotas de comparação têm `noindex` e não estão no sitemap. Continuam acessíveis pelo URL a quem tiver acesso ao servidor. Não as publiques com material confidencial.

Ao promover uma versão, leva a capa e o leitor para as rotas públicas existentes, conserva os endereços de artigos e projetos, remove o seletor de propostas e revê os metadados. Confirma os dados de disponibilidade e contacto em [content/profile.ts](content/profile.ts).

## Referências e decisões

Usei a [pesquisa pública de portfólios ilustrados no Pinterest](https://www.pinterest.com/search/pins/?q=personal%20portfolio%20web%20design%20illustration) para comparar a composição de capas, o contraste entre tipografia e desenho e a apresentação de projetos. O pedido de início de sessão limitou a consulta às prévias visíveis. As ilustrações da paisagem, do computador, das colinas e da tecla são originais, geradas para este estudo. A paisagem interpreta Belmonte de forma livre. A imagem da tecla representa a funcionalidade de ditado.

A foto vem do [perfil público de Pedro](https://github.com/pc-gs). Os ícones e a imagem da barra do Mira vêm de [Mira](https://github.com/pc-gs/MIRA) e [Cordel](https://github.com/pc-gs/Cordel). O [desafio bilingue](https://github.com/pc-gs/100-dias-de-claude-code) integra o arquivo de projetos.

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

## Mapa do Mira

O [mapa ilustrado](public/2027/valley-map.webp) foi criado com o ImageGen integrado para a demonstração. A composição é inspirada em Belmonte e toma liberdades com a geografia para ligar a ponte ao castelo.

<details>
<summary>Prompt da ilustração</summary>

Original standalone landscape illustration for an interactive drawing demo on a personal website. Make a gorgeous, crisp, hand-placed 16-bit pixel art overworld map of Belmonte, Portugal, seen from above at a 3/4 angle. Wide landscape 16:9, full bleed. No sky, no horizon, no writing or letters, no borders, no labels, no UI, no markers or annotations, no characters. Capture that wistful last golden light of the afternoon, with long deep indigo shadows, forest green and sage, old gold meadows and burnt-orange terracotta roofs. A river of rich reflective teal blue twists from upper left down to lower left, crossed by one small ancient stone bridge. A winding light golden road leads your eye over the bridge, up among a little cluster of white Portuguese houses with terracotta tile roofs low in the middle, on to ONE distinctive Portuguese granite castle at x=70%, y=34% of the image. Keep the castle very legible and clearly separate from houses and other details, on a small hilltop clearing, ample breathing room. It occupies about 19% of image width. The castle has ONE tall square stone keep with crenellations and a tiny red pennant, a low curtain wall and an open courtyard, like Castelo de Belmonte. No fairy tale turrets. Olive groves and rich pines frame the edges of the composition. Strong pixel clusters and careful sprite detailing, restrained dither, rich subtle color ramps, serene and luminous, every single pixel intentional. Designed at a conceptual resolution of 400x225 then nearest-neighbor scaled. No gradients or photorealism. Only the artwork.

</details>
