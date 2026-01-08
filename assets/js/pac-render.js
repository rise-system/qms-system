/*************************************************
 * PREFILL GLOBAL (recebe snapshot de execução)
 *************************************************/
let __PREFILL__ = null;

function setPrefill(prefill) {
  __PREFILL__ = prefill || null;
}

function applyPrefill(rootEl) {
  if (!__PREFILL__) return;

  const fields = __PREFILL__.fields || {};
  const answers = __PREFILL__.answers || {};

  // Inputs/textarea/select
  Object.keys(fields).forEach(name => {
    const el = (rootEl || document).querySelector(`[name="${name}"]`);
    if (!el) return;
    el.value = fields[name];
    if (el.tagName === "SELECT") el.dispatchEvent(new Event("change"));
  });

  // Botões Personalizados (Logica Visual)
  Object.keys(answers).forEach(groupName => {
    const value = answers[groupName];
    // Tenta encontrar o input hidden ou radio
    const input = (rootEl || document).querySelector(`input[name="${groupName}"][value="${value}"]`);
    
    if (input) {
      input.click(); // Simula o clique para ativar visual e lógica
    }
  });
}

/*************************************************
 * RENDERIZAÇÃO DO PAC
 *************************************************/
function renderPac(pacId, options = {}) {
  setPrefill(options.prefill);
  const pac = pacDetails[pacId];
  const container = document.getElementById("modal-content");

  if (!pac) {
    container.innerHTML = "<p>PAC não encontrado.</p>";
    return;
  }

  // Abas estilo "Google Material"
  let html = `<div class="border-b border-slate-200 mb-6 flex gap-6 overflow-x-auto pb-1">`;
  pac.planilhas.forEach((planilha, index) => {
    const isActive = index === 0;
    html += `
      <button
        class="tab-btn whitespace-nowrap px-2 py-2 text-sm font-medium border-b-2 transition-colors ${
          isActive 
          ? "border-blue-600 text-blue-700" 
          : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
        }"
        onclick="selectPlanilha(${pacId}, ${index}, this)"
      >
        ${planilha.titulo}
      </button>
    `;
  });
  html += `</div><div id="planilha-container" class="animate-[fadeIn_0.3s_ease-out]"></div>`;
  container.innerHTML = html;
  renderPlanilha(pacId, 0);
}

function selectPlanilha(pacId, index, btn) {
  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.remove("border-blue-600", "text-blue-700");
    b.classList.add("border-transparent", "text-slate-500");
  });
  btn.classList.remove("border-transparent", "text-slate-500");
  btn.classList.add("border-blue-600", "text-blue-700");
  renderPlanilha(pacId, index);
}

/* Dispatcher */
function renderPlanilha(pacId, index) {
  const pac = pacDetails[pacId];
  const planilha = pac.planilhas[index];
  const container = document.getElementById("planilha-container");

  // Roteamento de Templates
  if (planilha.tipo === "checklist" && planilha.formato === "recepcao_mp_me") {
    renderChecklistRecepcaoMPME(planilha, container);
  } else if (planilha.tipo === "checklist") {
    renderGenericChecklist(planilha, container);
  } else if (planilha.tipo === "questionario") {
     renderGenericChecklist(planilha, container); // Usando genérico para demo
  } else {
    // Fallback simples
    container.innerHTML = `<div class="p-8 text-center text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-300">Visualização de LOG simplificada para demonstração</div>`;
  }
  
  applyPrefill(container);
}

/*************************************************
 * COMPONENTE: HEADER DE DOCUMENTO OFICIAL
 *************************************************/
function getDocHeader(titulo, doc) {
    return `
    <div class="bg-white border border-slate-200 rounded-lg p-6 mb-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-l-4 border-l-blue-600">
        <div>
            <h4 class="text-lg font-bold text-slate-800 uppercase tracking-tight">${titulo}</h4>
            <div class="flex items-center gap-2 mt-1">
                <span class="bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-xs font-mono font-bold">${doc.codigo || 'N/A'}</span>
                <span class="text-xs text-slate-400">Versão oficial controlada</span>
            </div>
        </div>
        <div class="grid grid-cols-3 gap-x-8 gap-y-1 text-xs text-slate-500 text-right">
            <div class="font-bold text-slate-400 uppercase">Elaboração</div>
            <div class="font-bold text-slate-400 uppercase">Revisão</div>
            <div class="font-bold text-slate-400 uppercase">Edição</div>
            <div>${doc.origem || '-'}</div>
            <div>${doc.revisao || '-'}</div>
            <div>${doc.edicao || '-'}</div>
        </div>
    </div>`;
}

