# Registro de execuções

## 16/10/2026 (sexta — funcionalidades)
- Auditoria do app → `docs/MAPA_DO_APP.md` (13 segmentos, 39 catálogos, lacunas observadas).
- Novo campo **Comparação com exame anterior** (data, modalidade, frases rápidas, texto livre); aparece na folha, entre o relatório e a impressão, só se preenchido.
- Correção de usabilidade: nome do paciente, data e solicitante agora persistem ao trocar de segmento/modelo (antes zeravam). Continua só em memória.
- Testes (Chromium headless/Playwright): laudo normal e alterado nos 13 segmentos, troca de segmento, comparação preenchida/vazia, saída de impressão (PDF) — 0 erros de console.
- Fontes: nenhum conteúdo clínico novo (apenas funcionalidade). Frases rápidas de comparação são redação genérica; ver PENDENTE_REVISAO.

## 17/10/2026 (sábado — revisão)
- Revisão de ortografia/terminologia nos ~1.780 textos do app: `hipoecóica`→`hipoecoica` (Neuroma de Morton), `estilóide`→`estiloide` (punho), `ruptura`→`rotura` (manguito normal; padrão do app), `bicipito-radial`→`bicipitorradial` (cotovelo).
- Auditoria dos valores de referência embutidos (6 limiares) com PubMed → `docs/REFERENCIAS.md`. WFR 1,4 e fáscia plantar 4 mm confirmados; nervo mediano/ulnar são aproximados (variam por estudo); limiar de 2 mm do quadril sem fonte em adultos → marcado **[verificar]** no app e listado em PENDENTE_REVISAO.
- Testes (Chromium headless/Playwright): 16 combinações segmento/modelo, laudo normal e alterado (1º achado de cada item, com medidas) — 0 erros de console; `[verificar]` aparece só no quadril com medidas.
- Fontes: PMIDs 18387336, 8816554, 38965008, 22806381, 41342790, 38902998, 42117691, 10739295, 9646791.

## 18/10/2026 (domingo — decisões do Dr. Ian)
- Quadril: removido o limiar "assimetria superior a 2 mm" (e o [verificar]). Mantidos: mediano 10 mm², fáscia plantar 4 mm, razão punho/antebraço 1,4.
- Joelho: novo item 9 "Tendão do bíceps femoral" (frase normal + achados "lesão na inserção fibular (avulsão)" e "bursite colateral lateral–bíceps femoral"); impressões e dx correspondentes. Fontes: PMIDs 37663094, 35925385, 26064740, 18394503 (ver REFERENCIAS). Tendinopatia/rotura parcial/bursite calcária ficaram em PENDENTE_REVISAO por falta de fonte ultrassonográfica.
- Removida a cópia antiga duplicada em `laudos-usg-musculoesqueletico/`.
- Testes (Chromium headless): 16 combinações segmento/modelo, normal e alterado, e joelho com ambos os achados novos e medidas — 0 erros de console.

