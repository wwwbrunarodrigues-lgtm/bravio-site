/* =====================================================================
   BRAVIO FOOD HOUSE — CONFIGURAÇÃO E CARDÁPIO
   Este arquivo é usado pelo site E pelo servidor (cálculo de preço e frete).
   Edite aqui preços, produtos, endereço da loja e tabela de frete.
   ===================================================================== */
(function (root) {
  const CONFIG = {
    nome: "Bravio Food House",
    whatsapp: "5541996967147",          // 55 + DDD + número
    telefone: "(41) 99696-7147",
    cidade: "Curitiba",
    uf: "PR",

    // Localização da loja. No Google Maps: clique com o botão direito no seu
    // endereço e clique nas coordenadas para copiar (ex: -25.4284, -49.2733).
    loja: { lat: -25.5660, lng: -49.3290 },   // Tatuquara (aproximado). Troque pelas coordenadas exatas da loja

    // Distância em linha reta x fator = estimativa da distância pelas ruas.
    fatorRota: 1.3,

    // Tabela de frete por distância (km). Valores de EXEMPLO — ajuste.
    frete: [
      { ateKm: 3, taxa: 5 },
      { ateKm: 6, taxa: 7 },
      { ateKm: 9, taxa: 9 },
      { ateKm: 12, taxa: 12 },
      { ateKm: 15, taxa: 15 }
    ],                                   // acima do último: "fora da área"
    // Retirada no local (o cliente busca o pedido na loja, sem taxa de entrega)
    retirada: true,
    enderecoRetirada: "Tatuquara, Curitiba",   // <-- coloque o endereço completo da loja
    tempoRetirada: "20 a 30 min",
    // Horário de funcionamento (horário de Brasília). 0=domingo ... 6=sábado. null = fechado.
    // Se o horário de fechar for menor que o de abrir, passa da meia-noite (ex: 18:00 até 02:30).
    horarios: {
      0: null,                  // domingo: fechado
      1: ["18:00", "01:00"],    // segunda
      2: ["18:00", "01:00"],    // terça
      3: ["18:00", "01:00"],    // quarta
      4: ["18:00", "01:00"],    // quinta
      5: ["18:00", "02:30"],    // sexta
      6: ["18:00", "02:30"]     // sábado
    },
    horarioTexto: "Seg a Qui 18h às 01h · Sex e Sáb 18h às 02h30 · Dom fechado",
    freteGratisAcima: 0,                 // 0 = desligado. Ex: 80 = grátis acima de R$ 80
    pedidoMinimo: 0,                     // 0 = sem pedido mínimo

    pagamentoOnline: true,               // Mercado Pago (Pix e cartão)
    pagamentoNaEntrega: true,            // Pix / cartão / dinheiro na entrega

    // Chave PÚBLICA do Mercado Pago (pode ficar aqui, não é segredo). Usada no formulário de cartão do site.
    mpPublicKey: "APP_USR-d5940ed5-1a61-4bab-91cc-9b8291e7abf6",

    metaPixelId: "2187216805558487"                      // opcional: ID do Pixel da Meta
  };

  const ADICIONAIS = { id: "add", nome: "Adicionais", tipo: "varios", max: 6, itens: [
    { n: "Doritos", p: 3.99 }, { n: "Picles", p: 3.99 }, { n: "Molho da casa", p: 6.99 }, { n: "Bacon", p: 5.99 },
    { n: "Blend hambúrguer 70g", p: 6 }, { n: "Blend hambúrguer 140g", p: 12 }] };
  const REMOVER = { id: "sem", nome: "Retirar ingredientes", tipo: "varios", itens: [
    { n: "Sem cebola" }, { n: "Sem tomate" }, { n: "Sem alface" }, { n: "Sem picles" }, { n: "Sem maionese" }, { n: "Sem molho" }] };
  const MOLHO = { id: "molho", nome: "Molho extra", tipo: "varios", itens: [{ n: "Molho da casa", p: 6.99 }] };
  const LANCHE = [ADICIONAIS, REMOVER];
  const BEBIDA_COMBO = { id: "bebida", nome: "Bebida do combo", tipo: "um", obrig: true, itens: [
    { n: "Coca-Cola 200 ml" }, { n: "Coca-Cola Zero 200 ml" }, { n: "Guaraná 200 ml" }, { n: "Sprite 200 ml" }] };
  const COMBO = [BEBIDA_COMBO, ADICIONAIS, REMOVER];

  const CATS = [
    { id: "combo", nome: "Combos", brush: "gold", sub: "Lanche + batatas fritas crocantes + refrigerante 200 ml (Coca-Cola, Coca Zero, Guaraná ou Sprite).", frame: true },
    { id: "hamburguer", nome: "Hambúrgueres", sub: "Pão brioche e carnes smash de 70g prensadas na chapa." },
    { id: "tradicional", nome: "Lanches Tradicionais", brush: "gold", sub: "Pão de hambúrguer, maionese, tomate, alface e hambúrguer de 90g." },
    { id: "porcao", nome: "Porções", sub: "" }
  ];

  const PRODUTOS = [
    { id: "c4", cat: "combo", n: 4, nome: "Combo Smash Duplo", preco: 45.90, img: "c4", tag: "🔥 Mais pedido", desc: "Smash burger duplo com fritas e refrigerante 200 ml à sua escolha.", op: COMBO },
    { id: "c6", cat: "combo", n: 6, nome: "Combo Tenebroso", preco: 64.90, img: "c6", tag: "🔥 Mais pedido · 4 smashs", desc: "Hambúrguer com 4 smashs, fritas e refrigerante 200 ml à sua escolha.", op: COMBO },
    { id: "c1", cat: "combo", n: 1, nome: "Combo X Salada", preco: 39.90, img: "c1", desc: "X Salada suculento com batatas fritas crocantes e refrigerante 200 ml à sua escolha.", op: COMBO },
    { id: "c2", cat: "combo", n: 2, nome: "Combo X Egg", preco: 42.90, img: "c2", desc: "X Egg suculento com batatas fritas crocantes e refrigerante 200 ml à sua escolha.", op: COMBO },
    { id: "c3", cat: "combo", n: 3, nome: "Combo X Bacon", preco: 42.90, img: "c3", desc: "X Bacon suculento com batatas fritas crocantes e refrigerante 200 ml à sua escolha.", op: COMBO },
    { id: "c5", cat: "combo", n: 5, nome: "Combo Alto Audacioso", preco: 49.90, img: "c5", desc: "Hambúrguer Alto Audacioso com fritas e refrigerante 200 ml à sua escolha.", op: COMBO },
    { id: "c7", cat: "combo", n: 7, nome: "Combo Alto Colossal", preco: 52.90, img: "h5", tag: "200g de carne", desc: "Burguer Alto Colossal (200g de carne) com fritas e refrigerante 200 ml à sua escolha.", op: COMBO },

    { id: "h2", cat: "hamburguer", nome: "Smash Burguer Duplo", preco: 29.90, img: "h2", tag: "🔥 Mais pedido", desc: "Pão brioche, 2 carnes smash 70g (140g), bacon em tiras e molho especial da casa.", op: LANCHE },
    { id: "h4", cat: "hamburguer", nome: "Smash Burguer Tenebroso", preco: 48.90, img: "h4", tag: "🔥 Mais pedido · 280g", desc: "Pão brioche, bacon em tiras, cebola roxa, molho barbecue, 4 tiras de queijo cheddar e 4 carnes smash de 70g cada (280g).", op: LANCHE },
    { id: "h1", cat: "hamburguer", nome: "Smash Burguer Salad", preco: 27.90, img: "h1", desc: "Pão brioche, 2 carnes smash 70g (140g), queijo cheddar, alface, tomate, cebola roxa e molho especial da casa.", op: LANCHE },
    { id: "h3", cat: "hamburguer", nome: "Burguer Alto Audacioso", preco: 32.90, img: "h3", desc: "Carne bovina 140g, queijo cheddar, Doritos, picles, cebola roxa, molho especial e pão brioche.", op: LANCHE },

    { id: "h5", cat: "hamburguer", nome: "Burguer Alto Colossal", preco: 37.90, img: "h5", tag: "200g de carne", desc: "Pão brioche macio e levemente amanteigado, molho verde especial da casa, alface crocante, tomate fresco, cebola roxa fatiada, picles agridoce, hambúrguer de 200g, queijo cheddar e muçarela derretidos, bacon crocante e 2 anéis de cebola empanados e dourados.", op: LANCHE },

    { id: "t1", cat: "tradicional", nome: "X Salada do Rocha", preco: 22.90, img: "t1", desc: "Pão de hambúrguer, maionese, tomate, alface, hambúrguer 90g, presunto e queijo muçarela.", op: LANCHE },
    { id: "t2", cat: "tradicional", nome: "X Egg", preco: 25.90, img: "t2", desc: "Pão de hambúrguer, maionese, tomate, alface, hambúrguer 90g, ovo frito, presunto e queijo muçarela.", op: LANCHE },
    { id: "t3", cat: "tradicional", nome: "X Bacon do Rocha", preco: 25.90, img: "t3", desc: "Pão de hambúrguer, maionese, tomate, alface, hambúrguer 90g, bacon, presunto e queijo muçarela.", op: LANCHE },

    { id: "p1", cat: "porcao", nome: "Batata frita", preco: 10.99, img: "fries", aPartir: true, desc: "Batatas fritas crocantes. Escolha o tamanho: 100g, 150g, 200g ou 250g.", op: [
      { id: "tam", nome: "Tamanho", tipo: "um", obrig: true, padrao: 0, itens: [{ n: "100g" }, { n: "150g", p: 4 }, { n: "200g", p: 8 }, { n: "250g", p: 12 }] }, MOLHO] },
    { id: "p2", cat: "porcao", nome: "Anéis de cebola", preco: 18.99, img: "rings", aPartir: true, desc: "Anéis de cebola supercrocantes. 8 ou 16 unidades.", op: [
      { id: "qtd", nome: "Quantidade", tipo: "um", obrig: true, padrao: 0, itens: [{ n: "8 unidades" }, { n: "16 unidades", p: 18.99 }] }, MOLHO] }
  ];
  // Itens pausados (sem alface/tomate) — somem do cardápio e o servidor recusa. Para voltar, esvazie a lista: []
  const PAUSADOS = ["h1", "h5", "t1", "t2", "t3", "c1", "c2", "c3", "c7"];

  /* ---------- regras compartilhadas (site e servidor usam as mesmas) ---------- */
  const r2 = v => Math.round(v * 100) / 100;

  function distanciaKm(lat, lng) {
    const R = 6371, toRad = d => d * Math.PI / 180;
    const dLat = toRad(lat - CONFIG.loja.lat), dLng = toRad(lng - CONFIG.loja.lng);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(CONFIG.loja.lat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a)) * CONFIG.fatorRota;
  }
  function taxaPorKm(km, subtotal) {
    const faixa = CONFIG.frete.find(f => km <= f.ateKm);
    if (!faixa) return { atende: false, km: r2(km), taxa: null, max: CONFIG.frete[CONFIG.frete.length - 1].ateKm };
    const gratis = CONFIG.freteGratisAcima > 0 && subtotal >= CONFIG.freteGratisAcima;
    return { atende: true, km: r2(km), taxa: gratis ? 0 : faixa.taxa, gratis };
  }
  /* ---------- CUPOM (preço especial por item, só dentro do período) ----------
     Horário de Brasília. Para criar outro cupom, copie o bloco e troque código, datas e preços.
     Itens que não estão em "precos" ficam com o preço normal. */
  const CUPONS = {
    BRAVIO: {
      inicio: "2026-12-19T18:00:00-03:00",
      fim: "2026-12-28T06:00:00-03:00",
      texto: "20% OFF · Válido até 27/12",
      precos: {
        c1: 31.92, c2: 34.32, c3: 34.32, c4: 36.72, c5: 39.92, c6: 51.92,
        h1: 24.90, h2: 26.90, h3: 28.90, h4: 39.12,
        t1: 18.32, t2: 20.72, t3: 20.72
      }
    }
  };
  function cupomInfo(cod, t) {
    const k = String(cod || "").trim().toUpperCase();
    if (!k) return null;
    const c = CUPONS[k];
    if (!c) return { valido: false, codigo: k, erro: "Cupom não encontrado." };
    const now = t || Date.now();
    if (now < Date.parse(c.inicio)) return { valido: false, codigo: k, erro: "Este cupom ainda não começou. " + c.texto + "." };
    if (now > Date.parse(c.fim)) return { valido: false, codigo: k, erro: "Este cupom expirou. " + c.texto + "." };
    return { valido: true, codigo: k, texto: c.texto, precos: c.precos };
  }
  // primeiro cupom valendo agora (para a faixa e os preços riscados no cardápio)
  function cupomVigente(t) {
    for (const k of Object.keys(CUPONS)) { const ci = cupomInfo(k, t); if (ci && ci.valido) return ci; }
    return null;
  }

  // item do carrinho: { id, qty, sel: [[indices do grupo 0], [indices do grupo 1], ...], obs }
  function precificar(item) {
    const p = PRODUTOS.find(x => x.id === item.id);
    if (!p) throw new Error("Produto inválido: " + item.id);
    if (PAUSADOS.includes(p.id)) throw new Error(p.nome + " está indisponível no momento");
    const qty = Math.max(1, Math.min(50, parseInt(item.qty, 10) || 1));
    let extra = 0; const opts = [];
    p.op.forEach((g, gi) => {
      const idx = [...new Set((item.sel && item.sel[gi]) || [])].map(Number).filter(i => g.itens[i]);
      if (g.tipo === "um" && idx.length > 1) throw new Error("Opção inválida");
      if (g.max && idx.length > g.max) throw new Error("Opções demais em " + g.nome);
      if (g.obrig && !idx.length) throw new Error("Escolha " + g.nome);
      if (idx.length) {
        idx.forEach(i => extra += g.itens[i].p || 0);
        opts.push({ g: g.nome, v: idx.map(i => g.itens[i].n) });
      }
    });
    const cp = item.cupom ? cupomInfo(item.cupom) : null;
    const comCupom = !!(cp && cp.valido && cp.precos[p.id] != null && cp.precos[p.id] < p.preco);
    if (comCupom) opts.push({ g: "Cupom", v: [cp.codigo] });
    const unit = r2((comCupom ? cp.precos[p.id] : p.preco) + extra);
    const de = comCupom ? r2(p.preco + extra) : unit;
    return { id: p.id, nome: p.nome, img: p.img, qty, unit, total: r2(unit * qty), de: r2(de * qty), opts, obs: String(item.obs || "").slice(0, 140) };
  }

  /* ---------- horário de funcionamento ---------- */
  const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const minutos = h => { const [a, b] = String(h).split(":").map(Number); return a * 60 + (b || 0); };
  const horaTxt = h => { const [a, b] = String(h).split(":"); return a + "h" + (b && b !== "00" ? b : ""); };
  // Diz se está aberto agora (pelo horário fixo). Usa o horário de Brasília (UTC-3).
  function statusHorario(t) {
    const br = new Date((t || Date.now()) - 3 * 3600000);
    const dia = br.getUTCDay(), m = br.getUTCHours() * 60 + br.getUTCMinutes();
    const H = CONFIG.horarios || {};
    const hoje = H[dia];
    if (hoje) {
      const ab = minutos(hoje[0]), fe = minutos(hoje[1]), fim = fe <= ab ? fe + 1440 : fe;
      if (m >= ab && m < fim) return { aberto: true, fecha: hoje[1], fechaTxt: horaTxt(hoje[1]), minRestantes: fim - m };
    }
    const ontem = H[(dia + 6) % 7];
    if (ontem) {
      const ab = minutos(ontem[0]), fe = minutos(ontem[1]);
      if (fe <= ab && m < fe) return { aberto: true, fecha: ontem[1], fechaTxt: horaTxt(ontem[1]), minRestantes: fe - m };
    }
    for (let k = 0; k < 8; k++) {
      const d = (dia + k) % 7, w = H[d];
      if (!w || (k === 0 && m >= minutos(w[0]))) continue;
      return { aberto: false, abre: w[0], abreTxt: horaTxt(w[0]), diaAbre: k === 0 ? "hoje" : k === 1 ? "amanhã" : DIAS[d] };
    }
    return { aberto: false };
  }
  // Junta o horário fixo com o botão do painel (abrir/fechar na hora)
  function statusLoja(override, t) {
    const now = t || Date.now(), h = statusHorario(now);
    if (override && override.ate > now && (override.modo === "aberto" || override.modo === "fechado")) {
      return { ...h, aberto: override.modo === "aberto", manual: override.modo, ate: override.ate };
    }
    return h;
  }

  const API = { CONFIG, CATS, PRODUTOS: PRODUTOS.filter(p => !PAUSADOS.includes(p.id)), distanciaKm, taxaPorKm, precificar, cupomInfo, cupomVigente, r2, statusHorario, statusLoja };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.CATALOGO = API;
})(typeof window !== "undefined" ? window : globalThis);
