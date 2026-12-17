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

As eólicas, as nuvens, os pássaros e os reflexos do rio são camadas SVG sobre a capa original. O [voo do melro](app/2027/melro-journey.tsx) acompanha a leitura do P de Pedro ao monitor, às divisórias e ao ombro. Clicar no retrato repete a chegada. Com movimento reduzido, o retrato e o melro já aparecem na posição final.

### A carta para Belmonte

Em [A note from Belmonte](http://127.0.0.1:3277/#about), “Email me” desenrola o pergaminho sobre a página. O [endereço direto](http://127.0.0.1:3277/contact) abre a mesma carta. O ícone ao lado de “Email me” e a opção “Copy email” copiam o endereço ou permitem selecioná-lo à mão. Esc fecha a carta e devolve o foco ao botão. O rascunho fica na página até ao envio ou até saíres dela.

A [rota de envio](app/api/send-email/route.ts) usa o Resend e as [verificações do servidor](lib/letter-server.ts). O formulário só mostra a dobra, a cera e o voo quando o servidor confirma que o Resend aceitou a mensagem. O pergaminho selado chega ao bico do próprio melro do [retrato](app/2027/perch.tsx). Ele cruza o vale e regressa ao ombro sem a carta. “Replay flight” repete a animação sem reenviar a carta. Com movimento reduzido, o melro aparece com a carta no bico numa imagem fixa.

A versão postal está guardada na branch `codex/belmonte-carta` (commit `fe6abfa`). A versão medieval vive em `codex/belmonte-pergaminho`. Para comparar, abre cada versão numa worktree e usa portas diferentes. Com credenciais reais, o botão “Send letter” envia email. Para testar sem entregas, define `RESEND_BASE_URL` para um servidor local que simule `POST /emails` e usa uma `RESEND_API_KEY` fictícia.

### A paisagem e o retrato

O desenho ao anoitecer inspira-se na [Torre de Centum Cellas](https://www.cm-belmonte.pt/diretorio/centro-interpretativo-centum-cellas/) e interpreta livremente a paisagem. As páginas de projetos e de leitura mostram outros pontos de vista da vila.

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

## Ilustrações dos arquivos e da página 404

O melro visita a [oficina](public/2027/workshop.webp) nos projetos e a [secretária](public/2027/writing.webp) nos textos. Na [encruzilhada](public/2027/crossroads.webp), a placa e a estrada de Lisboa ficam à esquerda e as do Porto à direita. O melro fala em pastéis de nata ou numa francesinha quando alguém escolhe um desses desvios. Só a placa **Home** e a estrada central levam à página inicial. Em [ecrãs pequenos](public/2027/crossroads-mobile.webp) a cena é quadrada para manter os três caminhos à vista. Os alvos das placas e estradas estão em [lost.css](app/lost.css).

As imagens foram criadas com a ferramenta integrada de geração de imagens e guardadas em WebP. A encruzilhada partiu de [Centum Cellas](public/2027/centum-cellas.webp). A seguir estão os prompts usados em cada etapa.

### Encruzilhada de referência (duas estradas)

Reimagine the attached landscape from a different viewpoint as a new scene for the same site, matching its beautiful pixel art style. Original exquisite 16-bit pixel art, very wide cinematic panorama, landscape aspect ratio 3:1. Beautiful intentional square pixel clusters, carefully placed highlights, subtle dither, crisp retro adventure game background with a delicate sense of atmospheric depth. Dusk in Belmonte, central Portugal, looking across the Serra da Estrela mountains. Midnight navy #10152d, indigo and mauve shadows, pale peach-pink sunset on horizon, warm orange light from nearby lanterns. Small golden fireflies and glints. No people, watermark, UI, logos or borders. Full bleed edge to edge, no letterboxing. Replace the stone ruin with a large weathered timber signpost at a fork in the winding cobblestone path through the Portuguese countryside. This is the hero of the image. Put the post around 71 percent from the left. It has exactly three chunky directional arrow boards with clean, perfectly legible uppercase cream pixel lettering. The top arrow points left and reads "PORTO". The middle arrow points right and reads "LISBOA". The bottom arrow is warmly lit, points right and reads "BELMONTE". One small glossy blackbird with orange beak perches on top, wondering which way to go. Small glowing antique lantern hanging from the pole below the signs. Tiny orange village lights, white walls, terracotta rooftops and square castle keep far in the background. Give the painted words space. No other writing, no numbers. Sky is deep dark navy at top with a few stars. Leave the left third of the picture relatively quiet, with silhouetted olive trees on the outer edge. No graphics on top.

### Esboço panorâmico

Redraw this full bleed wide horizontal pixel art panorama for a Portuguese adventure game. Keep the 3:1 aspect ratio, that exact rich 16-bit pixel art style, crisp deliberate pixel clusters, the gorgeous violet and peach dusk sky blending into midnight navy #10152d overhead, starry nightfall, glowing amber lights, warm rim-lit flowers, stone walls and dark olive trees framing the outermost edges, the distant Serra da Estrela mountains. Completely REPLACE the road geometry and signage. It must now be a very legible TRIDENT-SHAPED THREE-WAY CROSSROADS under a vast valley view. There are THREE DISTINCT stone roads diverging from the same foreground junction at bottom center: (1) broad one diverges to the far LEFT and off to the left edge, (2) bright illuminated middle cobblestone road leads STRAIGHT AHEAD up the exact center of the image into the distance to the ONE hilltop town and square castle tower of Belmonte on the center horizon, (3) one diverges to the far RIGHT and off frame to the right. Grass and wildflowers between the paths. All three are very clear and visually separate.
Exactly THREE SEPARATE rustic wooden road signs on THREE DIFFERENT single wooden posts set far apart from each other across the width of the image. ONE destination per post, large and easy to read, carved ivory block capitals. From left to right:
LEFT side by the left road at 22% of width: one large weathered wooden arrow pointing LEFT reading exactly "PORTO".
MIDDLE at 40% of width on the grass just LEFT OF the central road, keep central road and hilltop village visible: a special, TALLER, gently glowing, welcoming amber rectangular sign with a little UP arrow pointing straight ahead, reads exactly "BELMONTE". This is the highest sign. A small friendly blackbird with orange beak perches on top, a shining hanging lantern beneath.
RIGHT side by the right road at 78% of width: a large separate wooden arrow pointing RIGHT reading exactly "LISBOA".
No more signs, no other writing, no punctuation, no badges, no people, no UI, no overlays or borders. Keep lettering very legible. Never put two arrows on the same post. Avoid covering any path. The most important thing is three DISTINCT roads and each has its OWN wooden signpost.

### Esboço para telemóvel

Recompose this exact same artwork for a MOBILE screen as a SQUARE 1:1 image, with all THREE signposts and all three roads fitting inside its square edges. Preserve the gorgeous crisp 16-bit pixel art, the three wooden signs with large clean cream capitals, the composition, the pretty dusk colors, old olive trees only at far edges. Draw it as a new compact SQUARE illustration, smaller and taller in perspective, do not crop. No borders or margins.
A picturesque stone junction in the mountains of Portugal. Exactly THREE visibly separate illuminated cobblestone roads branch from a single junction in the lower foreground in a trident shape. Left road turns and runs distinctly off to the left edge, right road bends off to right edge. Middle road leads up center, straight ahead, reaching the glowing town of Belmonte and its hilltop castle on the center horizon. Preserve this configuration. Compress the horizontal distance between the three wood signs. Fully visible, clear lettering in warm ivory capitals with exquisite wood detail.
The highest sign near the middle of the scene just to the LEFT of the central road and a little offset left of the central hilltop town, reads "BELMONTE ↑" on an especially warmly lit, large wooden rectangular board with UP arrow, lantern hanging below, and the same friendly small blackbird with orange beak sitting above. Below that level, to the LEFT of the central sign, one separate post with one big arrow pointing LEFT reading "PORTO". Below the level of Belmonte on the RIGHT of the image there is one separate matching post with a big arrow pointing RIGHT reading "LISBOA". Leave a little space all around the writing. Do not cut off the signs or the tips of the arrows, keep them far enough from edges. Make the signs large enough to be legible on a small phone. One word per sign. The base of each post is planted in the hillside beside its respective road so the three roads remain uncovered. Dark navy blue starry sky #0c1234 across the very top to blend with the page. No other words, no people, no buttons, UI, logos, no letterboxing. Square picture.

### Placas finais em crossroads.webp e crossroads-mobile.webp

Edit only the hand-painted destinations and icons on the THREE wood signs in the provided pixel art. Strictly maintain the exact same framing and dimensions, sign locations and sizes, roads, pixel-art style, composition, lantern, bird, stone walls, and lighting as the reference image. A very precise sign lettering correction. The two towns must now be SWAPPED.
1) Leftmost, lower sign with wooden arrow tip pointing LEFT: its lettering is now exactly "LISBOA" in original cream serif capitals. No other words or graphics on it.
2) Higher central amber sign below the blackbird: erase its old lettering completely. Carve a small solid ivory pixel art cottage pictogram (little roof, chimney, doorway) on the LEFT edge of this central board, the large cream word "HOME" in the middle, followed by the same up-arrow on the right, all in ONE horizontal line, evenly spaced on this SAME existing rectangular board. The one word here is HOME. The little house and arrow match the chunky carved lettering. Keep the bird on the wooden post above and the lantern below.
3) Rightmost, lower wooden arrow pointing RIGHT reads exactly "PORTO" in original cream serif capitals. No other words or graphics on it.
The only words in the image are LISBOA on the left, HOME on the elevated middle sign, PORTO on the right. Everything outside the inside faces of these three signs stays the same as the input. Preserve the crisp original pixel details with dark midnight sky. No other text, no buttons, no extra signs, no crop, no watermarks, no border.