## 18/10/2026 (pedido do Dr. Ian — moldes de cabeçalho)
- Novo seletor **Cabeçalho** (registro `TIMBRADOS` no index.html): "Particular" (molde anterior, inalterado) e "CREB Tatuapé" (novo; sem item Atendimento; rodapé com endereço/telefone do Tatuapé; sem marca d'água). Campo "Nascimento" só no molde CREB. Preferência do molde guardada em localStorage (apenas o id). Guia de uso: `docs/MODELOS_DE_CABECALHO.md`.
- Logo do CREB extraído do papel timbrado fornecido (apenas o logotipo; nenhum dado de paciente foi copiado).
- Testes (Chromium headless): 16 combinações segmento/modelo nos dois moldes, normal e alterado, e PDF de impressão — 0 erros de console.
- 18/10/2026 (ajuste): molde CREB Tatuapé — removida a data de nascimento (no lugar entrou a Data de emissão, que saiu do topo); endereço/telefone centralizados no rodapé; legenda do logo agora com "Botafogo" (nome da rede).

## 18/10/2026 (pedido do Dr. Ian — LaudoFlow e ajustes de impressão)
- App renomeado para **LaudoFlow** (título, barra, README); logo (wordmark) na barra e ícone como favicon; paleta e estilo flat aplicados à interface (sem sombras) — ver `docs/IDENTIDADE_VISUAL.md`.
- **Impressão**: novo seletor de recomendações (correlacionar com dados clínicos / complementar com tomografia / correlacionar com ressonância / complementar com radiografia), redação fornecida pelo Dr. Ian; saem ao final da Impressão. "Tudo normal" limpa a seleção.
- **Comparação com exame anterior** passou a ficar depois da Impressão (painel e folha).
- **Cabeçalho** fica junto dos botões Tudo normal e Imprimir/PDF na barra superior.
- Testes (Chromium headless): 16 combinações segmento/modelo nos dois moldes, normal e alterado, recomendações marcadas, PDF — 0 erros de console.

## 19/10/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Ombro: novo achado **Cisto paralabral posterior** (com medida opcional e recomendação de RM; dx incluído).
- Cotovelo: novos achados **Rotura parcial do tríceps distal**, **Rotura completa do tríceps distal** (retração opcional) e **Tríceps em ressalto (dinâmico)**, com dx.
- Fontes: PMIDs 39439307, 41552105, 28660143, 39612282 (aplicadas); 30987955 (lida, não aplicada). Ver REFERENCIAS e PENDENTE_REVISAO.
- Testes (Chromium headless): 13 segmentos em laudo normal; Ombro e Cotovelo com todos os achados marcados e medidas ligadas — 0 erros de console; novos achados aparecem no relatório e na impressão.

## 19/10/2026 (segunda — 2º ciclo, conteúdo clínico: cotovelo)
- Cotovelo: novos achados **Lesão do ligamento colateral lateral** e **Frouxidão ulnoumeral ao estresse posterolateral (dinâmico)**, com dx; medidas opcionais, sem limiar numérico.
- Fontes: PMIDs 27317917, 42007425, 41067537, 36124539 (ver REFERENCIAS e PENDENTE_REVISAO). PubMed limitou o acesso (HTTP 429) na busca de um PMID adicional.
- Testes (Chromium headless): cotovelo com os dois novos achados marcados e medidas preenchidas (relatório e impressão); Ombro em laudo normal — 0 erros de console.

## 20/10/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Punho: novos achados **Neuropatia do ramo superficial do radial (Wartenberg)** e **Neuroma do ramo superficial do radial** (Item 5, compartimentos extensores), com dx; medida opcional sem limiar numérico.
- Quadril: novos achados **Rotura do reto femoral proximal** e **Tendinite calcária do reto femoral** (face anterior), com dx e medidas opcionais.
- Fontes: PMIDs 37296780 (texto completo lido), 28857221, 26956398 (resumos); 7573663 (contexto anatômico, não aplicado). Ver REFERENCIAS e PENDENTE_REVISAO.
- Testes (Chromium headless): Punho (modelos A e B) e Quadril em laudo normal e alterado, com os novos achados marcados e medidas ligadas (relatório e impressão) — 0 erros de console.

## 23/10/2026 (sexta — funcionalidades)
- **Busca rápida** no console: filtra frases normais e achados do banco do segmento atual (sem diferenciar acentos/maiúsculas), destaca o trecho, mostra contador de resultados (leitor de tela via aria-live). Atalhos: `/` ou Ctrl/Cmd+K focam a busca; Esc limpa. A busca não altera o laudo; itens ocultos pelo filtro continuam valendo.
- **Celular/tablet**: corrigido estouro horizontal da página em telas estreitas (coluna do grid com `minmax(0,1fr)`); barra superior em grade de 2 colunas e não fixa no celular; linhas do console reorganizadas; alvos de toque maiores (`pointer:coarse`); folha A4 deixa de ser fixa em telas <1180 px.
- **Acessibilidade**: rótulos (`aria-label`) nos checkboxes de achados e nas frases editáveis; campo de busca com rótulo para leitor de tela.
- Testes (Chromium headless/Playwright, 1400 px e 390 px): 13 segmentos/modelos em laudo normal e alterado, busca com e sem resultado, acentos, atalho e Esc — 0 erros de console; sem rolagem horizontal em 390 px.
- Fontes: nenhum conteúdo clínico novo (apenas funcionalidade).

## 24/10/2026 (sábado — revisão)
- Fila de push: patch 001 (23/10, busca/celular) aplicado sobre a main antes do trabalho de hoje.
- Revisão de terminologia/ortografia nos 1.820 textos: nenhuma divergência nova (padrão "rotura", "hipoecoico", "bicipitorradial", hifenização de "ântero-posterior", "pré-patelar", "intra/extra-articular" consistentes). Sem alteração de conteúdo clínico.
- Novo `rotina/verificar_integridade.js`: confere marcadores `{{...}}` x catálogos (39, todos usados), colchetes/chaves balanceados, achados sem texto, nomes duplicados e grafias antigas. Resultado: OK.
- PENDENTE_REVISAO revisado: os 8 achados sem `dx` são complementos/sinais (Hiperemia intraneural, Sinal do entalhe, Relação punho/antebraço, Estudo venoso normal, Mãos sem alterações) — coerente com serem complementares; aguarda confirmação do Dr. Ian.
- Testes (Chromium headless): 13 segmentos, laudo normal e alterado (1º achado), busca digitada/limpa — 0 erros de console.
- Fontes: nenhum conteúdo clínico novo.

## 25/10/2026 (domingo — busca de evidências)
- Fila de push: patches 001 (23/10) e 002 (24/10) aplicados sobre a main (c6c4b31) com `git am`; integridade OK.
- PubMed: busca de CSA do ramo sensitivo radial superficial (texto completo de Bae 2021, PMID 33950986, lido), LCL lateral do cotovelo (US), bíceps femoral distal e avulsão da EIAI/reto femoral. Só a primeira rendeu valor de referência utilizável; as demais não têm fonte ultrassonográfica adequada.
- Nenhuma alteração no app (domingo = proposta; sem aplicar sem decisão). Registrado em REFERENCIAS e PENDENTE_REVISAO; backlog atualizado.
- Testes: `verificar_integridade.js` OK; Chromium headless — 13 segmentos, laudo normal e alterado, 0 erros de console.

## 26/10/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: patches 001 (23/10), 002 (24/10) e 003 (25/10) aplicados sobre a main (c6c4b31) com `git am`; integridade OK (13 segmentos, 39 catálogos).
- Busca (Consensus/PubMed) sobre roturas do subescapular à US: fontes com resumos lidos, mas sem texto completo (PMC bloqueado) e sem PMIDs confirmados → nenhum conteúdo clínico inserido no app; proposta em PENDENTE_REVISAO e referências em REFERENCIAS (marcadas "a confirmar").
- Nenhuma alteração em `index.html`. Testes: `verificar_integridade.js` OK; abertura em Chromium headless sem erros de console.

## 27/10/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Fila de push: os 4 patches pendentes (001–004) já estavam contidos na main (e81c624, push de 26/10); nada a reaplicar. Fila do Projeto zerada.
- Quadril: novo achado **Aumento do músculo piriforme** (face posterior), com dx e medida opcional, sem limiar numérico. Fonte: Zhang 2019, Muscle Nerve, PMID 30663080 (texto completo lido).
- Punho (FCU no pisiforme) e quadril (impacto isquiofemoral): fontes encontradas, mas sem PMID/texto completo → não inseridos; propostas em PENDENTE_REVISAO e referências em REFERENCIAS ("a confirmar").
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless — Quadril com o novo achado marcado (aparece no relatório e na Impressão), varredura dos 13 segmentos — 0 erros de console.

## 28/10/2026 (quarta — conteúdo clínico: joelho, perna/panturrilha, tornozelo/pé)
- Fila de push: o patch 001 (piriforme, 27/10) já estava contido na main (commits 2f7b627/e28e83e); nada a reaplicar. Fila do Projeto zerada.
- Busca: ligamento popliteofibular/canto posterolateral (Pękala 2022, PMID 34146118) e tenossinovite do FLH (Lee 2013; Mikkelsen 2023). Nenhuma fonte com critérios patológicos confirmados (PMIDs ausentes / sem cortes validados) → nenhum conteúdo clínico inserido no app; propostas em PENDENTE_REVISAO e referências em REFERENCIAS.
- Nenhuma alteração em `index.html`. Testes: `verificar_integridade.js` OK; Chromium headless sem erros de console.

## 29/10/2026 (quinta — rotinas de exame)
- Fila de push: patch 001 (28/10, só documentação) reaplicado sobre a main (e28e83e) com `git am`.
- Novo **Lembrete técnico do exame** (painel recolhível no console, não vai ao laudo nem à impressão): sequência fixa de varredura, anisotropia, padronização da angulação ao medir/comparar, manobras dinâmicas. Fontes: Martinoli 2010 (ESSR, DOI 10.1007/s13244-010-0032-9, texto não lido), Jacobson 2011 (DOI 10.1148/radiol.11101082), Pirri 2025, Ricci 2021 (resumos).
- Checklist por segmento NÃO feito: sem texto completo de protocolo → PENDENTE_REVISAO.
- Testes: `verificar_integridade.js` OK; Chromium headless 1400 e 390 px, 13 segmentos com 1º item alterado, painel aberto — 0 erros de console, sem rolagem horizontal.

## 30/10/2026 (sexta — funcionalidades)
- Fila de push: patches 001 (28/10) e 002 (29/10) reaplicados sobre a main (e28e83e) com `git am`; integridade OK (13 segmentos, 39 catálogos).
- Novo botão **Copiar texto** (barra superior): copia o laudo em texto simples (título, identificação, relatório, observação, comparação e impressão) para colar em prontuário/RIS; usa a área de transferência local do navegador (com alternativa `execCommand`) — nenhum dado é enviado a servidores. Aviso por leitor de tela (`aria-live`).
- Novo botão **Novo paciente**: limpa paciente, datas e solicitante sem apagar o laudo em edição (boa prática de privacidade entre exames).
- Testes (Chromium headless/Playwright, 1400 e 390 px): 13 segmentos em laudo normal e alterado (1º achado marcado + comparação), cópia verificada lendo a área de transferência, Novo paciente — 0 erros de console, sem rolagem horizontal.
- Fontes: nenhum conteúdo clínico novo (apenas funcionalidade).

## 30/10/2026 (sexta — 2º ciclo, funcionalidades)
- Fila de push: os patches 001–003 (28–30/10) já estavam contidos na main (push de 30/10, 7265fab); nada a reaplicar. Fila do Projeto zerada.
- Novo botão **Baixar Word** (barra superior): baixa o laudo (cabeçalho do serviço, identificação, relatório, impressão, comparação, assinatura) como `.doc` em HTML aceito pelo Word, gerado no navegador (Blob local); sem a marca d'água; nome do arquivo derivado do paciente (sem acentos). Nenhum dado sai do computador. Aparência no Word ainda a validar pelo Dr. Ian.
- Testes (Chromium headless/Playwright): 13 segmentos × 2 cabeçalhos × laudo normal/alterado = 52 downloads, conteúdo conferido (paciente, título, sem marca d'água) — 0 erros de console; `verificar_integridade.js` OK.
- Fontes: nenhum conteúdo clínico novo (apenas funcionalidade).
- Atalhos de teclado na barra: **Alt+Shift+C** (Copiar texto), **Alt+Shift+W** (Baixar Word) e **Alt+Shift+N** (Novo paciente), com dica no botão e `aria-keyshortcuts`. Funcionam também com o foco em campos de texto; não interferem na busca (`/`, Ctrl/Cmd+K).
- Testes (Chromium headless/Playwright, 1400 e 390 px): 13 segmentos com Baixar Word por atalho (nome do arquivo sem acentos), cópia e Novo paciente por atalho — 0 erros de console, sem rolagem horizontal. Obs.: o Chromium limita downloads automáticos em sequência rápida (artefato do teste; usar ~0,7 s entre eles).

## 31/10/2026 (sábado — revisão)
- Fila de push: patches 001 (Baixar Word) e 002 (atalhos), de 30/10, já estavam contidos na main (d332cbc); nada a reaplicar. Fila do Projeto zerada.
- Revisão de terminologia: padronizado "hipoecogênico/a" (3 ocorrências de "hipoecoico/a"). Demais termos conferidos sem divergência. PENDENTE_REVISAO revisado: nenhum item resolvido sem decisão do Dr. Ian.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless carrega sem erros de console. Fontes: nenhum conteúdo clínico novo.
- 2º ciclo de 31/10 (sábado): patch 001 (31/10) reaplicado sobre a main (d332cbc) com `git am`. Conferência extra de consistência: "hiperecogênico", "hipoecogênico", "isoecogênico" padronizados; "anecoico/a" (34) mantido por ser forma corrente (variante "anecogênico" aceita, sem ocorrências); "rotura" (126, sem "ruptura"), "supraespinal/infraespinal" e "subescapular" sem divergência. `verificar_integridade.js` OK; Chromium headless carrega sem erros de console. Sem conteúdo clínico novo.

## 01/11/2026 (domingo — busca de evidências)
- Fila de push: patch 001 (31/10) aplicado com `git am` sobre a main (d332cbc); patch 002 (só documentação) reaplicado manualmente (mesmo conteúdo).
- Busca: CSA do nervo ulnar no cotovelo (meta-análises) e espaço isquiofemoral à US. PMC bloqueado para leitura; nenhum valor lido/confirmado → nenhuma alteração em `index.html`. Candidatas registradas em REFERENCIAS ("a confirmar") e pedido de PDFs em PENDENTE_REVISAO.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless carrega sem erros de console.

## 02/11/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: patch 001 (31/10) aplicado com `git am`; patches 002 e 003 (só documentação) reaplicados manualmente (mesmo conteúdo) sobre a main (d332cbc).
- Busca: acurácia da US no subescapular (Zhu 2021; Narasimhan 2016; Saremi 2023; Toprak 2020; Koluman 2026 — resumos lidos). Sem critérios descritivos e sem PMIDs confirmados → nenhuma alteração em `index.html`; evidência registrada em REFERENCIAS e decisão pendente em PENDENTE_REVISAO. Busca do nervo interósseo posterior bloqueada por limite de requisições.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless carrega sem erros de console. Nenhuma alteração em `index.html`.

## 03/11/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Fila de push: os patches 001–004 (31/10–02/11) já estavam contidos na main (4a95dee); nada a reaplicar. Fila do Projeto zerada.
- Busca (FCU/pisiforme: Wick 2011; Ahuja 2021): apenas resultados genéricos, sem PMID/texto completo confirmados; PubMed (E-utilities) bloqueado para leitura automática → nenhum conteúdo clínico inserido. Nenhuma alteração em `index.html`.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos).

## 04/11/2026 (quarta — conteúdo clínico: joelho, perna/panturrilha, tornozelo/pé)
- Fila de push: patch 001 (03/11, só documentação) reaplicado manualmente (mesmo conteúdo) sobre a main (4a95dee).
- Novo achado **Coleção interaponeurótica gastrocnêmio-sóleo** (Perna e Panturrilha, Item 2, com `dx`; sem limiar numérico). Fonte: Delgado 2002 (Radiology, PMID 12091669; resumo lido). Kwak 2006 e Flecca 2007 (resumos) só como contexto — espessuras não inseridas.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px, Perna e Panturrilha com "Tudo normal" e com o achado marcado — texto e impressão aparecem, 0 erros de console, sem rolagem horizontal.

## 05/11/2026 (quinta — rotinas de exame)
- Fila de push: patches 001 (03/11) e 002 (04/11) aplicados com `git am` sobre a main (4a95dee).
- Lembrete técnico: 2 itens novos (posicionamento do ombro; posicionamento do joelho/estresse em valgo) a partir dos PDFs ESSR de ombro e joelho (lidos). Fonte em REFERENCIAS; citação oficial a verificar.
- Testes: `verificar_integridade.js` OK; Chromium headless — lembrete aberto com os novos itens, 0 erros de console.

## 06/11/2026 (sexta — funcionalidades)
- Fila de push: patches 001–003 (03–05/11) já estavam contidos na main (5f78aec); nada a reaplicar. Fila do Projeto zerada.
- Novo **aviso de conferência ao emitir**: ao usar Imprimir / PDF, Copiar texto ou Baixar Word com paciente e/ou data vazios, aparece um aviso amarelo na barra (8 s) e é anunciado por leitor de tela; não bloqueia a ação. Nenhum dado sai do navegador.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px, 13 segmentos — aviso aparece com campos vazios e some com preenchidos; 0 erros de console, sem rolagem horizontal.
- Fontes: nenhum conteúdo clínico novo (apenas funcionalidade).

## 07/11/2026 (sábado — revisão)
- Fila de push: patch 001 (06/11, aviso ao emitir) aplicado com `git am` sobre a main (5f78aec).
- Revisão de terminologia/ortografia no `index.html`: "hipoecogênico/hiperecogênico", "anecoico", "tendão calcâneo", "rotura", "tendinopatia" consistentes; sem "ruptura", sem palavras repetidas indevidas; "Tendinite calcária" mantida (termo corrente). Nenhuma divergência a corrigir.
- PENDENTE_REVISAO revisado: nenhum item resolvido sem decisão do Dr. Ian.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless — aviso ao emitir aparece, 0 erros de console. Nenhuma alteração em `index.html`; fontes: nenhum conteúdo clínico novo.

## 08/11/2026 (domingo — busca de evidências)
- Fila de push: patches 001 (06/11) e 002 (07/11) aplicados (001 com `git am`; documentação do 002 reaplicada manualmente, mesmo conteúdo) sobre a main (5f78aec).
- Busca: CSA do nervo ulnar no cotovelo (Chang 2017; Fisse 2021 + errata 2024; Boers 2022; Prasetyo 2021; Luetmer 2026 — resumos lidos). O corte de 10 mm² do app é coerente com a meta-análise; PMIDs a confirmar → nenhuma alteração em `index.html`. Registrado em REFERENCIAS e PENDENTE_REVISAO. Busca do espaço isquiofemoral barrada por limite de requisições.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless carrega, aviso ao emitir aparece, 0 erros de console. Nenhuma alteração em `index.html` hoje.

## 09/11/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: patches 001–003 (06–08/11) aplicados sobre a main (5f78aec); o 003 foi reaplicado manualmente (mesmo conteúdo). Último push: até 05/11/2026.
- Cotovelo: novo grupo **Nervo interósseo posterior / músculo supinador (túnel radial)** em "Outros achados", com 3 achados (neuropatia compressiva do NIP, gânglio compressivo, atrofia por desnervação do supinador/extensores). Medida opcional do diâmetro AP com comparação contralateral; sem limiar numérico.
- Fontes (texto completo lido): Kim 2017 (PMID 28494524), Dietz 2016 (PMID 26201950). Ver REFERENCIAS e PENDENTE_REVISAO. Busca sobre nervo supraescapular (ombro): PubMed/PMC bloqueados por captcha, nada lido → nada inserido.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — laudo normal e Cotovelo com os 3 achados marcados (relatório e impressão), 0 erros de console, sem rolagem horizontal.

## 10/11/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Fila de push: patches 001–004 (06–09/11) reaplicados sobre a main (5f78aec); o último push foi até 05/11/2026. A reconstrução dos patches 001–003 gerou a mesma árvore (hash do `index.html` idêntico ao dos patches).
- Novo achado **Espaço isquiofemoral reduzido** (Quadril, face posterior, "Outros achados", com `dx`; medida em branco, sem limiar diagnóstico). Fonte: Wu 2022 (Diagnostics, PMID 36611431; texto completo lido via PMC9818255). Cortes numéricos (RM 15/10 mm; US 2,14 cm) não inseridos [verificar].
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — Quadril normal e com o achado marcado (texto e impressão), 0 erros de console, sem rolagem horizontal.

## 11/11/2026 (quarta — conteúdo clínico: joelho, perna/panturrilha, tornozelo/pé)
- Fila de push: os 5 patches (06–10/11) já estavam contidos na main (4a96a32; o patch 005 reverte limpo sobre a main). Nada a reaplicar; fila do Projeto zerada. Último push: 10/11/2026.
- Novo achado **Tendinopatia calcária do poplíteo** (Joelho, grupo "Tendão poplíteo (canto posterolateral)", "Outros achados", com `dx` e impressão; medida opcional, sem limiar). Fonte: Doucet 2017 (Skeletal Radiol, PMID 28303297; relato de caso, resumo lido) — evidência fraca, marcado para validação do Dr. Ian.
- Não inserido: tendão plantar e variantes anatômicas (sem critérios US descritivos).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — Joelho com o achado marcado (texto e impressão), 0 erros de console, sem rolagem horizontal.

## 12/11/2026 (quinta — rotinas de exame)
- Fila de push: patch 001 (11/11, poplíteo) aplicado com `git am` sobre a main (4a96a32). Último push: até 10/11/2026.
- Lembrete técnico: 2 itens novos do cotovelo (posicionamento anterior/posterior; nervo ulnar dinâmico em flexão com mínima pressão e estresse em valgo do LCU), a partir do PDF ESSR do cotovelo (lido). Fonte em REFERENCIAS; citação oficial a verificar. ESSR de punho/mão não acessível (erro) — nada inserido.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px, Cotovelo — lembrete exibe os itens, relatório gera, 0 erros de console, sem rolagem horizontal.

## 13/11/2026 (sexta — funcionalidades)
- Fila de push: patches 001 (11/11) e 002 (12/11) aplicados sobre a main (4a96a32); o 002 foi reaplicado manualmente (mesmo conteúdo). Último push: 10/11/2026.
- Novo atalho **Alt+Shift+P** (Imprimir / PDF), com `aria-keyshortcuts` e dica no botão. Sem conteúdo clínico novo.
- Lateralidade "bilateral" avaliada e não implementada: o laudo tem um único conjunto de achados; título bilateral seria ambíguo (ver BACKLOG).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless — atalho dispara a impressão (1 chamada), 0 erros de console.

## 14/11/2026 (sábado — revisão)
- Fila de push: os 3 patches (11–13/11) já estavam contidos na main (8a3ebdc, push de 13/11/2026); nada a reaplicar; fila do Projeto zerada. Último push: 13/11/2026.
- Revisão de terminologia no `index.html`: uma divergência corrigida — "hipoecoico" → "hipoecogênico" no achado "Neuropatia compressiva do nervo interósseo posterior" (Cotovelo), igual aos demais 36 usos. "Rotura/rotura parcial", "tendão calcâneo", "anecoico/hiperecogênico/heterogêneo" seguem consistentes; sem "ruptura".
- PENDENTE_REVISAO revisado: nenhum item resolvido sem decisão do Dr. Ian (ulnar, subescapular, FCU/pisiforme, bilateral, impressão em papel A4).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — Cotovelo com o achado marcado (texto aparece), 0 erros de console, sem rolagem horizontal.
- Fontes: nenhum conteúdo clínico novo.

## 15/11/2026 (domingo — busca de evidências)
- Fila de push: patch 001 (14/11, terminologia) aplicado com `git am` sobre a main (8a3ebdc). Último push: 13/11/2026.
- Busca no PubMed (subescapular; nervo supraescapular/cisto espinoglenoidal): apenas resumos lidos; evidência fraca ou sem critérios US → nada inserido em `index.html`. Registrado em REFERENCIAS e PENDENTE_REVISAO.
- Testes: `verificar_integridade.js` e carga do HTML : integridade OK (13 segmentos, 39 catálogos); Chromium headless carrega com 0 erros de console; sem alteração de código hoje.

## 16/11/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: patches 001 (14/11, terminologia) e 002 (15/11, evidências) aplicados sobre a main (8a3ebdc); o 002 foi reaplicado manualmente (mesmo conteúdo). Último push: 13/11/2026.
- Cotovelo: novo achado **Músculo ancôneo epitroclear (variante anatômica)** no grupo "Nervo ulnar", com `dx` e medida opcional do nervo; redação descritiva, sem limiar numérico. Fontes (resumos lidos): Duran 2022 (PMID 36151223), Debras 2024 (PMID 39617122), Mezian 2021 (PMID 34054704), Gao 2021 (PMID 33749099), Cammarata 2019 (PMID 31140982). Ver REFERENCIAS e PENDENTE_REVISAO.
- Ombro: busca sobre fases da tendinite calcária/ruptura para a bursa sem resultado útil; nada inserido (backlog).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — Cotovelo normal e com o achado marcado (texto e impressão), 0 erros de console, sem rolagem horizontal.

## 17/11/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Fila de push: os 3 patches (14–16/11) já estavam contidos na main (1df5d4b, push de 16/11/2026); nada a reaplicar; fila do Projeto zerada. Último push: 16/11/2026.
- Punho: novo achado **Tendinite calcária do flexor ulnar do carpo (pisiforme)** (Modelo B, complemento dos flexores, com `dx`; medida e hiperemia opcionais, sem limiar). Fontes (resumos lidos): Ahuja 2021 (PMID 34790305), Knobloch 2007 (PMID 17496066). Evidência fraca (séries/relatos pequenos). Ver REFERENCIAS e PENDENTE_REVISAO.
- Buscas sem resultado útil hoje: De Quervain/síndrome da intersecção (US) e tendinopatia proximal dos isquiotibiais (acurácia US) — nada inserido.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 px — Punho (Modelo B) normal e com o achado marcado (texto e impressão), 0 erros de console.

## 18/11/2026 (quarta — conteúdo clínico: joelho, perna/panturrilha, tornozelo/pé)
- Fila de push: patch 001 (17/11, FCU calcário) aplicado com `git am` sobre a main (1df5d4b). Último push: 16/11/2026.
- Joelho: novo achado **Tendinopatia do semimembranoso / semitendinoso distal** (grupo "Tendões isquiotibiais mediais distais", "Outros achados", com `dx`; medida de espessura opcional, sem limiar). Fontes (resumos lidos): Mohammed 2025 (PMID 41018840), Melton 2016 (PMID 28040320, contexto). Ver REFERENCIAS e PENDENTE_REVISAO.
- Não inserido: cisto ganglionar tibiofibular proximal (sem critérios US nas fontes); tenossinovite do FLH (PMID de Lee 2013 não localizado).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — Joelho normal e com o achado marcado (texto e impressão diagnóstica), 0 erros de console, sem rolagem horizontal.

## 19/11/2026 (quinta — rotinas de exame)
- Fila de push: patches 001 (17/11) e 002 (18/11) aplicados com `git am` sobre a main (1df5d4b). Último push: 16/11/2026.
- Lembrete técnico: três itens novos — posicionamento e dinâmica do **punho**, **quadril** e **tornozelo** (ESSR, PDFs wrist/hip/ankle lidos). Redação conservadora, só o que consta nos PDFs (sem manobra dinâmica para o quadril, pois o documento não traz).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — lembrete exibe os 3 itens, 0 erros de console, sem rolagem horizontal. Nenhum achado/laudo alterado (mudança só no lembrete).
- Fontes: ESSR Technical Guidelines (Wrist, Hip, Ankle). Ver REFERENCIAS e PENDENTE_REVISAO.

## 20/11/2026 (sexta — funcionalidades)
- Fila de push: os 3 patches (17–19/11) já estavam contidos na main (f6c0fd0, push até 19/11/2026); nada a reaplicar; fila do Projeto zerada. Último push: 19/11/2026.
- Nova função **Desfazer "Tudo normal"** (botão + Alt+Shift+Z, `aria-keyshortcuts`, aviso para leitor de tela): "Tudo normal" apagava todas as seleções do modelo sem volta; agora guarda uma cópia só em memória e restaura. A cópia é descartada em qualquer outra alteração ou troca de segmento/modelo. Sem conteúdo clínico novo.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — em 3 segmentos: marcar achado → Tudo normal → Desfazer restaura o laudo idêntico; botão some ao trocar de segmento; 0 erros de console, layout do celular sem rolagem horizontal.
- Fontes: nenhuma (funcionalidade).

## 21/11/2026 (sábado — revisão)
- Fila de push: patch 001 (20/11, Desfazer "Tudo normal") reaplicado manualmente sobre a main (f6c0fd0; mesmo conteúdo, mesmos 2 commits lógicos). Último push: 19/11/2026.
- Revisão de terminologia/ortografia no `index.html` (1518 textos de achados/frases): sem "ruptura", sem palavras duplicadas, sem pontuação estranha (além dos campos "....." de medida), grafia de "hipoecogênico/hiperecogênico/isoecogênico" consistente. Observação: "anecoico/anecoica" (33 usos) convive com o padrão "-ecogênico" das demais; é grafia usual e foi mantida — decidir com o Dr. Ian se prefere "anecogênico".
- PENDENTE_REVISAO revisado: nenhum item resolvido sem decisão do Dr. Ian (ulnar, subescapular, FCU/pisiforme, bilateral, A4, citações ESSR, calcário do poplíteo, isquiotibiais mediais, ancôneo epitroclear).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — marcar achado → Tudo normal → Desfazer restaura o laudo idêntico, 0 erros de console, sem rolagem horizontal. Nenhuma alteração de código hoje.
- Fontes: nenhum conteúdo clínico novo.

## 22/11/2026 (domingo — busca de evidências)
- Fila de push: patches 001 (20/11) e 002 (21/11) reaplicados manualmente sobre a main (f6c0fd0; mesmo conteúdo, 3 commits). Último push: 19/11/2026.
- Busca no PubMed (tendinite calcária do ombro; cisto tibiofibular proximal): só resumos lidos; Farin 1995 (PMID 7707483) e Chiou 2010 (PMID 20032222) dão base para descritor de morfologia, mas não para fases. Nada inserido em `index.html`; propostas em PENDENTE_REVISAO e REFERENCIAS.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 px — marcar achado → Tudo normal → Desfazer restaura relatório e impressão idênticos, 0 erros de console. Nenhuma alteração de código hoje.

## 23/11/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: os 3 patches do Projeto (001–003, 20–22/11) já estavam contidos na main (33ed844); nada a reaplicar; fila zerada. Último push: ~22/11/2026.
- Busca no PubMed (plica posterolateral do cotovelo; bíceps longo/ombro): só resumos. Critérios de plica existem apenas para RM (Kholinne 2021, PMID 33038495; Choi 2017, PMID 28622337); sem critério de US → nada inserido em `index.html`. Proposta em PENDENTE_REVISAO; fontes em REFERENCIAS.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); sem alteração de código.

