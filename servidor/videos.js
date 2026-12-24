// Entrega os vídeos em partes (206). O Safari e o iPhone só tocam vídeo assim,
// e os arquivos estáticos da Cloudflare respondem sempre com o arquivo inteiro.
export default {
  async fetch(req, env) {
    const pedido = new Request(req);
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || '');
    pedido.headers.delete('Range');
    const r = await env.ASSETS.fetch(pedido);
    const h = new Headers(r.headers);
    if (r.status === 200) h.set('Accept-Ranges', 'bytes');
    if (r.status !== 200 || req.method !== 'GET' || !m || (!m[1] && !m[2]))
      return new Response(r.body, { status: r.status, headers: h });

    const tudo = await r.arrayBuffer(), total = tudo.byteLength;
    const ini = m[1] ? Number(m[1]) : Math.max(0, total - Number(m[2]));
    const fim = m[1] && m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
    if (ini > fim)
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
    h.set('Content-Range', `bytes ${ini}-${fim}/${total}`);
    h.delete('Content-Length');
    return new Response(new Uint8Array(tudo, ini, fim - ini + 1), { status: 206, headers: h });
  },
};
