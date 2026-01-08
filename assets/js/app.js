const table = document.getElementById("pac-table");

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  
  if (!sidebar || !overlay) return;

  if (sidebar.classList.contains('-translate-x-full')) {
    // Abrir Sidebar
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
    // Pequeno delay para permitir a transição de opacidade
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
    }, 10);
  } else {
    // Fechar Sidebar
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('opacity-0');
    // Espera a transição terminar para esconder
    setTimeout(() => {
        overlay.classList.add('hidden');
    }, 300);
  }
}

/*************************************************
 * CONTROLE DE PÁGINAS
 *************************************************/
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));

  const page = document.getElementById(pageId);
  if (page) page.classList.remove("hidden");

  const titles = {
    dashboard: "Dashboard",
    pacs: "PACs",
    planilhas: "Planilhas",
    relatorios: "Relatórios"
  };

  document.getElementById("page-title").innerText = titles[pageId] || "";

  if (pageId === "planilhas") {
    renderPlanilhas();
  }
}

/*************************************************
 * PACs
 *************************************************/
function renderPacList() {
  const container = document.getElementById("pac-grid");
  if (!container) return;
  
  container.innerHTML = "";

  pacs.forEach(pac => {
    // Definir cor/ícone baseado no nome (mock visual)
    let icon = "ph-clipboard-text";
    let colorBg = "bg-white";
    let colorBorder = "border-slate-200";

    if (pac.nome.includes("Higienização")) { icon = "ph-sparkle"; }
    if (pac.nome.includes("Pragas")) { icon = "ph-bug-beetle"; }
    if (pac.nome.includes("Manutenção")) { icon = "ph-wrench"; }

    const card = document.createElement("div");
    card.className = "bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-300 transition group cursor-pointer relative overflow-hidden";
    card.onclick = () => openPac(pac.id);

    card.innerHTML = `
      <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition transform group-hover:scale-110">
        <i class="ph ${icon} text-6xl text-blue-600"></i>
      </div>

      <div class="flex justify-between items-start mb-4">
        <span class="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded border border-blue-100">${pac.codigo}</span>
        <span class="w-2 h-2 rounded-full ${pac.status === 'Pendente' ? 'bg-amber-400 animate-pulse' : 'bg-green-500'}"></span>
      </div>

      <h3 class="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition">${pac.nome}</h3>
      <p class="text-sm text-slate-500 mb-6 line-clamp-2">Monitoramento periódico e verificação de conformidade padrão.</p>

      <div class="flex items-center justify-between mt-auto">
        <span class="text-xs text-slate-400 font-medium">Última rev: 15/Mai</span>
        <button class="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition">
            <i class="ph ph-arrow-right font-bold"></i>
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

/*************************************************
 * AÇÃO: ABRIR O PAC
 *************************************************/
function openPac(pacId, options = {}) {
  // 1. Busca os dados básicos do PAC
  const pac = pacs.find(p => p.id === pacId);
  if (!pac) return;

  // 2. Define o título do Modal
  const titleEl = document.getElementById("modal-title");
  if (titleEl) {
    titleEl.innerText = `${pac.codigo} – ${pac.nome}`;
  }

  // 3. Renderiza o conteúdo (chama o pac-render.js)
  // Certifique-se de que renderPac existe no escopo global
  if (typeof renderPac === 'function') {
    renderPac(pacId, options);
  } else {
    console.error("Função renderPac não encontrada. Verifique o pac-render.js");
  }

  // 4. Abre o Modal (chama o modal.js)
  if (typeof openModal === 'function') {
    openModal();
  } else {
    console.error("Função openModal não encontrada. Verifique o modal.js");
  }
}

/*************************************************
 * PLANILHAS
 *************************************************/
function initPlanilhasFilters() {
  const selPac = document.getElementById("f-pac");
  const selAc = document.getElementById("f-ac");

  if (!selPac || !selAc) return;

  selPac.innerHTML =
    `<option value="">Todos</option>` +
    pacs.map(p => `<option value="${p.id}">${p.codigo} – ${p.nome}</option>`).join("");

  selPac.addEventListener("change", () => {
    const pacId = selPac.value ? Number(selPac.value) : null;
    rebuildACOptions(pacId);
    renderPlanilhas();
  });

  selAc.addEventListener("change", renderPlanilhas);
  document.getElementById("f-mes")?.addEventListener("input", renderPlanilhas);
  document.getElementById("f-status")?.addEventListener("change", renderPlanilhas);

  rebuildACOptions(null);
}

function rebuildACOptions(pacId) {
  const selAc = document.getElementById("f-ac");
  if (!selAc) return;

  let acs = [];
  if (pacId && pacDetails[pacId]) {
    acs = (pacDetails[pacId].planilhas || []).map(pl => ({ id: pl.id, titulo: pl.titulo }));
  } else {
    Object.values(pacDetails).forEach(p => {
      (p.planilhas || []).forEach(pl => acs.push({ id: pl.id, titulo: pl.titulo }));
    });
  }

  const unique = [];
  const seen = new Set();
  acs.forEach(a => {
    if (!seen.has(a.id)) {
      seen.add(a.id);
      unique.push(a);
    }
  });

  selAc.innerHTML = `<option value="">Todos</option>` + unique.map(a =>
    `<option value="${a.id}">${a.titulo}</option>`
  ).join("");
}

function getPlanilhasFilters() {
  return {
    pacId: document.getElementById("f-pac")?.value ? Number(document.getElementById("f-pac").value) : null,
    acId: document.getElementById("f-ac")?.value || null,
    mes: document.getElementById("f-mes")?.value || null,
    status: document.getElementById("f-status")?.value || null
  };
}

function renderPlanilhas() {
  const tbody = document.getElementById("planilha-table");
  if (!tbody) return;
  const f = getPlanilhasFilters();
  let rows = [...planilhasExecutadas];
  if (f.pacId) rows = rows.filter(r => r.pacId === f.pacId);
  if (f.acId) rows = rows.filter(r => r.acId === f.acId);
  if (f.mes) rows = rows.filter(r => (r.competencia || "").includes(f.mes));
  if (f.status) rows = rows.filter(r => r.status === f.status);
  tbody.innerHTML = "";
  rows.forEach(r => {
    const tr = document.createElement("tr");
    tr.classList.add("border-b", "hover:bg-slate-50", "transition");
    
    tr.innerHTML = `
      <td class="px-4 py-3 whitespace-nowrap text-slate-700 font-medium">${r.pacCodigo}</td>
      <td class="px-4 py-3 max-w-xs truncate text-slate-600" title="${r.acTitulo}">${r.acTitulo}</td>
      <td class="px-4 py-3 whitespace-nowrap text-slate-500">${r.competencia}</td>
      <td class="px-4 py-3 whitespace-nowrap text-slate-500">${formatDateBR(r.dataExecucao)}</td>
      <td class="px-4 py-3 whitespace-nowrap text-slate-500">${r.responsavel}</td>
      <td class="px-4 py-3 text-center">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${r.status === "Concluída" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}">
          ${r.status}
        </span>
      </td>
      <td class="px-4 py-3 text-center font-mono text-slate-500">${r.nc}</td>
      <td class="px-4 py-3 text-right">
        <button class="text-blue-600 hover:text-blue-800 font-medium text-sm transition" onclick="openPlanilha(${r.id})">
          Ver
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById("planilhas-count").innerText = rows.length;
}

function formatDateBR(iso) {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/*************************************************
 * MODAL: resumo da planilha executada
 *************************************************/
function openPlanilha(execId) {
  const exec = planilhasExecutadas.find(e => e.id === execId);
  if (!exec) return;

  document.getElementById("modal-title").innerText =
    `Planilha – ${exec.pacCodigo} | ${exec.acTitulo}`;

  const container = document.getElementById("modal-content");

  container.innerHTML = `
    <div class="bg-white border rounded p-4 mb-4">
      <h4 class="font-semibold mb-2">Resumo</h4>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
        <div><span class="text-gray-500">Competência:</span> <b>${exec.competencia}</b></div>
        <div><span class="text-gray-500">Execução:</span> <b>${formatDateBR(exec.dataExecucao)}</b></div>
        <div><span class="text-gray-500">Responsável:</span> <b>${exec.responsavel}</b></div>
        <div><span class="text-gray-500">Status:</span> <b>${exec.status}</b></div>
        <div><span class="text-gray-500">NC:</span> <b>${exec.nc}</b></div>
        <div><span class="text-gray-500">Indicador:</span> <b>${exec.resumo?.valor || "-"}</b></div>
      </div>

      <div class="mt-3 text-xs text-gray-600 bg-gray-50 border rounded p-3">
        ${exec.resumo?.detalhe || "Resumo (mock)."}
      </div>
    </div>

    <div class="bg-white border rounded p-4">
      <h4 class="font-semibold mb-2">Ações</h4>
      <div class="flex flex-wrap gap-2">
        <button class="px-3 py-2 text-sm border rounded" onclick="closeModal()">Fechar</button>
        <button class="px-3 py-2 text-sm bg-blue-600 text-white rounded" onclick="openPacFromExecution(${execId})">
          Abrir formulário (já preenchido)
        </button>
      </div>
    </div>
  `;

  openModal();
}

/*************************************************
 * TOKEN DE ASSINATURA (Simulação de Segurança)
 *************************************************/
function finalizarAuditoria() {
  // 1. Cria o HTML do Modal de Token dinamicamente (para não poluir o index.html principal)
  const tokenModalHtml = `
    <div id="token-modal" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[70] flex items-center justify-center animate-[fadeIn_0.2s_ease-out]">
        <div class="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl relative text-center">
            <div class="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <i class="ph ph-key text-3xl"></i>
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">Assinatura Digital</h3>
            <p class="text-sm text-slate-500 mb-6">Informe seu PIN de segurança para assinar e criptografar este documento.</p>
            
            <div class="flex justify-center gap-2 mb-6">
                <input type="password" maxlength="1" class="w-12 h-14 border border-slate-300 rounded-lg text-center text-2xl font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none pin-input">
                <input type="password" maxlength="1" class="w-12 h-14 border border-slate-300 rounded-lg text-center text-2xl font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none pin-input">
                <input type="password" maxlength="1" class="w-12 h-14 border border-slate-300 rounded-lg text-center text-2xl font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none pin-input">
                <input type="password" maxlength="1" class="w-12 h-14 border border-slate-300 rounded-lg text-center text-2xl font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none pin-input">
            </div>
            
            <div class="flex gap-3">
                <button onclick="document.getElementById('token-modal').remove()" class="flex-1 py-3 text-slate-500 font-medium hover:bg-slate-50 rounded-lg transition">Cancelar</button>
                <button onclick="confirmarToken()" class="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition">Assinar</button>
            </div>
        </div>
    </div>
  `;

  // Adiciona ao corpo
  document.body.insertAdjacentHTML('beforeend', tokenModalHtml);
  
  // Auto-focus no primeiro input
  const inputs = document.querySelectorAll('.pin-input');
  if(inputs.length > 0) inputs[0].focus();

  // Script simples para pular para o próximo input
  inputs.forEach((input, index) => {
    input.addEventListener('keyup', (e) => {
        if(e.key >= 0 && e.key <= 9) {
            if(index < inputs.length - 1) inputs[index + 1].focus();
        }
        if (e.key === 'Backspace') {
             if(index > 0) inputs[index - 1].focus();
        }
        if (e.key === 'Enter') confirmarToken();
    });
  });
}

function confirmarToken() {
    // Remove o modal de token
    const modal = document.getElementById('token-modal');
    if(modal) modal.remove();

    // Fecha o modal do PAC
    closeModal();
    
    // Mostra o Toast de sucesso
    showToast("Documento assinado e carimbado digitalmente (Hash: #A92B-99).");
}

function openPacFromExecution(execId) {
  const exec = planilhasExecutadas.find(e => e.id === execId);
  if (!exec) return;

  closeModal();
  showPage("pacs");

  // abre o PAC com prefill
  openPac(exec.pacId, { prefill: exec.preenchimento });

  // seleciona aba do AC
  setTimeout(() => {
    const pac = pacDetails[exec.pacId];
    if (!pac) return;

    const index = (pac.planilhas || []).findIndex(p => p.id === exec.acId);
    if (index < 0) return;

    const tabs = document.querySelectorAll(".tab-btn");
    if (tabs[index]) tabs[index].click();
  }, 50);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  if(message) toast.querySelector("p").innerText = message;
  toast.classList.remove("translate-y-40", "opacity-0"); // Ajustei a animação para subir mais
  setTimeout(() => { toast.classList.add("translate-y-40", "opacity-0"); }, 3000);
}

renderPacList();
showPage("dashboard");
window.addEventListener("DOMContentLoaded", () => { initPlanilhasFilters(); });