## 24/11/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Fila de push: patch 001 (23/11, plica do cotovelo) aplicado com `git am` sobre a main (33ed844). Último push: ~22/11/2026.
- Punho (Modelo B): novo achado **Tendinopatia / tenossinovite do extensor ulnar do carpo** no grupo "Item 5 — Compartimentos extensores", com `dx`; espessura, líquido na bainha e hiperemia opcionais, sem limiar numérico. Fontes (resumos lidos): Garcia-Elias 2015 (PMID 26344160), Marth 2025 (PMID 39933717), Thirumavalavan 2023 (PMID 37226412). Ver REFERENCIAS e PENDENTE_REVISAO.
- Quadril/mão: conferidos achados existentes (gatilho, Morel-Lavallée, glúteos, adutores etc. já cobertos); Docking 2019 (PMID 30763889) só reforça a cautela já presente. Nada mais inserido.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — Punho Modelo B: laudo normal e com o achado marcado (substitui o item 2.a "sexto túnel"; impressão diagnóstica correta), 0 erros de console, sem rolagem horizontal.

## 25/11/2026 (quarta — conteúdo clínico: joelho, perna/panturrilha, tornozelo/pé)
- Fila de push: patches 001 (23/11) e 002 (24/11) do Projeto aplicados sobre a main (33ed844) — o 002 precisou de `git apply -C1` por diferença de contexto no REGISTRO.md. Último push: ~22/11/2026.
- Tornozelo: novo achado **Tenossinovite do flexor longo do hálux (FLH)** (grupo Itens 5 e 7), com `dx`, sem limiar numérico; lâmina líquida opcional em branco. Fontes (resumos lidos): Ishibashi 2023 (PMID 36368844), Maquirriain 2005 (PMID 16224109), McGuire 2025 (PMID 40720335). Corte de 2,71 mm (Park 2025, PMID 40405501) é de RM → não usado.
- Joelho (popliteofibular, PMIDs 35119143 e 40414466) e sesamoides do hálux (PMID 32583133): sem critério de US → nada inserido; proposta em PENDENTE_REVISAO.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — Tornozelo: laudo normal e com o achado FLH marcado (impressão diagnóstica "Tenossinovite do flexor longo do hálux"), 0 erros de console, sem rolagem horizontal.

