// Teste de fumaça no navegador (Chromium headless) do LaudoFlow.
// Uso: node rotina/teste_navegador.js [caminho/index.html]   (requer o módulo "playwright")
// Celular: LARGURA=390 node rotina/teste_navegador.js   (também confere rolagem horizontal; padrão 1400)
// Para cada segmento e modelo: laudo normal ("Tudo normal") e, para CADA achado do banco, laudo com
// só esse achado marcado. Confere: erros de console, marcadores vazados ({{ }} [[ ]]), "undefined"/"NaN",
// e se o achado marcado aparece no relatório. Sai com código 1 se houver problema.
const { chromium } = require("playwright");
const path = require("path");
const arq = path.resolve(process.argv[2] || "index.html");
const vaza = /\{\{|\}\}|\[\[|\]\]|undefined|NaN|\[object|\bnull\b/;
(async () => {
  const b = await chromium.launch(); const larg = +process.env.LARGURA || 1400; const p = await b.newPage({ viewport: { width: larg, height: larg < 800 ? 800 : 900 } });
  const consErr = []; let prob = 0, nAchados = 0, nLaudos = 0;
  p.on("console", m => { if (m.type() === "error") consErr.push(m.text()); });
  p.on("pageerror", e => consErr.push(String(e)));
  const bad = (...a) => { prob++; console.log("PROBLEMA", ...a); };
  await p.goto("file://" + arq);
  const segs = await p.$$eval("#seg option", o => o.map(x => [x.value, x.textContent]));
  for (const [sv, sn] of segs) {
    await p.selectOption("#seg", sv);
    const mods = (await p.isVisible("#mod")) ? await p.$$eval("#mod option", o => o.map(x => x.value)) : [];
    for (const mv of (mods.length ? mods : [null])) {
      if (mv !== null) await p.selectOption("#mod", mv);
      await p.click("#reset");
      let rel = await p.$eval("#oRel", e => e.innerText), imp = await p.$eval("#oImp", e => e.innerText);
      nLaudos++;
      if (vaza.test(rel + imp)) bad("normal", sn, mv, (rel + imp).match(vaza)[0]);
      if (rel.trim().length < 50) bad("laudo normal vazio", sn, mv);
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) bad("rolagem horizontal", sn, mv, larg + " px");
      const nRows = (await p.$$("#itens .row")).length;
      for (let r = 0; r < nRows; r++) {
        await p.click("#reset");                                     // estado limpo: tudo normal
        await (await (await p.$$("#itens .row"))[r].$("label.toggle")).click();   // desliga "Normal" -> abre o banco
        const n = (await (await p.$$("#itens .row"))[r].$$("li.find")).length;
        for (let i = 0; i < n; i++) {
          const li = (await (await p.$$("#itens .row"))[r].$$("li.find"))[i];
          const cb = await li.$("input"); const nome = await cb.getAttribute("aria-label");
          const bruto = (await li.$eval(".txt span", e => e.textContent)).replace(/\s+/g, " ").replace(/\[\[|\]\]/g, "");
          const txt = bruto.split(/\{\{[^}]*\}\}|…|\.{3,}/).sort((a, b) => b.length - a.length)[0].trim().slice(0, 18);   // maior trecho sem marcadores
          await cb.click();
          nAchados++; nLaudos++;
          rel = await p.$eval("#oRel", e => e.innerText); imp = await p.$eval("#oImp", e => e.innerText);
          if (vaza.test(rel + imp)) bad("vazamento", sn, mv, "item " + (r + 1), nome, (rel + imp).match(vaza)[0]);
          if (txt && !rel.replace(/\s+/g, " ").includes(txt)) bad("achado ausente do relatório", sn, mv, "item " + (r + 1), nome);
          await (await (await (await p.$$("#itens .row"))[r].$$("li.find"))[i].$("input")).click();   // desmarca
        }
      }
      // "Outros achados" (grupos sem item de rotina, caixa #extras): um laudo por achado
      await p.click("#reset");
      const nomesExtra = await p.$$eval("#extras input[type=checkbox]", l => l.map(x => x.getAttribute("aria-label")));
      for (const nome of nomesExtra) {
        await p.click("#reset");
        const cb = await p.$(`#extras input[type=checkbox][aria-label="${nome.replace(/"/g, '\\"')}"]`);
        if (!cb) { bad("extra não encontrado", sn, mv, nome); continue; }
        await cb.click(); nAchados++; nLaudos++;
        rel = await p.$eval("#oRel", e => e.innerText); imp = await p.$eval("#oImp", e => e.innerText);
        if (vaza.test(rel + imp)) bad("vazamento (extra)", sn, mv, nome, (rel + imp).match(vaza)[0]);
        if (!imp.trim()) bad("impressão vazia (extra)", sn, mv, nome);
      }
    }
  }
  if (consErr.length) { prob++; console.log("ERROS DE CONSOLE:", [...new Set(consErr)].slice(0, 5)); }
  console.log(prob ? prob + " problema(s)" : `OK — ${nLaudos} laudos gerados (${nAchados} achados testados), 0 erros de console`);
  await b.close(); process.exit(prob ? 1 : 0);
})();
