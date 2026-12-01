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

O progresso fica salvo no navegador dela (`aventura-v5`; trocar o número zera tudo de todo mundo, como foi feito em 30/11). Dá pra instalar como app pelo menu do navegador ("Adicionar à tela inicial" / "Instalar app"): abre em tela cheia, sem barra (`manifest.webmanifest`). Artes: Google Flow (mapas, personagens, retratos e cenas). Emojis 3D: Fluent Emoji (jsDelivr; sem internet fica o emoji do sistema). Som: tudo sintetizado no navegador em estilo 8-bit (ondas de pulso, triângulo e ruído), com melodias originais: tema do mapa (savana em 12/8, kalimba, tambor e chocalho), fanfarra de vitória, moedinha, power-up das conquistas e erro.

## Prêmios e teatrinho

O que ela ganha nos cantinhos (raspadinha, barraca, barco, etc.) fica guardado em `aventura-premios-v5` e aparece no diário e no final em "Prêmios dos cantinhos". Só pra ela (login certo) aparece o botão **Mandar a lista pro Junior**, que abre o WhatsApp com a lista agrupada. O cinema virou um teatrinho de bonecos: um ato de abertura, um ato por capítulo já feito (mapa da fase, o morador e a Vitória) e o "Continua..." no castelo.

Tocar em qualquer coisa do mapa (morador, cantinho, bicho ou nota) faz ela andar até lá e interagir.

## Jogos mais difíceis (30/11 à noite)

- Grafite (Randerson): 3 muros por jogo (o primeiro é sempre o ROS), a lata acaba mais rápido e, no celular, enche sacudindo o aparelho (acelerômetro; no iPhone pede permissão no primeiro toque; sem sensor aparece o botão).
- Piadas (Diego e Fran): 8 piadas por jogo, 5 vidas; errar o balão ou deixar a resposta certa fugir custa uma vida (nunca duas seguidas: depois de perder uma, 2,5 s de proteção, e a resposta certa que fugiu volta mais devagar), e cada piada sobe mais rápido. Banco com 46 piadas.
- Forca (Rangel e Ciane): só palavras de 7 letras ou mais, 4 flores e 45 segundos por palavra.
- Theo (Rad): mais rápido, até 3 ao mesmo tempo, e a Bel e o "primo" (Theo de roupa colorida) tiram ponto.
- Show do Cayo: dura pelo menos metade da música (pergunta a duração ao YouTube; reserva em `SHOW[].dur`), com uma nota a cada 2 batidas e algumas no contratempo depois da metade.
- Quebra-cabeça (Isabella): 4x4 com peças giradas (dois toques na mesma peça gira), 3 minutos, 10 quadros do Flow em `img/quebra/` (biblioteca, Snow na feira, casal no estádio, reino em festa e casamento).
- Roleta: para no tempo certo com a ⭐ na seta, 3 chances, cada uma mais rápida.
- Raspadinha: prêmios engraçados (vão para a lista do Junior).
- Barquinho: 3 raias, desviar das pedras até a ilha (3 batidas e volta).
- Revanche: na aba Por jogo do ranking, "Jogar de novo" para qualquer jogo já vencido; conta recorde e não mexe na história nem nos prêmios.

## Como jogar e mensagens do mapa (01/12)

- Antes de cada jogo (capítulos, cantinhos, desafios das meninas, revanche e salas do castelo) aparece um cartão "Como jogar" com as regras e o botão **▶ Começar**. O relógio, o ranking por tempo e tudo o que se mexe só começam depois desse toque. As regras ficam em `COMO`, no `index.html`.
- Mensagens do mapa ficam mais tempo: balões dos moradores e avisos duram conforme o tamanho do texto (4 a 10 s); no computador o canal fica ~25 s, e o 💬 mostra as últimas 8 paradas, sem sumir.

## Jogar de novo

No final e no diário há três caminhos, cada um explicado na tela e com confirmação:
- Nova jornada: volta ao prólogo com o mesmo nome; recordes, ranking, prêmios e vales resgatados continuam; capítulos, notas e conquistas recomeçam e o tempo da aventura conta de novo.
- Outra pessoa vai jogar: confirma que os recordes subiram pro ranking, apaga o jogador deste celular (progresso, nome, id e recordes locais) e volta à tela do nome; vales e lista de prêmios da aniversariante ficam.
- Só melhorar um jogo: leva à revanche no ranking.

A lista de prêmios só guarda o que a aniversariante ganha.

## Desempenho (01/12)

Medido com Playwright em tela de Pixel 7, CPU 6x mais lenta e 4G lenta (`qa/perf.js`, antes x depois, média de 2 rodadas):
- O vídeo de fundo (2,7 MB) só carrega em computador; no celular fica a imagem parada.
- Saiu a camada de entardecer com `mix-blend-mode` sobre o mapa inteiro (os mapas já têm a hora pintada).
- Nuvens com `transform` (antes `left`); heroína e bichos andam com `transform` e só escrevem estilo quando mudam; câmera guarda o tamanho da tela.
- Com um cartão ou jogo aberto, o mapa para de calcular e as animações dele pausam.
- O brilho da nota musical saiu do contêiner (o anel animado fazia o filtro ser refeito a cada quadro); 8 vaga-lumes em vez de 14; decorações em camada própria.
- Show do Cayo: notas criadas só quando entram na tela e movidas com `transform`.
- Imagens recomprimidas (mapas ~45% menores); o muro do grafite só baixa quando o Randerson aparece.

## Ranking

No começo cada pessoa diz o nome. Quem digita Vitória recebe a pergunta secreta; acertando, entra como Vitória 👑 (carta, vales e prêmios); se tocar em "Não sou a aniversariante", entra como Vitória comum, sem coroa. Para quem não é ela, os pedaços da carta vêm lacrados e o final troca a carta, os vales, os prêmios, a despedida e o epílogo por uma cartinha do Junior que começa com o nome da pessoa (5 modelos, escolhido pelo id do aparelho) e a cena do reino em festa. O jogo marca o tempo de cada minijogo e cantinho (no show do Cayo vale a pontuação), o XP total e o tempo da aventura inteira (só com o jogo aberto na tela). O botão 🏆 abre o ranking: Pontos, Aventura (tempo) e Por jogo.

Os recordes ficam no aparelho (`aventura-recordes-v5`) e vão para `POST /api/placar`; o placar vem de `GET /api/ranking`. O servidor está em `src/worker.js` com um banco D1 (`schema.sql`). Banco D1 `aventura-ranking` (id `0be41373-b862-4bc2-8552-05cad184497a`), ligado desde 30/11. Se o placar não responder, o ranking mostra só os recordes do próprio aparelho, e tudo o que ficou guardado sobe sozinho quando ele voltar.


## Rodar e publicar

Abrir `public/index.html` no navegador, ou `npx wrangler dev`. Cloudflare Workers só com assets estáticos; o Workers Builds publica cada push na `main`. O site fica fora das buscas (`noindex` e `X-Robots-Tag`).

## Login e vales

Na primeira vez, o jogo pergunta qual emoji está do lado do nome do Junior no WhatsApp dela. A resposta fica no código só como sha-256 (`SENHA`). Quem não sabe joga como visitante: faz a aventura inteira, mas não resgata os vales. Os vales do final (e do diário, depois do final) podem ser resgatados uma vez cada; o resgate fica salvo no aparelho (`aventura-vales-v5`) e abre uma mensagem pronta no WhatsApp do Junior (`WPP`), com o vale, um código e a hora.