## 26/11/2026 (quinta — rotinas de exame)
- Fila de push: patches 001–003 do Projeto (23–25/11) aplicados sobre a main (33ed844). O 001 foi reconstruído manualmente (conteúdo equivalente; hash do commit difere do original). Último push: ~22/11/2026.
- Lembrete técnico: nenhum item novo. PDFs ESSR de pé, músculos e virilha deram erro no site; busca no PubMed não achou fonte de técnica (só Sconfienza 2018, PMID 29876703, consenso de indicações). Pendência em PENDENTE_REVISAO; backlog atualizado.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); nenhuma alteração em `index.html`.

## 27/11/2026 (sexta — funcionalidades)
- Fila de push: patches 001–004 do Projeto (23–26/11) aplicados sobre a main (33ed844): 002 e 003 com `git am`; 001 e 004 (gravados inline no Projeto) reconstruídos a partir do texto (conteúdo equivalente; hashes diferem). Último push: ~22/11/2026 (5 dias).
- Nova função: **aviso ao fechar/recarregar a aba** com laudo em andamento (`beforeunload`; função `temLaudoEmAndamento`). Nada é gravado em disco; o aviso é o padrão do navegador. Não aparece com laudo vazio nem depois de "Tudo normal". Confirmado que trocar de segmento já preserva as seleções (estado em `store`).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); Chromium headless 1400 e 390 px — laudo normal em Tornozelo, Punho e Ombro, laudo alterado (item 1 desligado de "Normal"), preenchimento/limpeza de paciente e "Tudo normal": aviso dispara só quando há conteúdo; 0 erros de console.
- Fontes: nenhuma (funcionalidade; sem conteúdo clínico).