Para a imagem panorâmica acrescentei “Ultra-wide horizontal panorama in 3:1 aspect ratio like the reference.” e para a quadrada “Square 1:1 illustration.”

### writing.webp

Original exquisite 16-bit pixel art, very wide cinematic panorama, landscape aspect ratio 3:1. Beautiful intentional square pixel clusters, carefully placed highlights, subtle dither, crisp retro adventure game background with a delicate sense of atmospheric depth. Dusk in Belmonte, central Portugal, looking across the Serra da Estrela mountains. Midnight navy #10152d, indigo and mauve shadows, pale peach-pink sunset on horizon, warm orange light from nearby lanterns. Small golden fireflies and glints. No people, watermark, UI, logos or borders. Full bleed edge to edge, no letterboxing. Wide horizontal footer illustration. Looking down a rustic granite parapet converted into a writer's desk outdoors, commanding a view overlooking the little hilltop village and tiled roofs at sunset. At 50 percent from the left, around two thirds down, an open cream journal with a few ink strokes, a dark fountain pen, a small steaming coffee cup and a glowing old-fashioned oil lamp, everything in the same pool of warm lamplight. A tiny blackbird with an orange beak sits next to the journal. Compose all these objects in the middle third. On the right middle distance a square crenellated medieval Portuguese castle with a little red flag on a hill, golden windows, olive and cypress trees framing the far edges. Airy landscape across the full width. Upper quarter entirely open navy sky. The scene fades to almost black navy toward the bottom edge. Quiet and personal. No lettering, no legible text.

