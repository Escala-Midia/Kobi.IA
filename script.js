(() => {
  'use strict';

  const STORAGE_KEY = 'ventrix_state_v1';

  /* ---------- SVG Icon Registry (Lucide-style, zero emojis) ---------- */
  const ICON_PATHS = {
    'layout-dashboard': '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    'sparkles': '<path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/>',
    'mic': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
    'brain': '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04z"/>',
    'folder': '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    'repeat': '<path d="m17 2 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    'check-square': '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    'bell': '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    'plug': '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    'settings': '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    'menu': '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    'x': '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    'plus': '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    'trash': '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    'edit': '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    'send': '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    'check': '<polyline points="20 6 9 17 4 12"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    'grid': '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    'chevron-left': '<polyline points="15 18 9 12 15 6"/>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    'play': '<polygon points="5 3 19 12 5 21 5 3"/>',
    'pause': '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    'refresh': '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    'search': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    'trending-up': '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    'trending-down': '<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    'volume': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>'
  };

  function svgIcon(name) {
    const body = ICON_PATHS[name] || ICON_PATHS.sparkles;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = svgIcon(el.getAttribute('data-icon'));
    });
  }

  /* ---------- Helpers ---------- */
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const todayISO = () => {
    const d = new Date();
    const off = d.getTimezoneOffset();
    const local = new Date(d.getTime() - off * 60000);
    return local.toISOString().slice(0, 10);
  };
  const nowTime = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const fmtBRL = (val) => Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const fmtDate = (iso) => {
    if (!iso) return 'Sem data';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);

  function toast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    const iconName = type === 'success' ? 'check' : type === 'danger' ? 'x' : 'sparkles';
    el.innerHTML = `${svgIcon(iconName)}<span>${esc(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  /* ---------- Default State ---------- */
  const DEFAULT_INTEGRATIONS = [
    { id: 'google', name: 'Google Ecosystem', desc: 'Agenda, Gmail, Google Drive e Contacts via OAuth oficial.', endpoint: 'https://www.googleapis.com/', credential: '', active: false },
    { id: 'whatsapp', name: 'WhatsApp Business API', desc: 'Mensagens e webhooks oficiais da Meta Cloud API.', endpoint: 'https://graph.facebook.com/', credential: '', active: false },
    { id: 'instagram', name: 'Instagram Graph API', desc: 'Contas profissionais, mensagens e métricas autorizadas.', endpoint: 'https://graph.instagram.com/', credential: '', active: false },
    { id: 'spotify', name: 'Spotify Web API', desc: 'Artistas, músicas, playlists e controle autorizado.', endpoint: 'https://api.spotify.com/v1/', credential: '', active: false },
    { id: 'youtube', name: 'YouTube Data API', desc: 'Pesquisa de vídeos, canais e consulta de conteúdos.', endpoint: 'https://www.googleapis.com/youtube/v3/', credential: '', active: false },
    { id: 'webhooks', name: 'Webhooks Personalizados', desc: 'Receba e dispare eventos externos em tempo real.', endpoint: '', credential: '', active: false }
  ];

  const DEPARTMENTS = [
    {
      name: 'Departamento 1 — Direção, Gestão e Arquitetura',
      desc: 'Planejamento, visão do produto, requisitos, arquitetura e supervisão técnica.',
      agents: ['1. Product Manager', '2. Gerente de Projetos (PM)', '3. Analista de Requisitos', '4. Arquiteto de Software', '5. Engenheiro de Sistemas', '6. Technical Lead', '7. Chief Technology Officer (CTO)']
    },
    {
      name: 'Departamento 2 — Inteligência Artificial e Cérebro do Ventrix',
      desc: 'Modelos de IA, engenharia de LLM, prompts, memória, RAG, avaliação, conversação e voz.',
      agents: ['8. Engenheiro de IA', '9. Engenheiro de LLM', '10. Prompt Engineer', '11. Engenheiro de Memória Artificial', '12. Engenheiro de RAG', '13. AI Evaluation Specialist', '14. Engenheiro de Conversação', '15. Engenheiro de Voz e Áudio']
    },
    {
      name: 'Departamento 3 — Sistemas Internos e Ferramentas Pessoais',
      desc: 'Carteira, gestão financeira, hábitos, produtividade, agenda, lembretes, anotações, metas, dashboard e automações.',
      agents: ['16. Dev. Sistema Financeiro', '17. Esp. Gestão Financeira', '18. Dev. Hábitos e Rotinas', '19. Esp. Produtividade', '20. Dev. Agenda e Calendário', '21. Dev. Lembretes', '22. Dev. Anotações', '23. Dev. Metas e Objetivos', '24. Dev. Painel e Dashboard', '25. Esp. Automações']
    },
    {
      name: 'Departamento 4 — Conexões, APIs e Integrações Externas',
      desc: 'APIs oficiais, Google, WhatsApp, Instagram, Spotify, YouTube, OAuth e Webhooks.',
      agents: ['26. API Integration Engineer', '27. Esp. Google APIs', '28. Esp. WhatsApp API', '29. Esp. Instagram API', '30. Esp. Spotify API', '31. Esp. YouTube API', '32. Esp. Ecossistemas', '33. Eng. OAuth', '34. Eng. Webhooks']
    },
    {
      name: 'Departamento 5 — Design, Experiência e Identidade Visual',
      desc: 'UI/UX, identidade visual, design system, motion, glassmorphism, responsividade e auditoria.',
      agents: ['35. UI Designer', '36. UX Designer', '37. Visual Designer', '38. Design System Specialist', '39. Motion Designer', '40. Esp. Glassmorphism', '41. Responsive Designer', '42. UX/UI Auditor']
    },
    {
      name: 'Departamento 6 — Programação e Infraestrutura',
      desc: 'Frontend, backend, full stack, banco de dados, segurança, DevOps e PWA.',
      agents: ['43. Frontend Developer', '44. Backend Developer', '45. Full Stack Developer', '46. Database Engineer', '47. Security Engineer', '48. DevOps Engineer', '49. PWA Developer']
    },
    {
      name: 'Departamento 7 — Testes, Qualidade e Auditoria',
      desc: 'QA manual e automatizado, caça a bugs, debugging, performance, testes mobile, code review, auditoria e release.',
      agents: ['50. QA Engineer', '51. QA Automation Engineer', '52. Bug Hunter', '53. Debugging Specialist', '54. Performance Engineer', '55. Mobile Tester', '56. Code Reviewer', '57. Software Auditor', '58. Release Manager']
    }
  ];

  function createDefaultState() {
    return {
      settings: {
        userName: '',
        tone: 'equilibrado',
        monthlyBudget: 2500,
        aiProvider: 'local',
        apiKey: '',
        apiModel: 'gemini-2.5-flash',
        apiEndpoint: '',
        speakReplies: false
      },
      chat: [
        {
          id: uid(),
          role: 'assistant',
          time: nowTime(),
          text: 'VENTRIX pronto para operar. Todos os módulos estão integrados localmente no seu dispositivo.\n\nExperimente comandos como:\n- "Registre uma despesa de R$ 50 em alimentação"\n- "Recebi 1200 salário"\n- "Nova tarefa enviar relatório"\n- "Criar hábito beber água às 08:00"\n- "Lembre que prefiro resumos curtos"\n- "Resumo do meu dia"'
        }
      ],
      memories: [],
      transactions: [],
      habits: [],
      events: [],
      tasks: [],
      reminders: [],
      goals: [],
      notes: [],
      files: [],
      automations: [
        {
          id: uid(),
          name: 'Checklist diário de manhã',
          trigger: 'Horário · 08:00',
          action: 'Criar lembrete: Revisar agenda, tarefas e hábitos do dia',
          enabled: true,
          lastRun: ''
        }
      ],
      integrations: DEFAULT_INTEGRATIONS.map((x) => ({ ...x })),
      focus: {
        sessionsCompleted: 0,
        minutesFocused: 0
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        focus: { ...base.focus, ...(parsed.focus || {}) },
        integrations: Array.isArray(parsed.integrations) && parsed.integrations.length
          ? parsed.integrations
          : base.integrations
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      toast('Armazenamento local cheio. Exporte um backup ou remova arquivos grandes.', 'danger');
    }
    updateSidebarBadges();
    updateAIStatusIndicator();
  }

  /* ---------- Navigation Config ---------- */
  const NAV_GROUPS = [
    {
      label: 'Principal',
      items: [
        { id: 'dashboard', label: 'Dashboard', sub: 'Resumo em tempo real do seu dia', icon: 'layout-dashboard' },
        { id: 'chat', label: 'Chatbot', sub: 'Inteligência central conectada aos módulos', icon: 'sparkles' },
        { id: 'voice', label: 'Voz', sub: 'Conversação por áudio e fala', icon: 'mic' }
      ]
    },
    {
      label: 'Inteligência',
      items: [
        { id: 'memory', label: 'Memória', sub: 'Informações e preferências autorizadas', icon: 'brain', badge: () => state.memories.length },
        { id: 'files', label: 'Arquivos', sub: 'Documentos locais para consulta e RAG', icon: 'folder', badge: () => state.files.length }
      ]
    },
    {
      label: 'Pessoal',
      items: [
        { id: 'wallet', label: 'Carteira', sub: 'Entradas, saídas e orçamento mensal', icon: 'wallet' },
        { id: 'habits', label: 'Hábitos', sub: 'Rotinas diárias e sequências', icon: 'repeat', badge: () => state.habits.length },
        { id: 'calendar', label: 'Agenda', sub: 'Compromissos e eventos organizados', icon: 'calendar' },
        { id: 'tasks', label: 'Tarefas', sub: 'Atividades, prioridades e prazos', icon: 'check-square', badge: () => state.tasks.filter((t) => !t.done).length },
        { id: 'reminders', label: 'Lembretes', sub: 'Alertas e notificações programadas', icon: 'bell', badge: () => state.reminders.filter((r) => !r.done).length },
        { id: 'goals', label: 'Metas', sub: 'Objetivos pessoais e progresso', icon: 'target' },
        { id: 'notes', label: 'Anotações', sub: 'Ideias, rascunhos e documentos rápidos', icon: 'file-text' },
        { id: 'productivity', label: 'Produtividade', sub: 'Timer de foco e central de organização', icon: 'clock' }
      ]
    },
    {
      label: 'Sistema',
      items: [
        { id: 'automations', label: 'Automações', sub: 'Regras e ações programadas', icon: 'zap' },
        { id: 'integrations', label: 'Integrações', sub: 'APIs oficiais e conexões externas', icon: 'plug' },
        { id: 'team', label: 'Equipe & Arquitetura', sub: '7 departamentos e 58 agentes', icon: 'layers' },
        { id: 'settings', label: 'Configurações', sub: 'IA, privacidade e backup de dados', icon: 'settings' }
      ]
    }
  ];

  const ALL_ROUTES = NAV_GROUPS.flatMap((g) => g.items);
  let currentRoute = 'dashboard';
  let calendarCursor = new Date();
  let selectedDateISO = todayISO();
  let taskFilter = 'all';
  let walletFilter = 'all';

  /* ---------- Modal ---------- */
  function openModal(title, html, onMount) {
    document.getElementById('modalTitle').textContent = title;
    const body = document.getElementById('modalBody');
    body.innerHTML = html;
    document.getElementById('modalOverlay').hidden = false;
    hydrateIcons(body);
    if (onMount) onMount(body);
  }

  function closeModal() {
    document.getElementById('modalOverlay').hidden = true;
    document.getElementById('modalBody').innerHTML = '';
  }

  /* ---------- Sidebar & Routing ---------- */
  function renderSidebar() {
    const nav = document.getElementById('sidebarNav');
    nav.innerHTML = NAV_GROUPS.map((group) => `
      <div class="nav-group">
        <div class="nav-group-label">${esc(group.label)}</div>
        ${group.items.map((item) => `
          <button class="nav-item ${item.id === currentRoute ? 'active' : ''}" data-nav="${item.id}">
            ${svgIcon(item.icon)}
            <span>${esc(item.label)}</span>
            ${item.badge ? `<span class="nav-badge" data-badge="${item.id}">${item.badge() || ''}</span>` : ''}
          </button>
        `).join('')}
      </div>
    `).join('');
    updateSidebarBadges();
  }

  function updateSidebarBadges() {
    ALL_ROUTES.forEach((item) => {
      if (!item.badge) return;
      const el = document.querySelector(`[data-badge="${item.id}"]`);
      if (!el) return;
      const count = item.badge();
      el.textContent = count > 0 ? String(count) : '';
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  }

  function updateAIStatusIndicator() {
    const dot = document.getElementById('aiStatusDot');
    const label = document.getElementById('aiStatusLabel');
    const sub = document.getElementById('aiStatusSub');
    if (state.settings.aiProvider !== 'local' && state.settings.apiKey) {
      dot.classList.add('api-mode');
      label.textContent = state.settings.aiProvider === 'gemini' ? 'Gemini API Ativa' : 'API Externa Ativa';
      sub.textContent = state.settings.apiModel || 'Conectado';
    } else {
      dot.classList.remove('api-mode');
      label.textContent = 'Motor Local Ativo';
      sub.textContent = 'Privacidade total no dispositivo';
    }
  }

  function toggleMobileSidebar(open) {
    document.getElementById('sidebar').classList.toggle('open', open);
    document.getElementById('sidebarBackdrop').classList.toggle('open', open);
  }

  function navigate(route) {
    const info = ALL_ROUTES.find((r) => r.id === route) || ALL_ROUTES[0];
    currentRoute = info.id;
    document.getElementById('topbarTitle').textContent = info.label;
    document.getElementById('topbarSubtitle').textContent = info.sub;

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === currentRoute);
    });
    document.querySelectorAll('.bottom-nav-item[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === currentRoute);
    });
    toggleMobileSidebar(false);
    renderView();
  }

  /* ---------- Analytics & Charts (pure SVG) ---------- */
  function getWalletStats() {
    const monthPrefix = todayISO().slice(0, 7);
    let income = 0;
    let expense = 0;
    let monthExpense = 0;
    const byCategory = {};
    state.transactions.forEach((tx) => {
      const amount = Number(tx.amount) || 0;
      if (tx.type === 'income') income += amount;
      else {
        expense += amount;
        if ((tx.date || '').startsWith(monthPrefix)) monthExpense += amount;
        const cat = tx.category || 'Geral';
        byCategory[cat] = (byCategory[cat] || 0) + amount;
      }
    });
    return { income, expense, balance: income - expense, monthExpense, byCategory };
  }

  function renderCategoryChart(byCategory) {
    const entries = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (!entries.length) {
      return `<div class="empty-state">${svgIcon('wallet')}<div>Sem despesas registradas para gerar o gráfico.</div></div>`;
    }
    const max = Math.max(...entries.map((e) => e[1]), 1);
    const colors = ['#38bdf8', '#6366f1', '#22d3ee', '#34d399', '#fbbf24'];
    return `
      <div class="item-list">
        ${entries.map(([cat, val], idx) => `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:5px;">
              <span>${esc(cat)}</span>
              <span class="tabular-nums">${fmtBRL(val)}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${Math.max(4, Math.round((val / max) * 100))}%;background:${colors[idx % colors.length]};"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  /* ---------- Views ---------- */
  function renderView() {
    const main = document.getElementById('mainContent');
    switch (currentRoute) {
      case 'dashboard': main.innerHTML = viewDashboard(); break;
      case 'chat': main.innerHTML = viewChat(); break;
      case 'voice': main.innerHTML = viewVoice(); break;
      case 'memory': main.innerHTML = viewMemory(); break;
      case 'files': main.innerHTML = viewFiles(); break;
      case 'wallet': main.innerHTML = viewWallet(); break;
      case 'habits': main.innerHTML = viewHabits(); break;
      case 'calendar': main.innerHTML = viewCalendar(); break;
      case 'tasks': main.innerHTML = viewTasks(); break;
      case 'reminders': main.innerHTML = viewReminders(); break;
      case 'goals': main.innerHTML = viewGoals(); break;
      case 'notes': main.innerHTML = viewNotes(); break;
      case 'productivity': main.innerHTML = viewProductivity(); break;
      case 'automations': main.innerHTML = viewAutomations(); break;
      case 'integrations': main.innerHTML = viewIntegrations(); break;
      case 'team': main.innerHTML = viewTeam(); break;
      case 'settings': main.innerHTML = viewSettings(); break;
      default: main.innerHTML = viewDashboard();
    }
    hydrateIcons(main);
    bindViewEvents();
    if (currentRoute === 'chat') {
      const box = document.getElementById('chatMessages');
      if (box) box.scrollTop = box.scrollHeight;
    }
  }

  function viewDashboard() {
    const stats = getWalletStats();
    const today = todayISO();
    const pendingTasks = state.tasks.filter((t) => !t.done);
    const habitsDone = state.habits.filter((h) => h.lastDone === today).length;
    const todayEvents = state.events.filter((e) => e.date === today).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    const activeReminders = state.reminders.filter((r) => !r.done);
    const budget = Number(state.settings.monthlyBudget) || 0;
    const budgetPct = budget > 0 ? Math.min(100, Math.round((stats.monthExpense / budget) * 100)) : 0;

    return `
      <div class="grid-metrics">
        <div class="glass-panel metric-card">
          <div class="metric-top">
            <span>Saldo da Carteira</span>
            <span class="metric-icon ${stats.balance >= 0 ? 'success' : 'danger'}">${svgIcon('wallet')}</span>
          </div>
          <div class="metric-value ${stats.balance >= 0 ? 'text-success' : 'text-danger'}">${fmtBRL(stats.balance)}</div>
          <div class="metric-foot">Entradas: ${fmtBRL(stats.income)} · Saídas: ${fmtBRL(stats.expense)}</div>
        </div>
        <div class="glass-panel metric-card">
          <div class="metric-top">
            <span>Orçamento Mensal</span>
            <span class="metric-icon ${budgetPct > 85 ? 'danger' : 'warning'}">${svgIcon('trending-down')}</span>
          </div>
          <div class="metric-value">${budgetPct}%</div>
          <div class="progress-track"><div class="progress-fill ${budgetPct > 85 ? 'danger' : ''}" style="width:${budgetPct}%"></div></div>
          <div class="metric-foot">${fmtBRL(stats.monthExpense)} de ${fmtBRL(budget)}</div>
        </div>
        <div class="glass-panel metric-card">
          <div class="metric-top">
            <span>Hábitos Hoje</span>
            <span class="metric-icon">${svgIcon('repeat')}</span>
          </div>
          <div class="metric-value">${habitsDone}/${state.habits.length}</div>
          <div class="metric-foot">${state.habits.length ? 'Sequência diária ativa' : 'Crie seu primeiro hábito'}</div>
        </div>
        <div class="glass-panel metric-card">
          <div class="metric-top">
            <span>Tarefas Pendentes</span>
            <span class="metric-icon">${svgIcon('check-square')}</span>
          </div>
          <div class="metric-value">${pendingTasks.length}</div>
          <div class="metric-foot">${activeReminders.length} lembrete(s) ativo(s)</div>
        </div>
      </div>

      <div class="glass-panel card mb-16">
        <div class="card-header">
          <div class="card-title">${svgIcon('zap')}<span>Acesso Rápido</span></div>
        </div>
        <div class="quick-grid">
          <button class="quick-tile" data-nav="chat">${svgIcon('sparkles')}<span>Abrir Chatbot</span></button>
          <button class="quick-tile" data-nav="voice">${svgIcon('mic')}<span>Comando Voz</span></button>
          <button class="quick-tile" data-quick="expense">${svgIcon('trending-down')}<span>Nova Despesa</span></button>
          <button class="quick-tile" data-quick="task">${svgIcon('plus')}<span>Nova Tarefa</span></button>
          <button class="quick-tile" data-quick="event">${svgIcon('calendar')}<span>Novo Evento</span></button>
          <button class="quick-tile" data-quick="memory">${svgIcon('brain')}<span>Salvar Memória</span></button>
        </div>
      </div>

      <div class="grid-2">
        <div class="glass-panel card">
          <div class="card-header">
            <div class="card-title">${svgIcon('calendar')}<span>Agenda de Hoje</span></div>
            <button class="btn btn-sm btn-ghost" data-nav="calendar">Ver tudo</button>
          </div>
          ${todayEvents.length ? `
            <div class="item-list">
              ${todayEvents.slice(0, 4).map((e) => `
                <div class="item-row">
                  <div class="item-main">
                    <div class="item-title">${esc(e.title)}</div>
                    <div class="item-meta"><span>${esc(e.time || 'Dia todo')}</span>${e.location ? `<span>${esc(e.location)}</span>` : ''}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state">${svgIcon('calendar')}<div>Nenhum compromisso agendado para hoje.</div></div>`}
        </div>

        <div class="glass-panel card">
          <div class="card-header">
            <div class="card-title">${svgIcon('wallet')}<span>Gastos por Categoria</span></div>
            <button class="btn btn-sm btn-ghost" data-nav="wallet">Carteira</button>
          </div>
          ${renderCategoryChart(stats.byCategory)}
        </div>

        <div class="glass-panel card">
          <div class="card-header">
            <div class="card-title">${svgIcon('check-square')}<span>Próximas Tarefas</span></div>
            <button class="btn btn-sm btn-ghost" data-nav="tasks">Ver tudo</button>
          </div>
          ${pendingTasks.length ? `
            <div class="item-list">
              ${pendingTasks.slice(0, 4).map((t) => `
                <div class="item-row">
                  <button class="check-btn" data-toggle-task="${t.id}" aria-label="Concluir tarefa"></button>
                  <div class="item-main">
                    <div class="item-title">${esc(t.title)}</div>
                    <div class="item-meta">
                      <span class="badge ${t.priority === 'alta' ? 'badge-danger' : t.priority === 'media' ? 'badge-warning' : 'badge-neutral'}">${esc(t.priority)}</span>
                      ${t.due ? `<span>${fmtDate(t.due)}</span>` : ''}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state">${svgIcon('check-square')}<div>Tudo em dia. Nenhuma tarefa pendente.</div></div>`}
        </div>

        <div class="glass-panel card">
          <div class="card-header">
            <div class="card-title">${svgIcon('target')}<span>Metas em Andamento</span></div>
            <button class="btn btn-sm btn-ghost" data-nav="goals">Ver tudo</button>
          </div>
          ${state.goals.length ? `
            <div class="item-list">
              ${state.goals.slice(0, 3).map((g) => {
                const pct = Math.min(100, Math.round(((g.current || 0) / Math.max(g.target || 1, 1)) * 100));
                return `
                  <div class="item-row" style="flex-direction:column;align-items:stretch;gap:8px;">
                    <div style="display:flex;justify-content:space-between;gap:8px;">
                      <span class="item-title">${esc(g.title)}</span>
                      <span class="badge badge-accent tabular-nums">${pct}%</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill success" style="width:${pct}%"></div></div>
                    <div class="item-meta tabular-nums">${g.current || 0} / ${g.target || 0} ${esc(g.unit || '')}</div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="empty-state">${svgIcon('target')}<div>Nenhuma meta cadastrada ainda.</div></div>`}
        </div>
      </div>
    `;
  }

  function viewChat() {
    const suggestions = [
      'Registre uma despesa de R$ 50 em alimentação',
      'Nova tarefa revisar orçamento',
      'Criar hábito beber 2L de água às 09:00',
      'Resumo do meu dia'
    ];
    return `
      <div class="glass-panel chat-shell">
        <div class="chat-messages" id="chatMessages">
          ${state.chat.map((m) => `
            <div class="chat-bubble ${m.role}">
              <div>${esc(m.text)}</div>
              <div class="chat-bubble-meta"><span>${m.role === 'assistant' ? 'VENTRIX' : 'Você'}</span><span>${esc(m.time || '')}</span></div>
            </div>
          `).join('')}
        </div>
        <div class="chat-suggestions">
          ${suggestions.map((s) => `<button class="filter-chip" data-suggest="${esc(s)}">${esc(s)}</button>`).join('')}
        </div>
        <form class="chat-composer" id="chatForm">
          <button type="button" class="icon-btn" data-nav="voice" title="Usar voz">${svgIcon('mic')}</button>
          <input class="input" id="chatInput" type="text" placeholder="Digite um comando ou pergunta para o VENTRIX..." autocomplete="off">
          <button type="button" class="icon-btn" id="clearChatBtn" title="Limpar conversa">${svgIcon('trash')}</button>
          <button type="submit" class="btn btn-primary">${svgIcon('send')}<span>Enviar</span></button>
        </form>
      </div>
    `;
  }

  function viewVoice() {
    const supported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    return `
      <div class="glass-panel voice-stage">
        <button class="voice-orb" id="voiceOrbBtn" aria-label="Iniciar escuta por voz">
          ${svgIcon('mic')}
        </button>
        <div>
          <h2 id="voiceStatusTitle">${supported ? 'Toque no núcleo para falar' : 'Reconhecimento de voz indisponível neste navegador'}</h2>
          <p class="text-muted mt-12" id="voiceStatusDesc">
            ${supported
              ? 'Fale comandos como "registre uma despesa de 40 reais" ou "qual meu saldo?" e o VENTRIX executará diretamente.'
              : 'Use a entrada de texto abaixo para testar comandos com resposta em áudio (SpeechSynthesis).'}
          </p>
        </div>
        <div style="width:100%;max-width:540px;">
          <form class="form-stack" id="voiceTextForm">
            <div style="display:flex;gap:8px;">
              <input class="input" id="voiceTextInput" type="text" placeholder="Ou digite para ouvir a resposta do VENTRIX...">
              <button type="submit" class="btn btn-primary">${svgIcon('volume')}<span>Falar</span></button>
            </div>
          </form>
          <div class="glass-panel card mt-16" style="text-align:left;" id="voiceOutputBox">
            <div class="item-meta">Última interação</div>
            <p class="mt-12" id="voiceOutputText">${esc(state.chat[state.chat.length - 1]?.text || 'Aguardando comando.')}</p>
          </div>
        </div>
      </div>
    `;
  }

  function viewMemory() {
    return `
      <div class="section-toolbar">
        <div class="toolbar-group">
          <input class="input" id="memorySearch" placeholder="Buscar na memória..." style="max-width:260px;">
        </div>
        <button class="btn btn-primary" id="addMemoryBtn">${svgIcon('plus')}<span>Nova Memória</span></button>
      </div>
      <div class="grid-cards" id="memoryList">
        ${renderMemoryItems(state.memories)}
      </div>
    `;
  }

  function renderMemoryItems(list) {
    if (!list.length) {
      return `<div class="glass-panel empty-state" style="grid-column:1/-1;">${svgIcon('brain')}<div>Nenhuma memória salva. Diga no chat "lembre que..." ou clique em Nova Memória.</div></div>`;
    }
    return list.map((m) => `
      <div class="glass-panel card">
        <div class="card-header">
          <span class="badge badge-accent">${esc(m.category || 'Geral')}</span>
          <div style="display:flex;gap:4px;">
            <button class="icon-btn" style="width:32px;height:32px;" data-edit-memory="${m.id}" title="Editar">${svgIcon('edit')}</button>
            <button class="icon-btn" style="width:32px;height:32px;" data-del-memory="${m.id}" title="Excluir">${svgIcon('trash')}</button>
          </div>
        </div>
        <p style="font-size:0.9rem;">${esc(m.content)}</p>
        <div class="item-meta mt-12"><span>Atualizado em ${esc(fmtDate(m.date))}</span></div>
      </div>
    `).join('');
  }

  function viewFiles() {
    return `
      <div class="section-toolbar">
        <div class="toolbar-group">
          <input class="input" id="fileSearch" placeholder="Consultar base local (RAG)..." style="max-width:280px;">
        </div>
        <div class="toolbar-group">
          <label class="btn" style="cursor:pointer;">
            ${svgIcon('upload')}<span>Importar .txt / .md</span>
            <input type="file" id="fileUploadInput" accept=".txt,.md,.csv,.json" hidden>
          </label>
          <button class="btn btn-primary" id="addFileBtn">${svgIcon('plus')}<span>Novo Documento</span></button>
        </div>
      </div>
      <div class="grid-cards" id="fileList">
        ${renderFileItems(state.files)}
      </div>
    `;
  }

  function renderFileItems(list) {
    if (!list.length) {
      return `<div class="glass-panel empty-state" style="grid-column:1/-1;">${svgIcon('folder')}<div>Nenhum documento armazenado. O Chatbot consulta este cofre automaticamente ao responder.</div></div>`;
    }
    return list.map((f) => `
      <div class="glass-panel card">
        <div class="card-header">
          <div class="card-title">${svgIcon('file-text')}<span>${esc(f.name)}</span></div>
          <button class="icon-btn" style="width:32px;height:32px;" data-del-file="${f.id}">${svgIcon('trash')}</button>
        </div>
        <p class="text-muted" style="font-size:0.84rem;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;">${esc(f.content)}</p>
        <div class="item-meta mt-12"><span class="badge badge-neutral">${esc(f.size || 'Texto')}</span><span>${fmtDate(f.date)}</span></div>
      </div>
    `).join('');
  }

  function viewWallet() {
    const stats = getWalletStats();
    const filtered = state.transactions
      .filter((t) => walletFilter === 'all' || t.type === walletFilter)
      .slice()
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    return `
      <div class="grid-metrics">
        <div class="glass-panel metric-card">
          <div class="metric-top"><span>Saldo Total</span><span class="metric-icon">${svgIcon('wallet')}</span></div>
          <div class="metric-value ${stats.balance >= 0 ? 'text-success' : 'text-danger'}">${fmtBRL(stats.balance)}</div>
        </div>
        <div class="glass-panel metric-card">
          <div class="metric-top"><span>Entradas</span><span class="metric-icon success">${svgIcon('trending-up')}</span></div>
          <div class="metric-value text-success">${fmtBRL(stats.income)}</div>
        </div>
        <div class="glass-panel metric-card">
          <div class="metric-top"><span>Saídas</span><span class="metric-icon danger">${svgIcon('trending-down')}</span></div>
          <div class="metric-value text-danger">${fmtBRL(stats.expense)}</div>
        </div>
      </div>

      <div class="section-toolbar">
        <div class="toolbar-group">
          <button class="filter-chip ${walletFilter === 'all' ? 'active' : ''}" data-wfilter="all">Todas</button>
          <button class="filter-chip ${walletFilter === 'income' ? 'active' : ''}" data-wfilter="income">Entradas</button>
          <button class="filter-chip ${walletFilter === 'expense' ? 'active' : ''}" data-wfilter="expense">Saídas</button>
        </div>
        <button class="btn btn-primary" id="addTxBtn">${svgIcon('plus')}<span>Nova Movimentação</span></button>
      </div>

      <div class="grid-2">
        <div class="glass-panel card">
          <div class="card-header"><div class="card-title">${svgIcon('wallet')}<span>Movimentações</span></div></div>
          ${filtered.length ? `
            <div class="item-list">
              ${filtered.map((tx) => `
                <div class="item-row">
                  <div class="item-main">
                    <div class="item-title">${esc(tx.description)}</div>
                    <div class="item-meta"><span class="badge badge-neutral">${esc(tx.category || 'Geral')}</span><span>${fmtDate(tx.date)}</span></div>
                  </div>
                  <span class="tx-amount ${tx.type === 'income' ? 'text-success' : 'text-danger'}">${tx.type === 'income' ? '+' : '-'}${fmtBRL(tx.amount)}</span>
                  <button class="icon-btn" style="width:32px;height:32px;" data-del-tx="${tx.id}">${svgIcon('trash')}</button>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state">${svgIcon('wallet')}<div>Nenhuma movimentação encontrada.</div></div>`}
        </div>
        <div class="glass-panel card">
          <div class="card-header"><div class="card-title">${svgIcon('trending-down')}<span>Categorias de Despesa</span></div></div>
          ${renderCategoryChart(stats.byCategory)}
        </div>
      </div>
    `;
  }

  function viewHabits() {
    const today = todayISO();
    return `
      <div class="section-toolbar">
        <span class="text-muted">Marque os hábitos concluídos hoje (${fmtDate(today)})</span>
        <button class="btn btn-primary" id="addHabitBtn">${svgIcon('plus')}<span>Novo Hábito</span></button>
      </div>
      <div class="grid-cards">
        ${state.habits.length ? state.habits.map((h) => {
          const done = h.lastDone === today;
          return `
            <div class="glass-panel card">
              <div class="card-header">
                <div style="display:flex;align-items:center;gap:10px;">
                  <button class="check-btn ${done ? 'checked' : ''}" data-toggle-habit="${h.id}">${done ? svgIcon('check') : ''}</button>
                  <div class="item-title ${done ? 'done' : ''}">${esc(h.title)}</div>
                </div>
                <button class="icon-btn" style="width:32px;height:32px;" data-del-habit="${h.id}">${svgIcon('trash')}</button>
              </div>
              <div class="item-meta">
                <span class="badge badge-accent">${esc(h.frequency || 'Diário')}</span>
                ${h.time ? `<span>${esc(h.time)}</span>` : ''}
                <span class="badge badge-success tabular-nums">${h.streak || 0} dia(s)</span>
              </div>
            </div>
          `;
        }).join('') : `<div class="glass-panel empty-state" style="grid-column:1/-1;">${svgIcon('repeat')}<div>Nenhum hábito criado ainda.</div></div>`}
      </div>
    `;
  }

  function viewCalendar() {
    const year = calendarCursor.getFullYear();
    const month = calendarCursor.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthLabel = calendarCursor.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    const eventDates = new Set(state.events.map((e) => e.date));
    const dayEvents = state.events.filter((e) => e.date === selectedDateISO).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    const dows = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const today = todayISO();

    let cells = dows.map((d) => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < firstDay; i++) cells += `<div class="cal-day muted"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const cls = ['cal-day'];
      if (iso === today) cls.push('today');
      if (iso === selectedDateISO) cls.push('selected');
      cells += `<button class="${cls.join(' ')}" data-pick-date="${iso}"><span>${d}</span>${eventDates.has(iso) ? '<span class="cal-dot"></span>' : ''}</button>`;
    }

    return `
      <div class="grid-2">
        <div class="glass-panel card">
          <div class="calendar-header">
            <button class="icon-btn" id="calPrevBtn">${svgIcon('chevron-left')}</button>
            <strong style="text-transform:capitalize;">${esc(monthLabel)}</strong>
            <button class="icon-btn" id="calNextBtn">${svgIcon('chevron-right')}</button>
          </div>
          <div class="calendar-grid">${cells}</div>
        </div>
        <div class="glass-panel card">
          <div class="card-header">
            <div class="card-title">${svgIcon('calendar')}<span>${fmtDate(selectedDateISO)}</span></div>
            <button class="btn btn-primary btn-sm" id="addEventBtn">${svgIcon('plus')}<span>Evento</span></button>
          </div>
          ${dayEvents.length ? `
            <div class="item-list">
              ${dayEvents.map((e) => `
                <div class="item-row">
                  <div class="item-main">
                    <div class="item-title">${esc(e.title)}</div>
                    <div class="item-meta"><span>${esc(e.time || 'Dia todo')}</span>${e.location ? `<span>${esc(e.location)}</span>` : ''}</div>
                  </div>
                  <button class="icon-btn" style="width:32px;height:32px;" data-del-event="${e.id}">${svgIcon('trash')}</button>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state">${svgIcon('calendar')}<div>Nenhum evento nesta data.</div></div>`}
        </div>
      </div>
    `;
  }

  function viewTasks() {
    const filtered = state.tasks.filter((t) => {
      if (taskFilter === 'pending') return !t.done;
      if (taskFilter === 'done') return t.done;
      if (taskFilter === 'high') return t.priority === 'alta' && !t.done;
      return true;
    });

    return `
      <div class="section-toolbar">
        <div class="toolbar-group">
          <button class="filter-chip ${taskFilter === 'all' ? 'active' : ''}" data-tfilter="all">Todas</button>
          <button class="filter-chip ${taskFilter === 'pending' ? 'active' : ''}" data-tfilter="pending">Pendentes</button>
          <button class="filter-chip ${taskFilter === 'high' ? 'active' : ''}" data-tfilter="high">Alta Prioridade</button>
          <button class="filter-chip ${taskFilter === 'done' ? 'active' : ''}" data-tfilter="done">Concluídas</button>
        </div>
        <button class="btn btn-primary" id="addTaskBtn">${svgIcon('plus')}<span>Nova Tarefa</span></button>
      </div>
      <div class="glass-panel card">
        ${filtered.length ? `
          <div class="item-list">
            ${filtered.map((t) => `
              <div class="item-row">
                <button class="check-btn ${t.done ? 'checked' : ''}" data-toggle-task="${t.id}">${t.done ? svgIcon('check') : ''}</button>
                <div class="item-main">
                  <div class="item-title ${t.done ? 'done' : ''}">${esc(t.title)}</div>
                  <div class="item-meta">
                    <span class="badge ${t.priority === 'alta' ? 'badge-danger' : t.priority === 'media' ? 'badge-warning' : 'badge-neutral'}">${esc(t.priority)}</span>
                    ${t.category ? `<span class="badge badge-accent">${esc(t.category)}</span>` : ''}
                    ${t.due ? `<span>${fmtDate(t.due)}</span>` : ''}
                  </div>
                </div>
                <button class="icon-btn" style="width:32px;height:32px;" data-del-task="${t.id}">${svgIcon('trash')}</button>
              </div>
            `).join('')}
          </div>
        ` : `<div class="empty-state">${svgIcon('check-square')}<div>Nenhuma tarefa para este filtro.</div></div>`}
      </div>
    `;
  }

  function viewReminders() {
    return `
      <div class="section-toolbar">
        <button class="btn" id="notifyPermBtn">${svgIcon('bell')}<span>Ativar Notificações do Navegador</span></button>
        <button class="btn btn-primary" id="addReminderBtn">${svgIcon('plus')}<span>Novo Lembrete</span></button>
      </div>
      <div class="glass-panel card">
        ${state.reminders.length ? `
          <div class="item-list">
            ${state.reminders.map((r) => `
              <div class="item-row">
                <button class="check-btn ${r.done ? 'checked' : ''}" data-toggle-reminder="${r.id}">${r.done ? svgIcon('check') : ''}</button>
                <div class="item-main">
                  <div class="item-title ${r.done ? 'done' : ''}">${esc(r.title)}</div>
                  <div class="item-meta"><span>${fmtDate(r.date)}</span><span>${esc(r.time || '')}</span></div>
                </div>
                <button class="icon-btn" style="width:32px;height:32px;" data-del-reminder="${r.id}">${svgIcon('trash')}</button>
              </div>
            `).join('')}
          </div>
        ` : `<div class="empty-state">${svgIcon('bell')}<div>Nenhum lembrete agendado.</div></div>`}
      </div>
    `;
  }

  function viewGoals() {
    return `
      <div class="section-toolbar">
        <span class="text-muted">Acompanhe objetivos pessoais com progresso numérico</span>
        <button class="btn btn-primary" id="addGoalBtn">${svgIcon('plus')}<span>Nova Meta</span></button>
      </div>
      <div class="grid-cards">
        ${state.goals.length ? state.goals.map((g) => {
          const pct = Math.min(100, Math.round(((g.current || 0) / Math.max(g.target || 1, 1)) * 100));
          return `
            <div class="glass-panel card">
              <div class="card-header">
                <div class="card-title">${svgIcon('target')}<span>${esc(g.title)}</span></div>
                <button class="icon-btn" style="width:32px;height:32px;" data-del-goal="${g.id}">${svgIcon('trash')}</button>
              </div>
              <div class="progress-track mb-12"><div class="progress-fill success" style="width:${pct}%"></div></div>
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="text-muted tabular-nums" style="font-size:0.82rem;">${g.current || 0} / ${g.target || 0} ${esc(g.unit || '')} (${pct}%)</span>
                <button class="btn btn-sm" data-inc-goal="${g.id}">${svgIcon('plus')}<span>Avançar</span></button>
              </div>
              ${g.deadline ? `<div class="item-meta mt-12"><span>Prazo: ${fmtDate(g.deadline)}</span></div>` : ''}
            </div>
          `;
        }).join('') : `<div class="glass-panel empty-state" style="grid-column:1/-1;">${svgIcon('target')}<div>Nenhuma meta criada ainda.</div></div>`}
      </div>
    `;
  }

  function viewNotes() {
    return `
      <div class="section-toolbar">
        <input class="input" id="noteSearch" placeholder="Pesquisar anotações..." style="max-width:260px;">
        <button class="btn btn-primary" id="addNoteBtn">${svgIcon('plus')}<span>Nova Anotação</span></button>
      </div>
      <div class="grid-cards" id="noteList">
        ${renderNoteItems(state.notes)}
      </div>
    `;
  }

  function renderNoteItems(list) {
    if (!list.length) {
      return `<div class="glass-panel empty-state" style="grid-column:1/-1;">${svgIcon('file-text')}<div>Nenhuma anotação criada ainda.</div></div>`;
    }
    return list.map((n) => `
      <div class="glass-panel card">
        <div class="card-header">
          <div class="card-title">${svgIcon('file-text')}<span>${esc(n.title)}</span></div>
          <div style="display:flex;gap:4px;">
            <button class="icon-btn" style="width:32px;height:32px;" data-edit-note="${n.id}">${svgIcon('edit')}</button>
            <button class="icon-btn" style="width:32px;height:32px;" data-del-note="${n.id}">${svgIcon('trash')}</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:0.86rem;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;">${esc(n.content)}</p>
        <div class="item-meta mt-12">${n.tag ? `<span class="badge badge-accent">${esc(n.tag)}</span>` : ''}<span>${fmtDate(n.date)}</span></div>
      </div>
    `).join('');
  }

  let timerState = { seconds: 25 * 60, running: false, interval: null, mode: 'Foco (25 min)' };

  function fmtTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function viewProductivity() {
    const highTasks = state.tasks.filter((t) => !t.done && t.priority === 'alta');
    return `
      <div class="grid-2">
        <div class="glass-panel card" style="text-align:center;">
          <div class="card-header" style="justify-content:center;">
            <div class="card-title">${svgIcon('clock')}<span>Timer de Foco — ${esc(timerState.mode)}</span></div>
          </div>
          <div class="timer-display" id="timerDisplay">${fmtTimer(timerState.seconds)}</div>
          <div class="toolbar-group" style="justify-content:center;margin-bottom:14px;">
            <button class="filter-chip" data-timer-set="1500" data-timer-label="Foco (25 min)">25m</button>
            <button class="filter-chip" data-timer-set="900" data-timer-label="Sprint (15 min)">15m</button>
            <button class="filter-chip" data-timer-set="300" data-timer-label="Pausa (5 min)">5m</button>
          </div>
          <div class="toolbar-group" style="justify-content:center;">
            <button class="btn btn-primary" id="timerToggleBtn">${svgIcon(timerState.running ? 'pause' : 'play')}<span>${timerState.running ? 'Pausar' : 'Iniciar'}</span></button>
            <button class="btn" id="timerResetBtn">${svgIcon('refresh')}<span>Reiniciar</span></button>
          </div>
          <div class="item-meta mt-16" style="justify-content:center;">
            <span>Sessões concluídas: <strong class="tabular-nums">${state.focus.sessionsCompleted}</strong></span>
            <span>Minutos focados: <strong class="tabular-nums">${state.focus.minutesFocused}</strong></span>
          </div>
        </div>
        <div class="glass-panel card">
          <div class="card-header"><div class="card-title">${svgIcon('check-square')}<span>Prioridade Máxima</span></div></div>
          ${highTasks.length ? `
            <div class="item-list">
              ${highTasks.map((t) => `
                <div class="item-row">
                  <button class="check-btn" data-toggle-task="${t.id}"></button>
                  <div class="item-main"><div class="item-title">${esc(t.title)}</div></div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state">${svgIcon('check-square')}<div>Nenhuma tarefa de alta prioridade pendente.</div></div>`}
        </div>
      </div>
    `;
  }

  function viewAutomations() {
    return `
      <div class="section-toolbar">
        <span class="text-muted">Regras condicionais para executar ações automaticamente ou sob demanda</span>
        <button class="btn btn-primary" id="addAutoBtn">${svgIcon('plus')}<span>Nova Regra</span></button>
      </div>
      <div class="grid-cards">
        ${state.automations.length ? state.automations.map((a) => `
          <div class="glass-panel card">
            <div class="card-header">
              <div class="card-title">${svgIcon('zap')}<span>${esc(a.name)}</span></div>
              <label class="switch">
                <input type="checkbox" ${a.enabled ? 'checked' : ''} data-toggle-auto="${a.id}">
                <span class="switch-slider"></span>
              </label>
            </div>
            <p class="text-muted" style="font-size:0.84rem;"><strong>Gatilho:</strong> ${esc(a.trigger)}</p>
            <p class="text-muted mt-12" style="font-size:0.84rem;"><strong>Ação:</strong> ${esc(a.action)}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;">
              <button class="btn btn-sm" data-run-auto="${a.id}">${svgIcon('play')}<span>Executar agora</span></button>
              <button class="icon-btn" style="width:32px;height:32px;" data-del-auto="${a.id}">${svgIcon('trash')}</button>
            </div>
            ${a.lastRun ? `<div class="item-meta mt-12"><span>Última execução: ${esc(a.lastRun)}</span></div>` : ''}
          </div>
        `).join('') : `<div class="glass-panel empty-state" style="grid-column:1/-1;">${svgIcon('zap')}<div>Nenhuma automação configurada.</div></div>`}
      </div>
    `;
  }

  function viewIntegrations() {
    return `
      <div class="glass-panel card mb-16">
        <div class="card-title">${svgIcon('shield')}<span>Conexões Oficiais e Controle de Privacidade</span></div>
        <p class="text-muted mt-12" style="font-size:0.86rem;">
          As credenciais cadastradas ficam armazenadas exclusivamente no seu navegador. Nenhuma integração simula conexão ativa sem uma chave ou endpoint informado por você.
        </p>
      </div>
      <div class="grid-cards">
        ${state.integrations.map((intg) => `
          <div class="glass-panel card">
            <div class="card-header">
              <div class="card-title">${svgIcon('plug')}<span>${esc(intg.name)}</span></div>
              <span class="badge ${intg.active && intg.credential ? 'badge-success' : 'badge-neutral'}">${intg.active && intg.credential ? 'Configurado' : 'Inativo'}</span>
            </div>
            <p class="text-muted" style="font-size:0.84rem;min-height:40px;">${esc(intg.desc)}</p>
            <div style="display:flex;gap:8px;margin-top:14px;">
              <button class="btn btn-sm btn-primary" data-cfg-intg="${intg.id}">Configurar API</button>
              ${intg.credential ? `<button class="btn btn-sm btn-danger" data-revoke-intg="${intg.id}">Revogar</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function viewTeam() {
    return `
      <div class="section-toolbar">
        <span class="text-muted">Estrutura completa de 7 departamentos e 58 agentes especializados do projeto VENTRIX</span>
        <input class="input" id="teamSearch" placeholder="Filtrar agente ou departamento..." style="max-width:260px;">
      </div>
      <div class="grid-2" id="teamGrid">
        ${DEPARTMENTS.map((d) => `
          <div class="glass-panel card dept-card" data-dept-search="${esc((d.name + ' ' + d.desc + ' ' + d.agents.join(' ')).toLowerCase())}">
            <div class="card-title">${svgIcon('layers')}<span>${esc(d.name)}</span></div>
            <p class="text-muted" style="font-size:0.84rem;">${esc(d.desc)}</p>
            <div class="agent-chip-list">
              ${d.agents.map((a) => `<span class="badge badge-neutral">${esc(a)}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function viewSettings() {
    return `
      <div class="grid-2">
        <form class="glass-panel card form-stack" id="settingsForm">
          <div class="card-title">${svgIcon('sparkles')}<span>Inteligência Artificial & Perfil</span></div>
          <div class="field">
            <label for="cfgUserName">Seu nome (opcional)</label>
            <input class="input" id="cfgUserName" value="${esc(state.settings.userName)}" placeholder="Como o VENTRIX deve chamar você">
          </div>
          <div class="form-row">
            <div class="field">
              <label for="cfgBudget">Orçamento Mensal (R$)</label>
              <input class="input" id="cfgBudget" type="number" step="0.01" value="${esc(state.settings.monthlyBudget)}">
            </div>
            <div class="field">
              <label for="cfgTone">Tom de resposta</label>
              <select class="select" id="cfgTone">
                <option value="equilibrado" ${state.settings.tone === 'equilibrado' ? 'selected' : ''}>Equilibrado</option>
                <option value="direto" ${state.settings.tone === 'direto' ? 'selected' : ''}>Direto e objetivo</option>
                <option value="detalhado" ${state.settings.tone === 'detalhado' ? 'selected' : ''}>Detalhado</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="cfgProvider">Motor de IA</label>
            <select class="select" id="cfgProvider">
              <option value="local" ${state.settings.aiProvider === 'local' ? 'selected' : ''}>Motor Local Integrado (Offline)</option>
              <option value="gemini" ${state.settings.aiProvider === 'gemini' ? 'selected' : ''}>Google Gemini API (chave própria)</option>
              <option value="openai" ${state.settings.aiProvider === 'openai' ? 'selected' : ''}>API Compatível com OpenAI (chave própria)</option>
            </select>
          </div>
          <div class="field">
            <label for="cfgApiKey">Chave de API (salva localmente no navegador)</label>
            <input class="input" id="cfgApiKey" type="password" value="${esc(state.settings.apiKey)}" placeholder="Opcional para uso externo">
          </div>
          <div class="form-row">
            <div class="field">
              <label for="cfgModel">Modelo</label>
              <input class="input" id="cfgModel" value="${esc(state.settings.apiModel)}" placeholder="gemini-2.5-flash">
            </div>
            <div class="field">
              <label for="cfgEndpoint">Endpoint (apenas OpenAI compatível)</label>
              <input class="input" id="cfgEndpoint" value="${esc(state.settings.apiEndpoint)}" placeholder="https://api.openai.com/v1/chat/completions">
            </div>
          </div>
          <label style="display:flex;align-items:center;gap:10px;font-size:0.86rem;cursor:pointer;">
            <input type="checkbox" id="cfgSpeak" ${state.settings.speakReplies ? 'checked' : ''}>
            <span>Ler respostas do Chatbot em voz alta</span>
          </label>
          <button type="submit" class="btn btn-primary">Salvar Configurações</button>
        </form>

        <div class="glass-panel card form-stack">
          <div class="card-title">${svgIcon('shield')}<span>Backup, Privacidade e Dados</span></div>
          <p class="text-muted" style="font-size:0.86rem;">
            Exporte todos os seus dados em formato JSON para backup seguro ou restaure um arquivo anterior. Tudo permanece sob o seu controle.
          </p>
          <button type="button" class="btn" id="exportBackupBtn">${svgIcon('download')}<span>Exportar Backup (.json)</span></button>
          <label class="btn" style="cursor:pointer;">
            ${svgIcon('upload')}<span>Importar Backup (.json)</span>
            <input type="file" id="importBackupInput" accept=".json" hidden>
          </label>
          <button type="button" class="btn btn-danger" id="resetDataBtn">${svgIcon('trash')}<span>Apagar Todos os Dados Locais</span></button>
        </div>
      </div>
    `;
  }

  /* ---------- Centralized AI Command Engine ---------- */
  function extractBRLAmount(text) {
    const m = text.match(/(?:r\$\s*)?(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})|\d+(?:[.,]\d{1,2})?)/i);
    if (!m) return null;
    return parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
  }

  async function processUserMessage(rawText) {
    const text = rawText.trim();
    if (!text) return '';
    const lower = text.toLowerCase();

    // 1. Expense command
    if (/(despesa|gasto|gastei|paguei|comprei)/.test(lower)) {
      const amount = extractBRLAmount(text);
      if (amount && amount > 0) {
        const catMatch = lower.match(/(?:em|de|no|na|com)\s+([a-zà-ú0-9\s]{2,24})$/i);
        const category = catMatch ? catMatch[1].trim() : 'Geral';
        state.transactions.push({
          id: uid(),
          type: 'expense',
          amount,
          description: text.replace(/^(registre|anote|adicione|lancar|lançar)\s+/i, '').slice(0, 60),
          category: category.charAt(0).toUpperCase() + category.slice(1),
          date: todayISO()
        });
        saveState();
        const stats = getWalletStats();
        return `Despesa registrada na Carteira: ${fmtBRL(amount)} em "${category}".\nSaldo atual: ${fmtBRL(stats.balance)}.`;
      }
    }

    // 2. Income command
    if (/(receita|recebi|ganhei|entrada|salário|salario)/.test(lower)) {
      const amount = extractBRLAmount(text);
      if (amount && amount > 0) {
        state.transactions.push({
          id: uid(),
          type: 'income',
          amount,
          description: text.replace(/^(registre|adicione|anote)\s+/i, '').slice(0, 60),
          category: 'Receita',
          date: todayISO()
        });
        saveState();
        const stats = getWalletStats();
        return `Receita registrada na Carteira: ${fmtBRL(amount)}.\nSaldo atual: ${fmtBRL(stats.balance)}.`;
      }
    }

    // 3. Memory command
    if (/^(lembre que|lembrar que|salve na memória|memorize|guarde na memória)/i.test(text)) {
      const content = text.replace(/^(lembre que|lembrar que|salve na memória|memorize|guarde na memória)\s*[:,-]?\s*/i, '').trim();
      if (content) {
        state.memories.unshift({ id: uid(), content, category: 'Preferência', date: todayISO() });
        saveState();
        return `Memória salva com sucesso: "${content}". Vou considerar isso nas próximas conversas.`;
      }
    }

    // 4. Task command
    if (/^(nova tarefa|adicione tarefa|adicionar tarefa|criar tarefa|tarefa:)/i.test(text)) {
      const title = text.replace(/^(nova tarefa|adicione tarefa|adicionar tarefa|criar tarefa|tarefa:)\s*/i, '').trim();
      if (title) {
        state.tasks.unshift({ id: uid(), title, priority: lower.includes('urgente') || lower.includes('alta') ? 'alta' : 'media', category: 'Geral', due: todayISO(), done: false });
        saveState();
        return `Tarefa adicionada: "${title}".`;
      }
    }

    // 5. Habit command
    if (/^(criar hábito|criar habito|novo hábito|novo habito|hábito:|habito:)/i.test(text)) {
      const timeMatch = text.match(/(\d{1,2}:\d{2})/);
      const title = text.replace(/^(criar hábito|criar habito|novo hábito|novo habito|hábito:|habito:)\s*/i, '').replace(/às\s+\d{1,2}:\d{2}/i, '').trim();
      if (title) {
        state.habits.unshift({ id: uid(), title, time: timeMatch ? timeMatch[1] : '', frequency: 'Diário', streak: 0, lastDone: '' });
        saveState();
        return `Hábito criado: "${title}"${timeMatch ? ` às ${timeMatch[1]}` : ''}.`;
      }
    }

    // 6. Reminder command
    if (/^(me lembre de|lembrete:|criar lembrete|novo lembrete)/i.test(text)) {
      const timeMatch = text.match(/(\d{1,2}:\d{2})/);
      const title = text.replace(/^(me lembre de|lembrete:|criar lembrete|novo lembrete)\s*/i, '').trim();
      if (title) {
        state.reminders.unshift({ id: uid(), title, date: todayISO(), time: timeMatch ? timeMatch[1] : nowTime(), done: false });
        saveState();
        return `Lembrete criado: "${title}" (${timeMatch ? timeMatch[1] : 'hoje'}).`;
      }
    }

    // 7. Note command
    if (/^(anote|nova nota|nova anotação|nota:)/i.test(text)) {
      const content = text.replace(/^(anote|nova nota|nova anotação|nota:)\s*[:,-]?\s*/i, '').trim();
      if (content) {
        state.notes.unshift({ id: uid(), title: content.slice(0, 36), content, tag: 'Rápida', date: todayISO() });
        saveState();
        return `Anotação salva: "${content.slice(0, 36)}".`;
      }
    }

    // 8. Summary / Status queries
    if (/(resumo|meu dia|status|saldo|tarefas pendentes|o que tenho hoje)/.test(lower)) {
      const stats = getWalletStats();
      const pending = state.tasks.filter((t) => !t.done).length;
      const todayEvents = state.events.filter((e) => e.date === todayISO()).length;
      const habitsDone = state.habits.filter((h) => h.lastDone === todayISO()).length;
      return [
        `Resumo atual do VENTRIX${state.settings.userName ? ` para ${state.settings.userName}` : ''}:`,
        `- Saldo na carteira: ${fmtBRL(stats.balance)} (gasto no mês: ${fmtBRL(stats.monthExpense)})`,
        `- Compromissos hoje: ${todayEvents}`,
        `- Tarefas pendentes: ${pending}`,
        `- Hábitos concluídos hoje: ${habitsDone}/${state.habits.length}`,
        `- Memórias salvas: ${state.memories.length} · Arquivos locais: ${state.files.length}`
      ].join('\n');
    }

    // 9. Local RAG search in files + memories
    const ragHits = [];
    const keywords = lower.split(/\s+/).filter((w) => w.length >= 4);
    if (keywords.length) {
      state.files.forEach((f) => {
        const hay = (f.name + ' ' + f.content).toLowerCase();
        if (keywords.some((k) => hay.includes(k))) ragHits.push(`Arquivo "${f.name}": ${f.content.slice(0, 140)}...`);
      });
      state.memories.forEach((m) => {
        if (keywords.some((k) => m.content.toLowerCase().includes(k))) ragHits.push(`Memória: ${m.content}`);
      });
    }

    // 10. Optional External LLM API
    if (state.settings.aiProvider !== 'local' && state.settings.apiKey) {
      try {
        const contextSummary = `Usuário: ${state.settings.userName || 'não informado'}. Saldo: ${fmtBRL(getWalletStats().balance)}. Tarefas pendentes: ${state.tasks.filter((t) => !t.done).length}. Memórias: ${state.memories.slice(0, 5).map((m) => m.content).join('; ')}. Base local relevante: ${ragHits.slice(0, 3).join(' | ')}.`;
        if (state.settings.aiProvider === 'gemini') {
          const model = state.settings.apiModel || 'gemini-2.5-flash';
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(state.settings.apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `Você é o assistente virtual pessoal VENTRIX. Responda em português brasileiro com tom ${state.settings.tone}. Contexto: ${contextSummary}\n\nUsuário: ${text}` }] }]
            })
          });
          if (res.ok) {
            const data = await res.json();
            const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (reply) return reply;
          }
        } else if (state.settings.aiProvider === 'openai' && state.settings.apiEndpoint) {
          const res = await fetch(state.settings.apiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${state.settings.apiKey}` },
            body: JSON.stringify({
              model: state.settings.apiModel || 'gpt-4o-mini',
              messages: [
                { role: 'system', content: `Você é o VENTRIX, assistente virtual pessoal. Tom: ${state.settings.tone}. Contexto: ${contextSummary}` },
                { role: 'user', content: text }
              ]
            })
          });
          if (res.ok) {
            const data = await res.json();
            const reply = data?.choices?.[0]?.message?.content;
            if (reply) return reply;
          }
        }
      } catch {
        // Fallback gracefully to local response
      }
    }

    if (ragHits.length) {
      return `Encontrei informações relacionadas nos seus dados locais:\n\n${ragHits.slice(0, 3).join('\n\n')}`;
    }

    return 'Entendi sua mensagem. No motor local, você pode executar ações diretas como:\n- "Registre uma despesa de R$ 50 em alimentação"\n- "Recebi 800 vendas"\n- "Nova tarefa finalizar design"\n- "Criar hábito ler 20 minutos às 21:00"\n- "Me lembre de ligar às 16:00"\n- "Lembre que gosto de foco pela manhã"\n- "Resumo do meu dia"\n\nPara conversas abertas avançadas, você também pode conectar sua chave Gemini/OpenAI em Configurações.';
  }

  function speakText(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'pt-BR';
    utter.rate = 1.02;
    window.speechSynthesis.speak(utter);
  }

  /* ---------- Modal Builders ---------- */
  function openTransactionModal() {
    openModal('Nova Movimentação', `
      <form class="form-stack" id="txForm">
        <div class="form-row">
          <div class="field">
            <label>Tipo</label>
            <select class="select" name="type"><option value="expense">Despesa</option><option value="income">Receita</option></select>
          </div>
          <div class="field">
            <label>Valor (R$)</label>
            <input class="input" name="amount" type="number" step="0.01" required placeholder="0,00">
          </div>
        </div>
        <div class="field"><label>Descrição</label><input class="input" name="description" required placeholder="Ex.: Almoço, salário, venda..."></div>
        <div class="form-row">
          <div class="field"><label>Categoria</label><input class="input" name="category" placeholder="Alimentação, Moradia, Vendas..."></div>
          <div class="field"><label>Data</label><input class="input" name="date" type="date" value="${todayISO()}"></div>
        </div>
        <button type="submit" class="btn btn-primary">Salvar na Carteira</button>
      </form>
    `, (body) => {
      body.querySelector('#txForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        state.transactions.push({
          id: uid(),
          type: fd.get('type'),
          amount: parseFloat(fd.get('amount')),
          description: fd.get('description').trim(),
          category: fd.get('category').trim() || 'Geral',
          date: fd.get('date') || todayISO()
        });
        saveState();
        closeModal();
        toast('Movimentação adicionada.', 'success');
        renderView();
      });
    });
  }

  function openTaskModal() {
    openModal('Nova Tarefa', `
      <form class="form-stack" id="taskForm">
        <div class="field"><label>Título</label><input class="input" name="title" required placeholder="O que precisa ser feito?"></div>
        <div class="form-row">
          <div class="field">
            <label>Prioridade</label>
            <select class="select" name="priority"><option value="media">Média</option><option value="alta">Alta</option><option value="baixa">Baixa</option></select>
          </div>
          <div class="field"><label>Prazo</label><input class="input" name="due" type="date" value="${todayISO()}"></div>
        </div>
        <div class="field"><label>Lista / Categoria</label><input class="input" name="category" placeholder="Pessoal, Trabalho..."></div>
        <button type="submit" class="btn btn-primary">Adicionar Tarefa</button>
      </form>
    `, (body) => {
      body.querySelector('#taskForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        state.tasks.unshift({
          id: uid(),
          title: fd.get('title').trim(),
          priority: fd.get('priority'),
          due: fd.get('due'),
          category: fd.get('category').trim(),
          done: false
        });
        saveState();
        closeModal();
        toast('Tarefa criada.', 'success');
        renderView();
      });
    });
  }

  function openEventModal() {
    openModal('Novo Compromisso', `
      <form class="form-stack" id="eventForm">
        <div class="field"><label>Título</label><input class="input" name="title" required placeholder="Reunião, consulta, aula..."></div>
        <div class="form-row">
          <div class="field"><label>Data</label><input class="input" name="date" type="date" value="${selectedDateISO}" required></div>
          <div class="field"><label>Horário</label><input class="input" name="time" type="time"></div>
        </div>
        <div class="field"><label>Local ou link (opcional)</label><input class="input" name="location" placeholder="Endereço ou sala"></div>
        <button type="submit" class="btn btn-primary">Salvar na Agenda</button>
      </form>
    `, (body) => {
      body.querySelector('#eventForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        state.events.push({
          id: uid(),
          title: fd.get('title').trim(),
          date: fd.get('date'),
          time: fd.get('time'),
          location: fd.get('location').trim()
        });
        selectedDateISO = fd.get('date');
        saveState();
        closeModal();
        toast('Evento salvo na agenda.', 'success');
        renderView();
      });
    });
  }

  function openMemoryModal(existing = null) {
    openModal(existing ? 'Editar Memória' : 'Nova Memória', `
      <form class="form-stack" id="memForm">
        <div class="field"><label>Categoria</label><input class="input" name="category" value="${esc(existing?.category || 'Preferência')}"></div>
        <div class="field"><label>Informação para lembrar</label><textarea class="textarea" name="content" required placeholder="Ex.: Prefiro relatórios objetivos e diretos.">${esc(existing?.content || '')}</textarea></div>
        <button type="submit" class="btn btn-primary">${existing ? 'Atualizar' : 'Salvar Memória'}</button>
      </form>
    `, (body) => {
      body.querySelector('#memForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (existing) {
          existing.category = fd.get('category').trim() || 'Geral';
          existing.content = fd.get('content').trim();
          existing.date = todayISO();
        } else {
          state.memories.unshift({
            id: uid(),
            category: fd.get('category').trim() || 'Geral',
            content: fd.get('content').trim(),
            date: todayISO()
          });
        }
        saveState();
        closeModal();
        toast('Memória atualizada.', 'success');
        renderView();
      });
    });
  }

  /* ---------- View Event Binding ---------- */
  function bindViewEvents() {
    document.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.dataset.quick;
        if (q === 'expense') openTransactionModal();
        if (q === 'task') openTaskModal();
        if (q === 'event') openEventModal();
        if (q === 'memory') openMemoryModal();
      });
    });

    // Chat
    const chatForm = document.getElementById('chatForm');
    if (chatForm) {
      const sendMsg = async (txt) => {
        if (!txt.trim()) return;
        state.chat.push({ id: uid(), role: 'user', time: nowTime(), text: txt.trim() });
        saveState();
        renderView();
        const reply = await processUserMessage(txt);
        state.chat.push({ id: uid(), role: 'assistant', time: nowTime(), text: reply });
        saveState();
        renderView();
        if (state.settings.speakReplies) speakText(reply);
      };
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('chatInput');
        sendMsg(inp.value);
      });
      document.querySelectorAll('[data-suggest]').forEach((b) => {
        b.addEventListener('click', () => sendMsg(b.dataset.suggest));
      });
      document.getElementById('clearChatBtn')?.addEventListener('click', () => {
        state.chat = createDefaultState().chat;
        saveState();
        renderView();
      });
    }

    // Voice
    const orbBtn = document.getElementById('voiceOrbBtn');
    if (orbBtn) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      orbBtn.addEventListener('click', () => {
        if (!SR) { toast('Use a caixa de texto para testar respostas faladas.', 'info'); return; }
        const rec = new SR();
        rec.lang = 'pt-BR';
        rec.interimResults = false;
        orbBtn.classList.add('listening');
        document.getElementById('voiceStatusTitle').textContent = 'Ouvindo você...';
        rec.onresult = async (ev) => {
          const transcript = ev.results[0][0].transcript;
          document.getElementById('voiceStatusTitle').textContent = `Você disse: "${transcript}"`;
          state.chat.push({ id: uid(), role: 'user', time: nowTime(), text: transcript });
          const reply = await processUserMessage(transcript);
          state.chat.push({ id: uid(), role: 'assistant', time: nowTime(), text: reply });
          saveState();
          document.getElementById('voiceOutputText').textContent = reply;
          speakText(reply);
        };
        rec.onerror = () => {
          document.getElementById('voiceStatusTitle').textContent = 'Não foi possível capturar o áudio';
        };
        rec.onend = () => {
          orbBtn.classList.remove('listening');
        };
        rec.start();
      });
    }

    const voiceTextForm = document.getElementById('voiceTextForm');
    if (voiceTextForm) {
      voiceTextForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const val = document.getElementById('voiceTextInput').value.trim();
        if (!val) return;
        const reply = await processUserMessage(val);
        document.getElementById('voiceOutputText').textContent = reply;
        speakText(reply);
        document.getElementById('voiceTextInput').value = '';
      });
    }

    // Memory
    document.getElementById('addMemoryBtn')?.addEventListener('click', () => openMemoryModal());
    document.getElementById('memorySearch')?.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.getElementById('memoryList').innerHTML = renderMemoryItems(
        state.memories.filter((m) => (m.content + ' ' + m.category).toLowerCase().includes(q))
      );
      hydrateIcons(document.getElementById('memoryList'));
      bindMemoryActions();
    });
    bindMemoryActions();

    // Files
    document.getElementById('addFileBtn')?.addEventListener('click', () => {
      openModal('Novo Documento Local', `
        <form class="form-stack" id="fileForm">
          <div class="field"><label>Nome do arquivo</label><input class="input" name="name" required placeholder="ex.: manual_loja.txt"></div>
          <div class="field"><label>Conteúdo</label><textarea class="textarea" name="content" required style="min-height:140px;" placeholder="Cole o texto para consulta pelo Chatbot..."></textarea></div>
          <button type="submit" class="btn btn-primary">Armazenar Localmente</button>
        </form>
      `, (body) => {
        body.querySelector('#fileForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const content = fd.get('content').trim();
          state.files.unshift({ id: uid(), name: fd.get('name').trim(), content, size: `${content.length} chars`, date: todayISO() });
          saveState();
          closeModal();
          toast('Documento armazenado no cofre local.', 'success');
          renderView();
        });
      });
    });
    document.getElementById('fileUploadInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.files.unshift({ id: uid(), name: file.name, content: String(reader.result || '').slice(0, 60000), size: `${Math.round(file.size / 1024)} KB`, date: todayISO() });
        saveState();
        toast(`Arquivo "${file.name}" indexado.`, 'success');
        renderView();
      };
      reader.readAsText(file);
    });
    document.getElementById('fileSearch')?.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.getElementById('fileList').innerHTML = renderFileItems(
        state.files.filter((f) => (f.name + ' ' + f.content).toLowerCase().includes(q))
      );
      hydrateIcons(document.getElementById('fileList'));
      bindFileActions();
    });
    bindFileActions();

    // Wallet
    document.getElementById('addTxBtn')?.addEventListener('click', openTransactionModal);
    document.querySelectorAll('[data-wfilter]').forEach((b) => {
      b.addEventListener('click', () => { walletFilter = b.dataset.wfilter; renderView(); });
    });
    document.querySelectorAll('[data-del-tx]').forEach((b) => {
      b.addEventListener('click', () => {
        state.transactions = state.transactions.filter((t) => t.id !== b.dataset.delTx);
        saveState();
        renderView();
      });
    });

    // Habits
    document.getElementById('addHabitBtn')?.addEventListener('click', () => {
      openModal('Novo Hábito', `
        <form class="form-stack" id="habitForm">
          <div class="field"><label>Nome do hábito</label><input class="input" name="title" required placeholder="Ex.: Beber 2L de água"></div>
          <div class="form-row">
            <div class="field"><label>Horário</label><input class="input" name="time" type="time"></div>
            <div class="field"><label>Frequência</label><select class="select" name="frequency"><option>Diário</option><option>Dias úteis</option><option>Semanal</option></select></div>
          </div>
          <button type="submit" class="btn btn-primary">Criar Hábito</button>
        </form>
      `, (body) => {
        body.querySelector('#habitForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.habits.unshift({ id: uid(), title: fd.get('title').trim(), time: fd.get('time'), frequency: fd.get('frequency'), streak: 0, lastDone: '' });
          saveState();
          closeModal();
          renderView();
        });
      });
    });
    document.querySelectorAll('[data-toggle-habit]').forEach((b) => {
      b.addEventListener('click', () => {
        const h = state.habits.find((x) => x.id === b.dataset.toggleHabit);
        if (!h) return;
        const today = todayISO();
        if (h.lastDone === today) { h.lastDone = ''; h.streak = Math.max(0, (h.streak || 1) - 1); }
        else { h.lastDone = today; h.streak = (h.streak || 0) + 1; }
        saveState();
        renderView();
      });
    });
    document.querySelectorAll('[data-del-habit]').forEach((b) => {
      b.addEventListener('click', () => { state.habits = state.habits.filter((x) => x.id !== b.dataset.delHabit); saveState(); renderView(); });
    });

    // Calendar
    document.getElementById('calPrevBtn')?.addEventListener('click', () => { calendarCursor.setMonth(calendarCursor.getMonth() - 1); renderView(); });
    document.getElementById('calNextBtn')?.addEventListener('click', () => { calendarCursor.setMonth(calendarCursor.getMonth() + 1); renderView(); });
    document.querySelectorAll('[data-pick-date]').forEach((b) => {
      b.addEventListener('click', () => { selectedDateISO = b.dataset.pickDate; renderView(); });
    });
    document.getElementById('addEventBtn')?.addEventListener('click', openEventModal);
    document.querySelectorAll('[data-del-event]').forEach((b) => {
      b.addEventListener('click', () => { state.events = state.events.filter((x) => x.id !== b.dataset.delEvent); saveState(); renderView(); });
    });

    // Tasks
    document.getElementById('addTaskBtn')?.addEventListener('click', openTaskModal);
    document.querySelectorAll('[data-tfilter]').forEach((b) => {
      b.addEventListener('click', () => { taskFilter = b.dataset.tfilter; renderView(); });
    });
    document.querySelectorAll('[data-toggle-task]').forEach((b) => {
      b.addEventListener('click', () => {
        const t = state.tasks.find((x) => x.id === b.dataset.toggleTask);
        if (t) { t.done = !t.done; saveState(); renderView(); }
      });
    });
    document.querySelectorAll('[data-del-task]').forEach((b) => {
      b.addEventListener('click', () => { state.tasks = state.tasks.filter((x) => x.id !== b.dataset.delTask); saveState(); renderView(); });
    });

    // Reminders
    document.getElementById('notifyPermBtn')?.addEventListener('click', async () => {
      if (!('Notification' in window)) { toast('Este navegador não suporta notificações.', 'danger'); return; }
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        new Notification('VENTRIX', { body: 'Notificações ativadas com sucesso.' });
        toast('Notificações ativadas.', 'success');
      } else toast('Permissão de notificação negada.', 'info');
    });
    document.getElementById('addReminderBtn')?.addEventListener('click', () => {
      openModal('Novo Lembrete', `
        <form class="form-stack" id="remForm">
          <div class="field"><label>Lembrete</label><input class="input" name="title" required placeholder="O que você quer lembrar?"></div>
          <div class="form-row">
            <div class="field"><label>Data</label><input class="input" name="date" type="date" value="${todayISO()}"></div>
            <div class="field"><label>Horário</label><input class="input" name="time" type="time" value="09:00"></div>
          </div>
          <button type="submit" class="btn btn-primary">Salvar Lembrete</button>
        </form>
      `, (body) => {
        body.querySelector('#remForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.reminders.unshift({ id: uid(), title: fd.get('title').trim(), date: fd.get('date'), time: fd.get('time'), done: false });
          saveState();
          closeModal();
          renderView();
        });
      });
    });
    document.querySelectorAll('[data-toggle-reminder]').forEach((b) => {
      b.addEventListener('click', () => {
        const r = state.reminders.find((x) => x.id === b.dataset.toggleReminder);
        if (r) { r.done = !r.done; saveState(); renderView(); }
      });
    });
    document.querySelectorAll('[data-del-reminder]').forEach((b) => {
      b.addEventListener('click', () => { state.reminders = state.reminders.filter((x) => x.id !== b.dataset.delReminder); saveState(); renderView(); });
    });

    // Goals
    document.getElementById('addGoalBtn')?.addEventListener('click', () => {
      openModal('Nova Meta', `
        <form class="form-stack" id="goalForm">
          <div class="field"><label>Objetivo</label><input class="input" name="title" required placeholder="Ex.: Reserva de emergência"></div>
          <div class="form-row">
            <div class="field"><label>Atual</label><input class="input" name="current" type="number" step="0.01" value="0"></div>
            <div class="field"><label>Meta final</label><input class="input" name="target" type="number" step="0.01" required value="100"></div>
          </div>
          <div class="form-row">
            <div class="field"><label>Unidade</label><input class="input" name="unit" placeholder="R$, livros, km..."></div>
            <div class="field"><label>Prazo</label><input class="input" name="deadline" type="date"></div>
          </div>
          <button type="submit" class="btn btn-primary">Criar Meta</button>
        </form>
      `, (body) => {
        body.querySelector('#goalForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.goals.unshift({ id: uid(), title: fd.get('title').trim(), current: parseFloat(fd.get('current')) || 0, target: parseFloat(fd.get('target')) || 1, unit: fd.get('unit').trim(), deadline: fd.get('deadline') });
          saveState();
          closeModal();
          renderView();
        });
      });
    });
    document.querySelectorAll('[data-inc-goal]').forEach((b) => {
      b.addEventListener('click', () => {
        const g = state.goals.find((x) => x.id === b.dataset.incGoal);
        if (!g) return;
        const step = g.target >= 100 ? Math.max(1, Math.round(g.target / 10)) : 1;
        g.current = Math.min(g.target, (g.current || 0) + step);
        saveState();
        renderView();
      });
    });
    document.querySelectorAll('[data-del-goal]').forEach((b) => {
      b.addEventListener('click', () => { state.goals = state.goals.filter((x) => x.id !== b.dataset.delGoal); saveState(); renderView(); });
    });

    // Notes
    document.getElementById('addNoteBtn')?.addEventListener('click', () => openNoteModal());
    document.getElementById('noteSearch')?.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.getElementById('noteList').innerHTML = renderNoteItems(
        state.notes.filter((n) => (n.title + ' ' + n.content + ' ' + (n.tag || '')).toLowerCase().includes(q))
      );
      hydrateIcons(document.getElementById('noteList'));
      bindNoteActions();
    });
    bindNoteActions();

    // Productivity Timer
    document.querySelectorAll('[data-timer-set]').forEach((b) => {
      b.addEventListener('click', () => {
        clearInterval(timerState.interval);
        timerState.running = false;
        timerState.seconds = parseInt(b.dataset.timerSet, 10);
        timerState.mode = b.dataset.timerLabel;
        renderView();
      });
    });
    document.getElementById('timerToggleBtn')?.addEventListener('click', () => {
      if (timerState.running) {
        clearInterval(timerState.interval);
        timerState.running = false;
      } else {
        timerState.running = true;
        timerState.interval = setInterval(() => {
          timerState.seconds -= 1;
          const el = document.getElementById('timerDisplay');
          if (el) el.textContent = fmtTimer(Math.max(0, timerState.seconds));
          if (timerState.seconds <= 0) {
            clearInterval(timerState.interval);
            timerState.running = false;
            timerState.seconds = 25 * 60;
            state.focus.sessionsCompleted += 1;
            state.focus.minutesFocused += 25;
            saveState();
            toast('Sessão de foco concluída.', 'success');
            renderView();
          }
        }, 1000);
      }
      renderView();
    });
    document.getElementById('timerResetBtn')?.addEventListener('click', () => {
      clearInterval(timerState.interval);
      timerState.running = false;
      timerState.seconds = 25 * 60;
      renderView();
    });

    // Automations
    document.getElementById('addAutoBtn')?.addEventListener('click', () => {
      openModal('Nova Automação', `
        <form class="form-stack" id="autoForm">
          <div class="field"><label>Nome da regra</label><input class="input" name="name" required placeholder="Ex.: Fechamento diário financeiro"></div>
          <div class="field"><label>Gatilho / Condição</label><input class="input" name="trigger" required placeholder="Ex.: Todo dia às 20:00"></div>
          <div class="field"><label>Ação</label><input class="input" name="action" required placeholder="Ex.: Criar lembrete de revisar gastos"></div>
          <button type="submit" class="btn btn-primary">Salvar Regra</button>
        </form>
      `, (body) => {
        body.querySelector('#autoForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.automations.unshift({ id: uid(), name: fd.get('name').trim(), trigger: fd.get('trigger').trim(), action: fd.get('action').trim(), enabled: true, lastRun: '' });
          saveState();
          closeModal();
          renderView();
        });
      });
    });
    document.querySelectorAll('[data-toggle-auto]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const a = state.automations.find((x) => x.id === chk.dataset.toggleAuto);
        if (a) { a.enabled = chk.checked; saveState(); }
      });
    });
    document.querySelectorAll('[data-run-auto]').forEach((b) => {
      b.addEventListener('click', () => {
        const a = state.automations.find((x) => x.id === b.dataset.runAuto);
        if (!a) return;
        state.reminders.unshift({ id: uid(), title: `[Automação] ${a.action}`, date: todayISO(), time: nowTime(), done: false });
        a.lastRun = `${fmtDate(todayISO())} ${nowTime()}`;
        saveState();
        toast(`Regra "${a.name}" executada nos lembretes.`, 'success');
        renderView();
      });
    });
    document.querySelectorAll('[data-del-auto]').forEach((b) => {
      b.addEventListener('click', () => { state.automations = state.automations.filter((x) => x.id !== b.dataset.delAuto); saveState(); renderView(); });
    });

    // Integrations
    document.querySelectorAll('[data-cfg-intg]').forEach((b) => {
      b.addEventListener('click', () => {
        const intg = state.integrations.find((x) => x.id === b.dataset.cfgIntg);
        if (!intg) return;
        openModal(`Configurar ${intg.name}`, `
          <form class="form-stack" id="intgForm">
            <p class="text-muted" style="font-size:0.84rem;">${esc(intg.desc)}</p>
            <div class="field"><label>Endpoint Oficial</label><input class="input" name="endpoint" value="${esc(intg.endpoint)}" placeholder="https://..."></div>
            <div class="field"><label>Client ID / Token / Chave (local)</label><input class="input" name="credential" type="password" value="${esc(intg.credential)}" placeholder="Informe sua credencial oficial"></div>
            <button type="submit" class="btn btn-primary">Salvar Configuração</button>
          </form>
        `, (body) => {
          body.querySelector('#intgForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            intg.endpoint = fd.get('endpoint').trim();
            intg.credential = fd.get('credential').trim();
            intg.active = !!intg.credential;
            saveState();
            closeModal();
            toast(`Configuração de ${intg.name} atualizada.`, 'success');
            renderView();
          });
        });
      });
    });
    document.querySelectorAll('[data-revoke-intg]').forEach((b) => {
      b.addEventListener('click', () => {
        const intg = state.integrations.find((x) => x.id === b.dataset.revokeIntg);
        if (!intg) return;
        intg.credential = '';
        intg.active = false;
        saveState();
        toast(`Credencial de ${intg.name} revogada.`, 'info');
        renderView();
      });
    });

    // Team filter
    document.getElementById('teamSearch')?.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('[data-dept-search]').forEach((card) => {
        card.style.display = card.dataset.deptSearch.includes(q) ? '' : 'none';
      });
    });

    // Settings
    document.getElementById('settingsForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings.userName = document.getElementById('cfgUserName').value.trim();
      state.settings.monthlyBudget = parseFloat(document.getElementById('cfgBudget').value) || 0;
      state.settings.tone = document.getElementById('cfgTone').value;
      state.settings.aiProvider = document.getElementById('cfgProvider').value;
      state.settings.apiKey = document.getElementById('cfgApiKey').value.trim();
      state.settings.apiModel = document.getElementById('cfgModel').value.trim();
      state.settings.apiEndpoint = document.getElementById('cfgEndpoint').value.trim();
      state.settings.speakReplies = document.getElementById('cfgSpeak').checked;
      saveState();
      toast('Configurações salvas.', 'success');
    });

    document.getElementById('exportBackupBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ventrix-backup-${todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('Backup JSON exportado.', 'success');
    });

    document.getElementById('importBackupInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
          state = { ...createDefaultState(), ...parsed };
          saveState();
          toast('Backup restaurado com sucesso.', 'success');
          renderView();
        } catch {
          toast('Arquivo JSON inválido.', 'danger');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetDataBtn')?.addEventListener('click', () => {
      if (!confirm('Apagar todos os dados locais do VENTRIX? Essa ação não pode ser desfeita.')) return;
      state = createDefaultState();
      saveState();
      toast('Dados locais apagados.', 'info');
      renderView();
    });
  }

  function bindMemoryActions() {
    document.querySelectorAll('[data-edit-memory]').forEach((b) => {
      b.addEventListener('click', () => openMemoryModal(state.memories.find((m) => m.id === b.dataset.editMemory)));
    });
    document.querySelectorAll('[data-del-memory]').forEach((b) => {
      b.addEventListener('click', () => { state.memories = state.memories.filter((m) => m.id !== b.dataset.delMemory); saveState(); renderView(); });
    });
  }

  function bindFileActions() {
    document.querySelectorAll('[data-del-file]').forEach((b) => {
      b.addEventListener('click', () => { state.files = state.files.filter((f) => f.id !== b.dataset.delFile); saveState(); renderView(); });
    });
  }

  function openNoteModal(existing = null) {
    openModal(existing ? 'Editar Anotação' : 'Nova Anotação', `
      <form class="form-stack" id="noteForm">
        <div class="field"><label>Título</label><input class="input" name="title" required value="${esc(existing?.title || '')}"></div>
        <div class="field"><label>Tag (opcional)</label><input class="input" name="tag" value="${esc(existing?.tag || '')}" placeholder="Ideias, Projetos..."></div>
        <div class="field"><label>Conteúdo</label><textarea class="textarea" name="content" required style="min-height:130px;">${esc(existing?.content || '')}</textarea></div>
        <button type="submit" class="btn btn-primary">Salvar Anotação</button>
      </form>
    `, (body) => {
      body.querySelector('#noteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (existing) {
          existing.title = fd.get('title').trim();
          existing.tag = fd.get('tag').trim();
          existing.content = fd.get('content').trim();
          existing.date = todayISO();
        } else {
          state.notes.unshift({ id: uid(), title: fd.get('title').trim(), tag: fd.get('tag').trim(), content: fd.get('content').trim(), date: todayISO() });
        }
        saveState();
        closeModal();
        renderView();
      });
    });
  }

  function bindNoteActions() {
    document.querySelectorAll('[data-edit-note]').forEach((b) => {
      b.addEventListener('click', () => openNoteModal(state.notes.find((n) => n.id === b.dataset.editNote)));
    });
    document.querySelectorAll('[data-del-note]').forEach((b) => {
      b.addEventListener('click', () => { state.notes = state.notes.filter((n) => n.id !== b.dataset.delNote); saveState(); renderView(); });
    });
  }

  /* ---------- PWA Install & SW ---------- */
  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('installPwaBtn');
    if (btn) btn.hidden = false;
  });

  function registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  /* ---------- Boot ---------- */
  function init() {
    hydrateIcons(document);
    renderSidebar();
    updateAIStatusIndicator();

    document.addEventListener('click', (e) => {
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) navigate(navTarget.dataset.nav);
    });

    document.getElementById('openSidebarBtn')?.addEventListener('click', () => toggleMobileSidebar(true));
    document.getElementById('closeSidebarBtn')?.addEventListener('click', () => toggleMobileSidebar(false));
    document.getElementById('sidebarBackdrop')?.addEventListener('click', () => toggleMobileSidebar(false));
    document.getElementById('mobileMoreBtn')?.addEventListener('click', () => toggleMobileSidebar(true));
    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
    document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalOverlay') closeModal();
    });
    document.getElementById('installPwaBtn')?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('installPwaBtn').hidden = true;
    });

    navigate('dashboard');
    registerSW();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