## 28/11/2026 (sábado — revisão)
- Fila de push: patches 001–005 do Projeto (23–27/11) aplicados sobre a main (33ed844) com `git am` (8 commits). 001, 004 e 005 estavam gravados inline no Projeto e foram reconstruídos a partir do texto (conteúdo equivalente; hashes diferem). Último push: ~22/11/2026 (6 dias).
- Revisão de terminologia/ortografia: varredura mecânica no `index.html` (espaços duplos, vírgula solta, palavras repetidas, grafias sem acento, "ruptura", "hipoecoico", marcadores `[verificar]` vazados, medidas sem unidade) sem achados novos. Pendência de terminologia ("anecoico" × "anecogênico", 34 usos) segue para decisão do Dr. Ian; nada alterado em `index.html`.
- Revisão do PENDENTE_REVISAO: criado **painel consolidado** no topo (A achados a validar; B decisões de conteúdo; C material que o Dr. Ian pode fornecer; D sem fonte de US; E outros). Seções datadas mantidas.
- Novo `rotina/teste_navegador.js`: teste de fumaça em Chromium headless — laudo normal de cada segmento/modelo e laudo com cada achado do banco marcado isoladamente. Resultado: 596 laudos (580 achados), 0 vazamentos de marcadores, 0 erros de console.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos). Fontes: nenhuma (revisão/ferramentas; sem conteúdo clínico novo).