/*************************************************
 * COMPONENTE: BOTÕES DE CHECKLIST (CORRIGIDO)
 *************************************************/
function getChecklistButtons(groupId) {
    // HTML de botões que funcionam como Radios visuais
    return `
    <div class="flex gap-2 w-full max-w-md">
        <label class="cursor-pointer flex-1 relative">
            <input type="radio" name="${groupId}" value="C" class="peer sr-only" onchange="handleChecklistClick(this, '${groupId}')">
            <div class="h-10 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 font-medium text-sm transition-all hover:bg-slate-50 peer-checked:bg-emerald-50 peer-checked:border-emerald-500 peer-checked:text-emerald-700 peer-checked:shadow-sm">
                <i class="ph ph-check-circle mr-2 text-lg"></i> Conforme
            </div>
        </label>
        
        <label class="cursor-pointer flex-1 relative">
            <input type="radio" name="${groupId}" value="NC" class="peer sr-only" onchange="handleChecklistClick(this, '${groupId}')">
            <div class="h-10 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 font-medium text-sm transition-all hover:bg-slate-50 peer-checked:bg-red-50 peer-checked:border-red-500 peer-checked:text-red-700 peer-checked:shadow-sm">
                <i class="ph ph-x-circle mr-2 text-lg"></i> Não Conf.
            </div>
        </label>

        <label class="cursor-pointer w-20 relative">
            <input type="radio" name="${groupId}" value="NA" class="peer sr-only" onchange="handleChecklistClick(this, '${groupId}')">
            <div class="h-10 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 font-medium text-sm transition-all hover:bg-slate-50 peer-checked:bg-slate-200 peer-checked:border-slate-400 peer-checked:text-slate-700">
                N.A.
            </div>
        </label>
    </div>
    
    <div id="fac-${groupId}" class="hidden mt-3 p-4 bg-red-50 rounded-lg border border-red-100 animate-[fadeIn_0.3s_ease-out]">
        <div class="flex items-start gap-3">
            <div class="text-red-500 mt-1"><i class="ph ph-warning text-xl"></i></div>
            <div class="flex-1 space-y-3">
                <h5 class="text-sm font-bold text-red-800">Tratamento de Não Conformidade</h5>
                <div>
                    <label class="block text-xs font-medium text-red-700 mb-1">Evidência / Descrição do Problema</label>
                    <input type="text" class="w-full border-red-200 rounded px-3 py-2 text-sm focus:ring-red-500 focus:border-red-500 outline-none" placeholder="Descreva o que foi encontrado...">
                </div>
                
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-medium text-red-700 mb-1">Ação Corretiva Imediata</label>
                        <input type="text" class="w-full border-red-200 rounded px-3 py-2 text-sm focus:ring-red-500 focus:border-red-500 outline-none">
                    </div>
                    <div class="flex items-end"> <button class="w-full px-3 py-2 bg-white border border-red-200 text-red-600 rounded text-sm font-medium hover:bg-red-100 flex items-center justify-center gap-2 transition-colors">
                            <i class="ph ph-camera text-lg"></i> Anexar Foto
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}

// Handler Global para mostrar/ocultar FAC
window.handleChecklistClick = function(input, groupId) {
    const fac = document.getElementById(`fac-${groupId}`);
    if(!fac) return;
    
    if (input.value === 'NC') {
        fac.classList.remove('hidden');
    } else {
        fac.classList.add('hidden');
    }
}

/*************************************************
 * RENDERER: CHECKLIST RECEPÇÃO MP (Exemplo Rico)
 *************************************************/
function renderChecklistRecepcaoMPME(planilha, container) {
  const doc = planilha.documento || {};
  
  let html = getDocHeader("Checklist de Recepção de Matéria-Prima", doc);

  html += `
  <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-6">
    <h5 class="text-sm font-bold text-slate-800 border-b pb-2 mb-4 flex items-center gap-2">
        <i class="ph ph-truck text-lg text-blue-600"></i> Dados da Carga
    </h5>
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div class="sm:col-span-2">
             <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Fornecedor</label>
             <input type="text" name="fornecedor" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition">
        </div>
        <div>
             <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Nota Fiscal</label>
             <input type="text" name="nf" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition">
        </div>
        <div>
             <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Data</label>
             <input type="date" name="data" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition">
        </div>
        <div>
             <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Produto</label>
             <input type="text" name="produto" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition">
        </div>
        <div>
             <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Lote</label>
             <input type="text" name="lote" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition">
        </div>
         <div>
             <label class="block text-xs font-bold text-slate-500 mb-1 uppercase">Placa Veículo</label>
             <input type="text" name="placa" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition">
        </div>
    </div>
  </div>`;

  // Seções do Checklist
  (planilha.secoes || []).forEach((secao, sIndex) => {
    html += `
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm mb-6 overflow-hidden">
        <div class="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center">
            <h5 class="font-bold text-slate-700 text-sm uppercase">${secao.titulo}</h5>
            <span class="text-xs text-slate-400 font-mono">${secao.itens.length} itens</span>
        </div>
        <div class="divide-y divide-slate-100">`;
        
        secao.itens.forEach((item, iIndex) => {
            const groupId = `mpme_s${sIndex}_i${iIndex}`;
            html += `
            <div class="p-6 hover:bg-slate-50/50 transition">
                <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div class="md:w-1/3">
                        <p class="text-sm font-medium text-slate-800 leading-relaxed">${item}</p>
                    </div>
                    <div class="md:w-2/3 flex justify-end w-full">
                        ${getChecklistButtons(groupId)}
                    </div>
                </div>
            </div>`;
        });

    html += `</div></div>`;
  });

  // Assinatura
  html += `
    <div class="bg-slate-800 rounded-xl p-6 text-white shadow-lg mt-8">
        <div class="flex items-center gap-4 mb-4">
             <i class="ph ph-shield-check text-3xl text-green-400"></i>
             <div>
                <h4 class="font-bold">Validação Técnica</h4>
                <p class="text-xs text-slate-400">Ao assinar, você confirma a veracidade dos dados coletados.</p>
             </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label class="block text-xs text-slate-400 mb-1">Responsável CQ</label>
                <input type="text" value="Maria Silva" readonly class="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-sm text-slate-200">
             </div>
             <div>
                <label class="block text-xs text-slate-400 mb-1">Token de Assinatura</label>
                <div class="flex gap-2">
                    <input type="password" value="********" readonly class="flex-1 bg-slate-700 border border-slate-600 rounded px-3 py-2 text-sm text-slate-200 tracking-widest">
                    <button class="bg-green-600 hover:bg-green-500 px-4 py-2 rounded text-sm font-bold transition">Assinar</button>
                </div>
             </div>
        </div>
    </div>
  `;

  container.innerHTML = html;
}

/*************************************************
 * RENDERER: GENÉRICO
 *************************************************/
function renderGenericChecklist(planilha, container) {
   let html = getDocHeader(planilha.titulo, planilha.documento || {});
   html += `<div class="p-10 text-center bg-white border border-slate-200 rounded-xl shadow-sm">
      <i class="ph ph-wrench text-4xl text-slate-300 mb-4"></i>
      <h3 class="text-lg font-bold text-slate-700">Formulário Padrão</h3>
      <p class="text-slate-500 mb-6 max-w-md mx-auto">Este formulário segue a estrutura padrão de perguntas e respostas.</p>
      
      <div class="text-left max-w-2xl mx-auto border rounded-lg p-6">
        <p class="font-medium text-slate-800 mb-4">1. O local encontra-se em condições adequadas de higiene?</p>
        ${getChecklistButtons('generic_q1')}
      </div>
   </div>`;
   container.innerHTML = html;
}