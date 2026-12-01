-- placar da Aventura: o melhor recorde de cada jogador (id do aparelho) em cada jogo; 'geral' guarda XP (pontos) e tempo da aventura (ms)
CREATE TABLE IF NOT EXISTS placar (
  id TEXT NOT NULL, jogo TEXT NOT NULL, nome TEXT NOT NULL, coroa INTEGER NOT NULL DEFAULT 0,
  ms INTEGER, pontos INTEGER, quando INTEGER NOT NULL, PRIMARY KEY (id, jogo));
CREATE INDEX IF NOT EXISTS placar_jogo_ms ON placar (jogo, ms);
CREATE INDEX IF NOT EXISTS placar_jogo_pontos ON placar (jogo, pontos);