## 29/11/2026 (domingo — busca de evidências)
- Fila de push: patches 001–006 do Projeto (23–28/11) reaplicados sobre a main (33ed844): 002 e 003 com `git am`; 001, 004, 005 e 006 (inline no Projeto) reconstruídos a partir do texto (conteúdo equivalente; hashes diferem). Main ainda em 33ed844 → último push ~22/11/2026 (7 dias).
- Busca no PubMed: miosite ossificante (PMIDs 20486028, 30204632, 40967835, 36194245) e tendinopatia do sartório/TFL (sem fonte de US). Só resumos, sem critérios de US → nada inserido em `index.html`; proposta em PENDENTE_REVISAO; fontes em REFERENCIAS.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 596 laudos (580 achados), 0 erros de console. Sem alteração de código hoje.

## 30/11/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: patches 001–007 do Projeto (23–29/11) reaplicados sobre a main (33ed844): 002 e 003 com `git am`; 001, 004, 005, 006 e 007 (inline no Projeto) reconstruídos a partir do texto (conteúdo equivalente; hashes diferem). Main ainda em 33ed844 → último push ~22/11/2026 (8 dias).
- Ombro: novo achado **Restrição da rotação externa à varredura dinâmica** (Item 4, cápsula/intervalo rotador, com `dx`), sem limiar numérico e com ressalva de diagnóstico clínico. Fonte (resumo): Tandon 2017 (PMID 28900523). Limiar do CHL não usado (números inconsistentes no resumo; corte de RM não transponível). Ver REFERENCIAS e PENDENTE_REVISAO.
- Cotovelo: sem alteração (plica só RM, já registrada em 23/11).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 597 laudos (581 achados), 0 erros de console; laudo do Ombro com o achado marcado mostra a frase e a impressão correspondente.

## 01/12/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Fila de push: os 8 patches do Projeto (23–30/11) já estavam contidos na main (ade927e; `git apply -R --check` do 008 confirma); nada a reaplicar; patches removidos do Projeto, fila zerada. Último push: 30/11/2026 (1 dia).
- Punho: novo achado **Rotura da banda dorsal do ligamento escafossemilunar** (Item 6 — estruturas ósseas e ligamentares do carpo, com `dx`), sem limiar numérico. Fonte (resumo): Gitto 2024 (PMID 37001562). Ver REFERENCIAS e PENDENTE_REVISAO.
- Coxa/quadril: miosite ossificante segue sem texto completo acessível (PMIDs 20486028, 40967835, 36194245 sem PMC); isquiotibiais proximais já cobertos. Nada inserido.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 598 laudos (582 achados), 0 erros de console.