### workshop.webp

Original exquisite 16-bit pixel art, very wide cinematic panorama, landscape aspect ratio 3:1. Beautiful intentional square pixel clusters, carefully placed highlights, subtle dither, crisp retro adventure game background with a delicate sense of atmospheric depth. Dusk in Belmonte, central Portugal, looking across the Serra da Estrela mountains. Midnight navy #10152d, indigo and mauve shadows, pale peach-pink sunset on horizon, warm orange light from nearby lanterns. Small golden fireflies and glints. No people, watermark, UI, logos or borders. Full bleed edge to edge, no letterboxing. Wide horizontal footer illustration. View from a software engineer's little stone workshop in the village in Portugal. Rustic workbench across the foreground under an open panoramic window looking down over white houses, terracotta roofs, mountains with three tiny distant wind turbines, luminous apricot sunset. The focal point is a small charming beige 1980s computer on the desk in the middle third of picture, dark CRT screen with just a mint ">_" prompt, beige keyboard and wired mouse. A little blackbird with an orange beak perched on top. Warm desk lamp lighting up a solderless breadboard and an unfinished handmade miniature robot with tiny red eyes and wires beside the computer. Warm gold reflected on old wood. Keep all focal objects grouped near 50% x, lower two thirds, ample clear mountain view on the left. Old stone and wooden shelves with a few tools, plants and books framing outermost left and right edges. Dark indigo sky across the upper quarter of the picture, fading to almost black navy at top and bottom edges to blend into the site. No lettering, no words.

### O voo do melro

O ponto de partida ficou guardado em `codex/belmonte-antes-dos-melros` (`8af23bb`). O [melro em SVG](app/2027/melro.tsx) partilha os movimentos de asas e bico com o pássaro da 404. As patas ficam em (32, 46) num retângulo de 64 × 48. A posição do ombro está em [evening.css](app/2027/evening.css) e as da secretária e da oficina em [desk.css](app/2027/desk.css).

Para separar o pássaro dos cenários, usei a ferramenta integrada ImageGen nas duas ilustrações originais. Os ficheiros WebP mantêm 2172 × 724 píxeis. O retrato original mantém-se intacto, com o pássaro pintado oculto por CSS.

#### [Secretária de Writing](public/2027/writing.webp)

A precise small correction to an existing full bleed 3:1 aspect ratio ultrawide pixel art. Preserve the reference image as exactly as possible, including every object, color, position, size, pixel art texture, glow, sky, composition, framing. Remove ONLY the tiny perched blackbird immediately to the left of the open book (at 35 percent from left, 68 percent down the image). Reconstruct a few pixels of dusk rooftops and the stone ledge where the bird had been. Keep the notebook with pen exactly as is. No birds, no animals, no humans. Keep all other pixels exactly the same. Do NOT recompose, zoom, crop, reframe, recolor or change any other area of the artwork. Same panoramic 3:1 horizontal aspect as input.

#### [Oficina de Work](public/2027/workshop.webp)

A precise small correction to an existing full bleed 3:1 aspect ratio ultrawide pixel art. Preserve the reference image as exactly as possible, including every object, color, position, size, pixel art texture, glow, sky, composition, framing. Remove ONLY the tiny perched blackbird on top of the computer monitor at the center (51 percent from the left, 48 percent down). Reconstruct only the tiny part of the background mountains and distant houses where the bird had been. Keep the cream beige CRT monitor, its top edge and the mint >_ cursor symbol on dark screen exactly where they are. No birds, no animals, no humans. Keep all other pixels exactly the same. Do NOT recompose, zoom, crop, reframe, recolor or change any other area of the artwork. Same panoramic 3:1 horizontal aspect as input.
