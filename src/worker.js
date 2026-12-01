// Placar da Aventura: guarda o melhor recorde de cada jogador em cada jogo (D1) e devolve os 10 melhores.
// O resto do site são arquivos estáticos em public/ (servidos antes deste código).
const JOGOS = new Set(['geral', 'grafite', 'theo', 'forca', 'penaltis', 'quebracabeca', 'piadas', 'guitarra', 'sequencia', 'versiculos',
  'lugar-rancho', 'lugar-cavalete', 'lugar-fonte', 'lugar-barraca', 'lugar-relogio', 'lugar-pipoca', 'lugar-loja', 'lugar-barco']);
const POR_PONTOS = new Set(['geral', 'guitarra']);
// sha-256 do token que o jogo guarda quando a aniversariante acerta a pergunta secreta (a resposta não aparece aqui)
const COROAS = ['193985f8a3c0a8dbc5a2367bb1358d6bb7cd6bd5356abad431f79a1ca1117c85', 'b313a4ba5d7fe52a4930f1c5d40a4e450c92c6e9b16a238563b2729bc608f550'];

const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const sha = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const limpaNome = t => String(t || '').replace(/[<>&"]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18);
const ehNomeDela = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().startsWith('vitoria');
const inteiro = (v, min, max) => Number.isInteger(v) && v >= min && v <= max ? v : null;

async function placar(req, env) {
  if (+(req.headers.get('content-length') || 0) > 8000) return json({ erro: 'grande demais' }, 413);
  let b; try { b = await req.json(); } catch { return json({ erro: 'json inválido' }, 400); }
  const id = String(b.id || ''); if (!/^[\w-]{8,64}$/.test(id)) return json({ erro: 'id inválido' }, 400);
  const coroa = typeof b.coroa === 'string' && COROAS.includes(await sha(b.coroa)) ? 1 : 0;
  let nome = limpaNome(b.nome); if (nome.length < 2) return json({ erro: 'nome inválido' }, 400);
  if (ehNomeDela(nome) && !coroa) nome = 'Fã da ' + nome;   // só a aniversariante usa o nome dela
  const lista = Array.isArray(b.recordes) ? b.recordes.slice(0, 40) : [], agora = Date.now(), ops = [];
  for (const r of lista) {
    const jogo = String(r.jogo || ''); if (!JOGOS.has(jogo)) continue;
    const pontos = POR_PONTOS.has(jogo) ? inteiro(r.pontos, 0, jogo === 'geral' ? 5000 : 100000) : null;
    const ms = jogo === 'guitarra' ? null : inteiro(r.ms, jogo === 'geral' ? 5 * 60000 : 1500, 30 * 86400000);
    if (pontos == null && ms == null) continue;
    ops.push(env.DB.prepare(`INSERT INTO placar (id, jogo, nome, coroa, ms, pontos, quando) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
      ON CONFLICT (id, jogo) DO UPDATE SET nome = excluded.nome, coroa = max(placar.coroa, excluded.coroa),
        ms = CASE WHEN excluded.ms IS NOT NULL AND (placar.ms IS NULL OR excluded.ms < placar.ms) THEN excluded.ms ELSE placar.ms END,
        pontos = CASE WHEN excluded.pontos IS NOT NULL AND (placar.pontos IS NULL OR excluded.pontos > placar.pontos) THEN excluded.pontos ELSE placar.pontos END,
        quando = excluded.quando`).bind(id, jogo, nome, coroa, ms, pontos, agora));
  }
  ops.push(env.DB.prepare('UPDATE placar SET nome = ?1, coroa = max(coroa, ?2) WHERE id = ?3').bind(nome, coroa, id));
  await env.DB.batch(ops);
  return json({ ok: true, salvos: ops.length - 1 });
}

async function ranking(env) {
  const [pontos, tempo, jogos] = await env.DB.batch([
    env.DB.prepare(`SELECT id, nome, coroa, pontos FROM placar WHERE jogo = 'geral' AND pontos IS NOT NULL ORDER BY pontos DESC, quando LIMIT 10`),
    env.DB.prepare(`SELECT id, nome, coroa, ms FROM placar WHERE jogo = 'geral' AND ms IS NOT NULL ORDER BY ms, quando LIMIT 10`),
    env.DB.prepare(`SELECT id, nome, coroa, jogo, ms, pontos FROM (
        SELECT *, ROW_NUMBER() OVER (PARTITION BY jogo ORDER BY CASE WHEN jogo = 'guitarra' THEN -pontos ELSE ms END, quando) AS rn
        FROM placar WHERE jogo <> 'geral' AND (ms IS NOT NULL OR pontos IS NOT NULL)) WHERE rn <= 10 ORDER BY jogo, rn`)]);
  const porJogo = {};
  for (const r of jogos.results) (porJogo[r.jogo] ||= []).push({ id: r.id, nome: r.nome, coroa: !!r.coroa, ms: r.ms, pontos: r.pontos });
  const limpa = rs => rs.results.map(r => ({ ...r, coroa: !!r.coroa }));
  return json({ pontos: limpa(pontos), tempo: limpa(tempo), jogos: porJogo });
}

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try {
      if (pathname === '/api/placar' && req.method === 'POST') return await placar(req, env);
      if (pathname === '/api/ranking' && req.method === 'GET') return await ranking(env);
      return json({ erro: 'não encontrado' }, 404);
    } catch (e) { return json({ erro: 'falhou' }, 500); }
  },
};