## 02/12/2026 (quarta — conteúdo clínico: joelho, perna/panturrilha, tornozelo/pé)
- Fila de push: patch 001 do Projeto (01/12, ligamento escafossemilunar) aplicado com `git am` sobre a main (ade927e), 2 commits. Último push: 30/11/2026 (2 dias).
- Tornozelo (Item 3, tendões fibulares): três novos achados com `dx`, sem limiar numérico — **Rotura do fibular longo**, **Fratura do os peroneum** e **Músculo fibular quarto (variante anatômica)**. Fontes: Bianchi 2017 (PMID 28058662, texto completo), Brigido 2005 (PMID 16183934), Taljanovic 2015 (PMID 25590397), Davda 2017 (PMID 28736620), Precerutti 2014 (PMID 24883130), Lotito 2011 (PMID 21697026). O corte radiográfico de 6 mm não foi usado. Ver REFERENCIAS e PENDENTE_REVISAO.
- Joelho e perna/panturrilha: sem alteração (pendências anteriores mantidas).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 601 laudos (585 achados), 0 erros de console; Tornozelo com os 3 achados marcados: frases e impressão corretas, sem rolagem horizontal em 1400 e 390 px.

## 03/12/2026 (quinta — rotinas de exame)
- Fila de push: patches 001 (01/12) e 002 (02/12) do Projeto aplicados com `git am` sobre a main (ade927e), 4 commits. Último push: 30/11/2026 (3 dias).
- Lembrete técnico: nenhum item novo. Nova tentativa de obter técnica de pé, mão/dedos e músculos (ESSR foot.pdf e hand.pdf: erro do site; ESSR ankle em wikiMSK bloqueado por robots; PMC com verificação anti-robô; duas buscas no PubMed sobre técnica de varredura do antepé sem resultados). Sem fonte lida, nada inserido em `index.html`.
- Testes: sem alteração de código; nada a testar além da integridade já verificada nos ciclos anteriores.

## 04/12/2026 (sexta — funcionalidades)
- Fila de push: patches 001 (01/12), 002 (02/12) e 003 (03/12) do Projeto aplicados com `git am` sobre a main (ade927e), 5 commits. Último push: 30/11/2026 (4 dias).
- Nova função: painel recolhível **Atalhos de teclado** no console (lista `/`, Ctrl+K, Esc, Alt+Shift+C/W/P/N/Z), para tornar os atalhos existentes descobríveis. Não entra no laudo; nada é gravado nem enviado.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 601 laudos (585 achados), 0 erros de console; painel abre em 1400 e 390 px sem rolagem horizontal e sem aparecer no laudo.
- Fontes: nenhuma (funcionalidade; sem conteúdo clínico).

## 05/12/2026 (sábado — revisão)
- Fila de push: patches 001–004 aplicados sobre a main (ade927e). O patch 005 do Projeto era apenas uma nota resumida (sem diff); suas alterações de documentação foram reconstruídas em 06/12: painel A de PENDENTE_REVISAO atualizado com os achados novos de 30/11–02/12 e o painel de atalhos.
- Revisão de terminologia/ortografia: sem ocorrências no texto clínico (conforme registro original). Testes: 601 laudos, 0 erros de console.

## 06/12/2026 (domingo — busca de evidências)
- Fila de push: patches 001–004 do Projeto aplicados (001/002 via `git am`; 003/004 reaplicados à mão a partir do texto, pois vieram inline) e documentação do 005 reconstruída. Último push: 30/11/2026 (6 dias).
- Busca no PubMed (placa plantar, neuroma de Morton, síndrome do seio do tarso, síndrome do os peroneum): só revisões gerais com resumo; nenhum texto completo de US lido. Nada inserido em `index.html`. Candidatas registradas no BACKLOG (Hodes 2018 PMID 30322488; Flores 2024 PMID 38512730).
- Fontes: nenhuma incorporada ao app (sem alteração de conteúdo clínico).

## 07/12/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: patches 001–006 do Projeto (01–06/12) reaplicados sobre a main (ade927e): 001 e 002 com `git am`; 003, 004 e 006 (inline no Projeto) reconstruídos a partir do texto; 005 era nota resumida (já reconstruída no 006). Último push: 30/11/2026 (7 dias).
- Ombro: frase de **Tendinopatia calcária** ajustada de "com sombra acústica posterior" para "com ou sem sombra acústica posterior" (Farin 1995, PMID 7707483: sombra nítida 79%, tênue 14%, ausente 7%; só resumo). Sem outras mudanças em `index.html`.
- Limiar do ligamento coracoumeral: PMC5573706 (Tandon 2017) não fornece texto completo → nada inserido. Cotovelo: sem alteração (ligamento colateral ulnar sem fonte de US avaliada).
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 601 laudos (585 achados), 0 erros de console.

## 08/12/2026 (terça — conteúdo clínico: punho/mão, quadril/coxa)
- Fila de push: patches 001–007 (01–07/12) do Projeto reaplicados sobre a main (ade927e): 001/002 via `git am`; 003, 004, 006, 007a e 007 reconstruídos a partir do texto/script inline (3 commits de reaplicação); 005 era nota resumida (já reconstruída no 006). Último push: 30/11/2026 (8 dias).
- Coxa: PubMed (miosite ossificante, sartório/TFL) → só Lempainen 2022 (PMID 35303927, PMC8932115) útil e lido em texto completo, mas sem critérios descritivos de US (RM como padrão; US limitada em lesões distais pequenas). Nada inserido em `index.html`; referência e pendência registradas. Punho/mão: sem alteração.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 601 laudos (585 achados), 0 erros de console.

## 09/12/2026 (quarta — conteúdo clínico: joelho, perna/panturrilha, tornozelo/pé)
- Fila de push: patches 001–008 do Projeto (01–08/12) reaplicados sobre a main (ade927e), que continua sem push: 001/002 via `git am`; 003, 004, 006, 007a, 007 e 008 reconstruídos a partir do texto/script inline (2 commits de reaplicação); 005 era nota resumida (já reconstruída no 006). Último push: 30/11/2026 (9 dias).
- Joelho: dois novos achados em "Outros achados", grupo "Cabeça lateral do gastrocnêmio — fabela (região posterolateral)": **Fabela (variante anatômica)** e **Síndrome da fabela (dor posterolateral)**, com `dx`, sem limiar numérico. Fontes (texto completo): Driessen 2014 (PMID 24666711), Lai 2025 (PMID 39966777). Ver REFERENCIAS e PENDENTE_REVISAO.
- Ferramenta: `teste_navegador.js` agora testa também os "Outros achados" (antes fora do teste; +63 achados).
- Pé/perna/panturrilha: sem alteração. Morton (sinal da folha de ginkgo, Park 2011) e cisto tibiofibular proximal só com fonte fraca/cirúrgica → registrados, não inseridos.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 664 laudos (648 achados), 0 erros de console; Joelho com cada achado de fabela marcado: frase e impressão corretas, sem vazamento de marcadores e sem rolagem horizontal em 390 px.

