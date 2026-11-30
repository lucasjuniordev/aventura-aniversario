# A Aventura da Aniversariante

Jogo de aniversário da Vitória: na manhã do aniversário, o escudeiro Lucas some e deixa a carta dele espalhada pelo reino. Ela atravessa 9 fases, cada uma com um morador da família no seu mapa (joystick, setas/WASD ou toque no chão, com a câmera seguindo), cumpre um minijogo com cada um, junta os 9 pedaços da carta, passa pelas 3 salas do castelo e encontra o prêmio: o próprio escudeiro, com a carta inteira e alguns vales.

No ar em https://aniversario.lucasjrdev.com

Nasceu como cópia da [Jornada da Aniversariante](https://github.com/lucasjuniordev/jornada-da-aniversariante) (a vila, os personagens e as artes); aqui não tem perguntas para adivinhar nem API.

## Roteiro

Tudo o que aparece na história fica no topo do `<script>` de `public/index.html`, no bloco **ROTEIRO**: prólogo, carta (`CARTA`), falas dos capítulos (`CAPITULOS`), palavras da forca (`FORCA`), versículos (`VERSOS`), piadas (`PIADAS`), enigmas do castelo (`ENIGMAS_POOL`), músicas (`MUSICAS`, `SHOW`, `TRILHA`) e o final (`FINAL`, com os vales).

A jornada é um reino só, atravessado num dia: cada fase tem a sua hora (`FASES[].hora`, do amanhecer na muralha à noite estrelada no castelo) e uma chegada com o rastro do escudeiro (`CHEGADA`). Nenhuma brincadeira se repete no jogo inteiro: os 9 cantinhos são mira (estrebaria), potes de tinta, peixinhos da fonte, roleta, estrelas, ponto da pipoca, trailer, raspadinha e remar; o bolo da Gabriela é de empilhar camadas e a galeria do castelo é de ligar frase e retrato. O Snow busca a sandália.

| Fase | Mapa | Quem | Minijogo |
| --- | --- | --- | --- |
| 1 | A Muralha da Cidade | Randerson | grafite contra o relógio: molde e muro sorteados, lata que acaba e precisa ser sacudida |
| 2 | O Bosque das Pinturas | Rad | pega o Theo atrás dos cavaletes (Snow vale 2, lata de tinta tira 1) |
| 3 | O Jardim do Reino | Rangel e Ciane | forca com 3 palavras sorteadas e dica que custa uma flor |
| 4 | O Campo do Torneio | Henrique | pênaltis com vento sorteado e goleiro que às vezes lê o chute |
| 5 | O Vale do Tempo | Isabella | quebra-cabeça do quadro do casal (pode espiar 2 vezes) |
| 6 | A Vila do Reino | Diego e Fran | piadas com as respostas em balões |
| 7 | A Colina da Música | Cayo | show estilo Guitar Hero com notas sorteadas |
| 8 | O Lago da Paz | Luzia e Lucas | melodia das gemas (que trocam de lugar) e versículos de 1 Coríntios 13 montados palavra por palavra |
| 9 | O Caminho do Castelo | Cayo na porta | salas do castelo: enigmas sorteados, escadaria e galeria "quem disse?" |

Cada fase tem cantinhos para tocar (lista `LUGARES`), notas musicais escondidas e quem passeia pela vila (lista `BICHOS`), além das missões extras (`MISSOES`).

O progresso fica salvo no navegador dela (`aventura-v4`). Artes: Google Flow (mapas, personagens, retratos e cenas). Emojis 3D: Fluent Emoji (jsDelivr; sem internet fica o emoji do sistema). Som: `public/sons/fanfarra.mp3` ("Success Fanfare Trumpets", freesound_community no Pixabay).

## Rodar e publicar

Abrir `public/index.html` no navegador, ou `npx wrangler dev`. Cloudflare Workers só com assets estáticos; o Workers Builds publica cada push na `main`. O site fica fora das buscas (`noindex` e `X-Robots-Tag`).

## Login e vales

Na primeira vez, o jogo pergunta qual emoji está do lado do nome do Junior no WhatsApp dela. A resposta fica no código só como sha-256 (`SENHA`). Quem não sabe joga como visitante: faz a aventura inteira, mas não resgata os vales. Os vales do final (e do diário, depois do final) podem ser resgatados uma vez cada; o resgate fica salvo no aparelho (`aventura-vales`) e abre uma mensagem pronta no WhatsApp do Junior (`WPP`), com o vale, um código e a hora.