## 10/12/2026 (quinta — rotinas de exame)
- Fila de push: patches 001–009 do Projeto (01–09/12) reaplicados sobre a main (ade927e), que continua sem push: 001/002 via `git am`; 003, 004, 006, 007a, 007, 008, 009a e 009 reconstruídos a partir do texto/script inline (5 commits de reaplicação); 005 era nota resumida (já reconstruída no 006). Último push: 30/11/2026 (10 dias). Árvore reaplicada validada: `verificar_integridade.js` OK; `teste_navegador.js` OK — 664 laudos (648 achados), 0 erros de console.
- Lembrete técnico (painel recolhível, não entra no laudo): dois itens novos — **Mão, polias digitais** (polia normal nem sempre visível; rotura completa diagnosticada sobretudo pelo sinal indireto de bowstringing; Martinoli 2000, PMID 10963423) e, no item do **ombro**, a orientação de examinar o ombro todo pelo protocolo e não só a área sintomática (Gupta e Robinson 2015, PMID 26021582). Ambas só com resumo lido; sem número inserido (16/40 polias visíveis ficou de fora). Fontes acrescentadas à linha "Fontes" do painel e a REFERENCIAS.
- Pé/antepé: ESSR foot.pdf ainda com erro do site; três buscas no PubMed (protocolo do antepé, técnica de polias, armadilhas) sem artigo de técnica do pé. Nada inserido. Candidatas de mão/cotovelo (Hoffman 2023, Mezian 2021) no BACKLOG.
- Testes (após a edição): `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 664 laudos (648 achados), 0 erros de console; lembrete abre em 1400 e 390 px sem rolagem horizontal e os dois itens novos não aparecem no laudo.

## 11/12/2026 (sexta — funcionalidades)
- Fila de push: patches 001–010 do Projeto (01–10/12) reaplicados sobre a main (ade927e), que continua sem push: 001/002 via `git am`; 003, 004, 006, 007a, 007, 008, 009a, 009 e 010 reconstruídos a partir do texto/script inline. Último push: 30/11/2026 (11 dias). Árvore reaplicada validada antes das mudanças de hoje: `verificar_integridade.js` OK; `teste_navegador.js` OK — 664 laudos (648 achados), 0 erros de console.
- Nova função: **aviso de medidas em branco ao emitir** (Imprimir/PDF, Copiar texto, Baixar Word). Além de paciente e data, a conferência leve conta os campos "....." que ainda restam no relatório, na impressão e na comparação (ex.: "Atenção: paciente e data não preenchidos; 1 medida em branco (.....) no laudo."). Não bloqueia a emissão; some após 8 s. Nota: o laudo normal de Punho (nervo mediano) e de Pé (modelo 1, tendão calcâneo) já traz um campo "....." de medida por padrão, então o aviso aparece nesses modelos até a medida ser preenchida (intencional).
- Ferramenta: `teste_navegador.js` aceita `LARGURA=390` (celular) e passa a conferir rolagem horizontal em cada laudo normal.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK em 1400 e 390 px — 664 laudos (648 achados), 0 erros de console, sem rolagem horizontal; aviso conferido em Punho (sem identificação / identificado), Pé modelo 1 e Ombro (sem aviso quando não há medida em branco e a identificação está completa).
- Fontes: nenhuma (funcionalidade; sem conteúdo clínico).

## 12/12/2026 (sábado — revisão)
- Fila de push: patches 001–011 do Projeto (01–11/12) reaplicados sobre a main (ade927e), que continua sem push: 001/002 via `git am`; 003, 004, 006, 007a, 007, 008, 009a, 009, 010 e 011 reconstruídos a partir do texto/script inline (o 005 era nota resumida, já reconstruída no 006). Último push: 30/11/2026 (12 dias). Árvore reaplicada validada: `verificar_integridade.js` OK; `teste_navegador.js` OK — 664 laudos (648 achados), 0 erros de console.
- Revisão de terminologia/ortografia no banco de textos (varredura de palavras raras próximas de palavras frequentes, espaços/pontuação duplicados, "Doppler", unidades mm²): sem erros novos. Seguem para decisão do Dr. Ian: "anecoico"→"anecogênico" e os 8 achados sem `dx` (painel B).
- Painel A de PENDENTE_REVISAO atualizado com as alterações de 07–11/12 (calcária do ombro, fabela, lembrete técnico, aviso de medidas em branco).
- Conferência no PubMed dos PMIDs/DOIs usados desde 01/12 (Farin, Martinoli, Gupta e Robinson, Driessen, Lai, Gitto, Bianchi, Chiou): todos coincidem; registrado em REFERENCIAS.
- Testes: sem alteração em `index.html` hoje (só documentação); teste de base na árvore reaplicada conforme acima.
- Fontes: nenhuma nova no app (somente conferência).

## 13/12/2026 (domingo — busca de evidências)
- Fila de push: patches 001–012 do Projeto (01–12/12) reaplicados sobre a main (ade927e), que continua sem push: 001/002 via `git am`; os demais reconstruídos a partir do texto/script inline (005 era nota resumida, já reconstruída no 006). 21 commits sobre a main. Último push: 30/11/2026 (13 dias). Árvore reaplicada validada: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK — 664 laudos (648 achados), 0 erros de console.
- Busca no PubMed (calcificação do manguito: morfologia à US; LCU do cotovelo à US; neuroma de Morton): leitura completa de Chen 2025 (PMID 40008825), que traz as definições das classificações de US de Farin–Jaroma e Chiou; LCU só em resumo (Lobb 2023, Chalmers 2021); Morton sem resultado novo. Proposta registrada em PENDENTE_REVISAO e BACKLOG; nada inserido em `index.html` (regra de domingo).
- Testes: sem alteração em `index.html` hoje; teste de base na árvore reaplicada conforme acima.
- Fontes: nenhuma nova no app.

## 14/12/2026 (segunda — conteúdo clínico: ombro e cotovelo)
- Fila de push: patches 001–013 do Projeto (01–13/12) reaplicados sobre a main (ade927e), que continua sem push: 001/002 via `git am`; os demais reconstruídos a partir do texto/script inline (005 era nota resumida, já reconstruída no 006). Último push: 30/11/2026 (14 dias).
- Cotovelo (nervo ulnar): PMIDs das meta-análises de CSA conferidos no PubMed — Chang 2018 (28888384) e Haj-Mirzaian 2020 (32960671; só resumos). O nível do epicôndilo medial tem o melhor desempenho (corte > 10–10,5 mm²). Mudanças em `index.html` (2 commits): (1) achado "Neuropatia compressiva do ulnar": medida "ao nível do epicôndilo medial", com o "até 10 mm²" mantido; (2) Lembrete técnico: frase sobre o nível de medida do nervo ulnar e fontes. Nota de "posição padronizada do cotovelo" NÃO inserida (meta-análise de 2020: sem efeito da flexão).
- Ombro/cotovelo, outras buscas (bursite olecraneana, peitoral maior, nervo supraescapular): sem fonte de US nova com critérios; nada inserido.
- Testes: `verificar_integridade.js` OK (13 segmentos, 39 catálogos); `teste_navegador.js` OK em 1400 e 390 px — 664 laudos (648 achados), 0 erros de console, sem rolagem horizontal; Cotovelo: laudo normal e com "Neuropatia compressiva" marcada corretos; Lembrete técnico com a frase nova; Joelho com os 2 achados de fabela em "Outros achados".
- Fontes: Haj-Mirzaian 2020 (PMID 32960671) e Chang 2018 (PMID 28888384), só resumos.
