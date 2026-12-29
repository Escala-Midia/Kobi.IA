(() => {
  'use strict';

  const STORAGE_KEY = 'kobi_app_state_v1';
  const SUPABASE_CONFIG_KEY = 'kobi_supabase_config_v1';

  // Opcional: o administrador pode preencher aqui antes de subir no GitHub Pages
  const SUPABASE_DEFAULTS = {
    url: 'https://uoqcppmgxorzmsymjmca.supabase.co',
    anonKey: 'sb_publishable__fkUM6eTJHiZRjTOJe2EYQ_PeOxo7-V'
  };

  const ICONS = {
    home: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
    chat: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    agenda: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    routines: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    games: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="3"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="11" r="1"/><circle cx="18" cy="13" r="1"/></svg>',
    koby: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="4"/><line x1="9" y1="11" x2="9" y2="13"/><line x1="15" y1="11" x2="15" y2="13"/></svg>',
    integrations: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    settings: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    trash: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    check: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    play: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    external: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  const NAV_ITEMS = [
    { id: 'home', label: 'Início', icon: 'home', mobileBar: true },
    { id: 'chat', label: 'Chat', icon: 'chat', mobileBar: true },
    { id: 'agenda', label: 'Agenda', icon: 'agenda', mobileBar: true },
    { id: 'routines', label: 'Rotinas', icon: 'routines', mobileBar: false },
    { id: 'games', label: 'Jogos', icon: 'games', mobileBar: true },
    { id: 'koby', label: 'Koby', icon: 'koby', mobileBar: true },
    { id: 'integrations', label: 'Integrações', icon: 'integrations', mobileBar: false },
    { id: 'settings', label: 'Configurações', icon: 'settings', mobileBar: false }
  ];

  const HOME_BLOCKS = [
    { id: 'weather', label: 'Clima' },
    { id: 'quotes', label: 'Cotações' },
    { id: 'news', label: 'Notícias' },
    { id: 'agenda', label: 'Agenda' },
    { id: 'routines', label: 'Rotinas' },
    { id: 'music', label: 'Música' }
  ];

  const ROUTINE_STEPS = [
    { id: 'weather', label: 'Clima do dia' },
    { id: 'agenda', label: 'Agenda e tarefas' },
    { id: 'news', label: 'Notícias' },
    { id: 'quotes', label: 'Cotações' },
    { id: 'music', label: 'Música (Spotify)' },
    { id: 'whatsapp', label: 'Mensagem WhatsApp' }
  ];

  const PERSONALITIES = [
    {
      id: 'direto',
      name: 'Direto e objetivo',
      desc: 'Respostas curtas, claras e sem enrolação.'
    },
    {
      id: 'amigavel',
      name: 'Amigável e descontraído',
      desc: 'Conversa leve, acolhedora e natural no dia a dia.'
    },
    {
      id: 'engracado',
      name: 'Engraçado / sarcástico',
      desc: 'Humor inteligente e leve ironia sem perder a utilidade.'
    },
    {
      id: 'focado',
      name: 'Focado / produtivo',
      desc: 'Prioridades, próximos passos e foco total em execução.'
    }
  ];

  const INTEGRATIONS = [
    {
      group: 'Mensagens e E-mail',
      items: [
        { id: 'whatsapp', code: 'WA', name: 'WhatsApp', desc: 'Escreve, confirma e abre a mensagem pronta.' },
        { id: 'gmail', code: 'GM', name: 'Gmail', desc: 'Lê e resume sua caixa de entrada com login Google.' },
        { id: 'outlook', code: 'OL', name: 'Outlook', desc: 'Leitura direta via conta Microsoft.' },
        { id: 'yahoo', code: 'YH', name: 'Yahoo', desc: 'Resumo e busca em e-mails do Yahoo.' },
        { id: 'icloud', code: 'IC', name: 'iCloud', desc: 'Conexão direta com seu e-mail Apple.' }
      ]
    },
    {
      group: 'Música e Vídeo',
      items: [
        { id: 'spotify', code: 'SP', name: 'Spotify', desc: 'Tocando agora, play, pausa e próxima faixa.' },
        { id: 'youtube', code: 'YT', name: 'YouTube', desc: 'Controle de reprodução e busca por voz.' }
      ]
    },
    {
      group: 'Produtividade',
      items: [
        { id: 'gcal', code: 'GC', name: 'Google Agenda', desc: 'Sincroniza compromissos em tempo real.' },
        { id: 'todoist', code: 'TD', name: 'Todoist', desc: 'Cria e lista tarefas da nuvem por voz.' }
      ]
    },
    {
      group: 'Casa e Automação',
      items: [
        { id: 'ha', code: 'HA', name: 'Home Assistant', desc: 'Luzes, ventiladores e cenas da sua casa.' },
        { id: 'smartlife', code: 'SL', name: 'Smart Life', desc: 'Lâmpadas e tomadas inteligentes.' },
        { id: 'zapier', code: 'ZP', name: 'Zapier', desc: 'Dispara fluxos falando o nome deles.' },
        { id: 'make', code: 'MK', name: 'Make', desc: 'Automação avançada entre aplicativos.' },
        { id: 'n8n', code: 'N8', name: 'n8n', desc: 'Webhooks e workflows personalizados.' },
        { id: 'ifttt', code: 'IF', name: 'IFTTT', desc: 'Ações rápidas entre dispositivos.' }
      ]
    }
  ];

  // Catálogo de aplicativos nativos do telefone (iOS e Android)
  const NATIVE_APPS = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      aliases: ['whatsapp', 'whats', 'zap', 'wpp'],
      iosScheme: (q) => q ? `whatsapp://send?text=${encodeURIComponent(q)}` : 'whatsapp://app',
      androidScheme: (q) => q ? `https://wa.me/?text=${encodeURIComponent(q)}` : 'whatsapp://app',
      webUrl: (q) => q ? `https://wa.me/?text=${encodeURIComponent(q)}` : 'https://web.whatsapp.com/'
    },
    {
      id: 'spotify',
      name: 'Spotify',
      aliases: ['spotify', 'spotfy'],
      iosScheme: (q) => q ? `spotify:search:${encodeURIComponent(q)}` : 'spotify://',
      androidScheme: (q) => q ? `spotify:search:${encodeURIComponent(q)}` : 'spotify://',
      webUrl: (q) => q ? `https://open.spotify.com/search/${encodeURIComponent(q)}` : 'https://open.spotify.com/'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      aliases: ['youtube', 'yt', 'you tube'],
      iosScheme: (q) => q ? `youtube://results?search_query=${encodeURIComponent(q)}` : 'youtube://',
      androidScheme: (q) => q ? `https://m.youtube.com/results?search_query=${encodeURIComponent(q)}` : 'vnd.youtube://',
      webUrl: (q) => q ? `https://m.youtube.com/results?search_query=${encodeURIComponent(q)}` : 'https://m.youtube.com/'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      aliases: ['instagram', 'insta', 'ig'],
      iosScheme: () => 'instagram://app',
      androidScheme: () => 'instagram://app',
      webUrl: () => 'https://www.instagram.com/'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      aliases: ['tiktok', 'tik tok'],
      iosScheme: () => 'snssdk1233://',
      androidScheme: () => 'snssdk1233://',
      webUrl: () => 'https://www.tiktok.com/'
    },
    {
      id: 'telegram',
      name: 'Telegram',
      aliases: ['telegram', 'tg'],
      iosScheme: () => 'tg://',
      androidScheme: () => 'tg://',
      webUrl: () => 'https://web.telegram.org/'
    },
    {
      id: 'waze',
      name: 'Waze',
      aliases: ['waze'],
      iosScheme: (q) => q ? `waze://?q=${encodeURIComponent(q)}&navigate=yes` : 'waze://',
      androidScheme: (q) => q ? `waze://?q=${encodeURIComponent(q)}&navigate=yes` : 'waze://',
      webUrl: (q) => q ? `https://waze.com/ul?q=${encodeURIComponent(q)}` : 'https://www.waze.com/live-map'
    },
    {
      id: 'maps',
      name: 'Google Maps',
      aliases: ['google maps', 'maps', 'mapas', 'mapa', 'gps'],
      iosScheme: (q) => q ? `comgooglemaps://?q=${encodeURIComponent(q)}` : 'comgooglemaps://',
      androidScheme: (q) => q ? `geo:0,0?q=${encodeURIComponent(q)}` : 'geo:0,0',
      webUrl: (q) => q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : 'https://maps.google.com/'
    },
    {
      id: 'apple_maps',
      name: 'Mapas (iPhone)',
      aliases: ['apple maps', 'mapas apple', 'mapas do iphone'],
      iosScheme: (q) => q ? `maps://?q=${encodeURIComponent(q)}` : 'maps://',
      androidScheme: (q) => q ? `geo:0,0?q=${encodeURIComponent(q)}` : 'geo:0,0',
      webUrl: (q) => q ? `https://maps.apple.com/?q=${encodeURIComponent(q)}` : 'https://maps.apple.com/'
    },
    {
      id: 'phone',
      name: 'Telefone',
      aliases: ['telefone', 'ligar', 'ligação', 'ligacao', 'discador', 'chamada'],
      iosScheme: (q) => q ? `tel:${String(q).replace(/[^+0-9]/g, '')}` : 'tel:',
      androidScheme: (q) => q ? `tel:${String(q).replace(/[^+0-9]/g, '')}` : 'tel:',
      webUrl: (q) => q ? `tel:${String(q).replace(/[^+0-9]/g, '')}` : ''
    },
    {
      id: 'sms',
      name: 'Mensagens (SMS)',
      aliases: ['sms', 'mensagens', 'mensagem de texto', 'imessage'],
      iosScheme: (q) => q ? `sms:?&body=${encodeURIComponent(q)}` : 'sms://',
      androidScheme: (q) => q ? `sms:?body=${encodeURIComponent(q)}` : 'sms:',
      webUrl: () => ''
    },
    {
      id: 'gmail',
      name: 'Gmail',
      aliases: ['gmail', 'google mail'],
      iosScheme: () => 'googlegmail://',
      androidScheme: () => 'googlegmail://',
      webUrl: () => 'https://mail.google.com/'
    },
    {
      id: 'email',
      name: 'E-mail',
      aliases: ['email', 'e-mail', 'mail', 'correio'],
      iosScheme: () => 'mailto:',
      androidScheme: () => 'mailto:',
      webUrl: () => 'mailto:'
    },
    {
      id: 'calendar',
      name: 'Calendário',
      aliases: ['calendario', 'calendário', 'google agenda'],
      iosScheme: () => 'calshow://',
      androidScheme: () => 'content://com.android.calendar/time/',
      webUrl: () => 'https://calendar.google.com/'
    },
    {
      id: 'notes',
      name: 'Notas',
      aliases: ['notas', 'bloco de notas', 'apple notes'],
      iosScheme: () => 'mobilenotes://',
      androidScheme: () => 'https://keep.google.com/',
      webUrl: () => 'https://keep.google.com/'
    },
    {
      id: 'music',
      name: 'Apple Music',
      aliases: ['apple music', 'musica', 'música'],
      iosScheme: () => 'music://',
      androidScheme: () => 'https://music.apple.com/',
      webUrl: () => 'https://music.apple.com/'
    },
    {
      id: 'shortcuts',
      name: 'Atalhos',
      aliases: ['atalhos', 'shortcuts'],
      iosScheme: (q) => q ? `shortcuts://run-shortcut?name=${encodeURIComponent(q)}` : 'shortcuts://',
      androidScheme: () => '',
      webUrl: () => ''
    },
    {
      id: 'camera',
      name: 'Câmera',
      aliases: ['camera', 'câmera', 'foto', 'fotos'],
      iosScheme: () => '',
      androidScheme: () => '',
      webUrl: () => '',
      note: 'Por segurança do navegador no celular, a câmera nativa só pode ser aberta diretamente por um atalho ou app instalado; no iPhone, use um Atalho chamado "Câmera" se quiser abrir em 1 toque.'
    },
    {
      id: 'settings',
      name: 'Ajustes',
      aliases: ['ajustes', 'configurações do celular', 'configuracoes do celular', 'ajustes do iphone'],
      iosScheme: () => 'App-prefs://',
      androidScheme: () => '',
      webUrl: () => '',
      note: 'Em alguns celulares o navegador bloqueia abrir Ajustes diretamente; toque no botão abaixo se quiser tentar.'
    },
    {
      id: 'uber',
      name: 'Uber',
      aliases: ['uber', 'carro'],
      iosScheme: () => 'uber://',
      androidScheme: () => 'uber://',
      webUrl: () => 'https://m.uber.com/'
    },
    {
      id: 'ifood',
      name: 'iFood',
      aliases: ['ifood', 'i-food', 'comida'],
      iosScheme: () => 'ifood://',
      androidScheme: () => 'ifood://',
      webUrl: () => 'https://www.ifood.com.br/'
    },
    {
      id: 'netflix',
      name: 'Netflix',
      aliases: ['netflix', 'filme', 'filmes'],
      iosScheme: () => 'nflx://',
      androidScheme: () => 'nflx://',
      webUrl: () => 'https://www.netflix.com/'
    },
    {
      id: 'twitter',
      name: 'X (Twitter)',
      aliases: ['twitter', 'x'],
      iosScheme: () => 'twitter://',
      androidScheme: () => 'twitter://',
      webUrl: () => 'https://x.com/'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      aliases: ['facebook', 'face'],
      iosScheme: () => 'fb://',
      androidScheme: () => 'fb://',
      webUrl: () => 'https://m.facebook.com/'
    },
    {
      id: 'pinterest',
      name: 'Pinterest',
      aliases: ['pinterest'],
      iosScheme: () => 'pinterest://',
      androidScheme: () => 'pinterest://',
      webUrl: () => 'https://br.pinterest.com/'
    },
    {
      id: 'appstore',
      name: 'App Store',
      aliases: ['app store', 'loja de aplicativos', 'play store'],
      iosScheme: () => 'itms-apps://itunes.apple.com/',
      androidScheme: () => 'market://search?q=',
      webUrl: () => 'https://apps.apple.com/'
    }
  ];

  // Estado inicial limpo (sem dados pré-cadastrados)
  function createDefaultState() {
    return {
      loggedIn: false,
      authMode: 'guest', // 'guest' | 'google'
      user: {
        id: null,
        name: 'Visitante',
        email: '',
        avatarUrl: ''
      },
      theme: 'dark',
      showFloatingMascot: true,
      voiceEnabled: true,
      personality: null, // escolhida uma única vez na 1ª conversa
      location: {
        country: '',
        state: '',
        city: ''
      },
      homeBlocks: {
        weather: true,
        quotes: true,
        news: true,
        agenda: true,
        routines: true,
        music: true
      },
      messages: [],
      memories: [],
      events: [],
      routines: [],
      scores: {
        tower: 0,
        snake: 0,
        ttt: 0
      },
      connectedIntegrations: {},
      studioMood: 'idle',
      studioBg: 'dark'
    };
  }

  let state = loadState();
  let currentTab = 'home';
  let agendaFilter = 'all';
  let selectedRoutineSteps = new Set(['weather', 'agenda']);
  let weatherCache = { status: 'empty', data: null, label: '' };
  let quotesCache = { status: 'loading', data: null };
  let newsCache = { status: 'loading', data: [] };
  let deferredInstallPrompt = null;
  let supabaseClient = null;
  let activeSpeechRec = null;
  let chatThinking = false;

  // --------- STORAGE ISOLADO POR CONTA + SYNC SUPABASE ---------
  function getAccountStorageKey(userId) {
    return userId ? `${STORAGE_KEY}:u_${userId}` : `${STORAGE_KEY}:guest`;
  }

  function mergeWithDefaults(parsed) {
    const base = createDefaultState();
    return {
      ...base,
      ...(parsed || {}),
      user: { ...base.user, ...((parsed && parsed.user) || {}) },
      location: { ...base.location, ...((parsed && parsed.location) || {}) },
      homeBlocks: { ...base.homeBlocks, ...((parsed && parsed.homeBlocks) || {}) },
      scores: { ...base.scores, ...((parsed && parsed.scores) || {}) }
    };
  }

  function loadState(userId = null) {
    try {
      const key = getAccountStorageKey(userId);
      const raw = localStorage.getItem(key) || (!userId ? localStorage.getItem(STORAGE_KEY) : null);
      if (!raw) return createDefaultState();
      return mergeWithDefaults(JSON.parse(raw));
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      const key = state.authMode === 'google' && state.user.id
        ? getAccountStorageKey(state.user.id)
        : getAccountStorageKey(null);
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignora erro de armazenamento em iframe restrito
    }
  }

  function isCloudReady() {
    return Boolean(state.authMode === 'google' && supabaseClient && state.user.id);
  }

  async function ensureSupabaseClient() {
    const cfg = loadSupabaseConfig();
    if (!cfg.url || !cfg.anonKey) return null;
    if (supabaseClient && supabaseClient._kobiUrl === cfg.url && supabaseClient._kobiKey === cfg.anonKey) {
      return supabaseClient;
    }
    try {
      if (!window.supabase) {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });
      }
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
      supabaseClient._kobiUrl = cfg.url;
      supabaseClient._kobiKey = cfg.anonKey;
      return supabaseClient;
    } catch {
      return null;
    }
  }

  let lastCloudWarnAt = 0;
  function warnCloudError(label, err) {
    console.warn(`[KOBI Supabase] ${label}:`, err);
    const now = Date.now();
    if (now - lastCloudWarnAt > 8000) {
      lastCloudWarnAt = now;
      const msg = (err && (err.message || err.details)) ? ` (${err.message || err.details})` : '';
      showToast(`Salvo localmente. Falha na nuvem (${label})${msg}`);
    }
  }

  async function syncProfileToCloud(lockPersonalityNow = false) {
    if (!isCloudReady()) return;
    const payload = {
      user_id: state.user.id,
      display_name: state.user.name || 'Usuário',
      avatar_url: state.user.avatarUrl || '',
      theme: state.theme,
      show_floating_mascot: state.showFloatingMascot,
      voice_enabled: state.voiceEnabled,
      location: state.location,
      home_blocks: state.homeBlocks,
      updated_at: new Date().toISOString()
    };
    if (state.personality) {
      payload.personality = state.personality;
      if (lockPersonalityNow) {
        payload.personality_locked_at = payload.updated_at;
      }
    }
    try {
      let { error } = await supabaseClient.from('kobi_profiles').upsert(payload, { onConflict: 'user_id' });
      if (error && payload.personality_locked_at) {
        delete payload.personality_locked_at;
        const retry = await supabaseClient.from('kobi_profiles').upsert(payload, { onConflict: 'user_id' });
        error = retry.error;
      }
      if (error) warnCloudError('perfil', error);
    } catch (err) {
      warnCloudError('perfil', err);
    }
  }

  async function syncMemoryInsert(item) {
    if (!isCloudReady() || !item) return;
    try {
      const { error } = await supabaseClient.from('kobi_memories').upsert({
        id: item.id,
        user_id: state.user.id,
        role: item.role,
        content: item.content,
        event_date: item.date || todayIso()
      }, { onConflict: 'id' });
      if (error) warnCloudError('memória', error);
    } catch (err) {
      warnCloudError('memória', err);
    }
  }

  async function syncMemoryDelete(id) {
    if (!isCloudReady()) return;
    try {
      const { error } = await supabaseClient.from('kobi_memories').delete().eq('id', id).eq('user_id', state.user.id);
      if (error) warnCloudError('excluir memória', error);
    } catch (err) {
      warnCloudError('excluir memória', err);
    }
  }

  async function syncEventUpsert(ev) {
    if (!isCloudReady() || !ev) return;
    try {
      const { error } = await supabaseClient.from('kobi_events').upsert({
        id: ev.id,
        user_id: state.user.id,
        title: ev.title,
        event_date: ev.date,
        event_time: ev.time,
        done: Boolean(ev.done),
        notified: Boolean(ev.notified)
      }, { onConflict: 'id' });
      if (error) warnCloudError('agenda', error);
    } catch (err) {
      warnCloudError('agenda', err);
    }
  }

  async function syncEventDelete(id) {
    if (!isCloudReady()) return;
    try {
      const { error } = await supabaseClient.from('kobi_events').delete().eq('id', id).eq('user_id', state.user.id);
      if (error) warnCloudError('excluir evento', error);
    } catch (err) {
      warnCloudError('excluir evento', err);
    }
  }

  async function syncRoutineUpsert(r) {
    if (!isCloudReady() || !r) return;
    try {
      const { error } = await supabaseClient.from('kobi_routines').upsert({
        id: r.id,
        user_id: state.user.id,
        name: r.name,
        trigger_phrase: r.trigger,
        steps: r.steps || []
      }, { onConflict: 'id' });
      if (error) warnCloudError('rotinas', error);
    } catch (err) {
      warnCloudError('rotinas', err);
    }
  }

  async function syncRoutineDelete(id) {
    if (!isCloudReady()) return;
    try {
      const { error } = await supabaseClient.from('kobi_routines').delete().eq('id', id).eq('user_id', state.user.id);
      if (error) warnCloudError('excluir rotina', error);
    } catch (err) {
      warnCloudError('excluir rotina', err);
    }
  }

  async function syncScoreUpsert(gameId, bestScore) {
    if (!isCloudReady()) return;
    try {
      const { error } = await supabaseClient.from('kobi_game_scores').upsert({
        user_id: state.user.id,
        game_id: gameId,
        best_score: bestScore,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,game_id' });
      if (error) warnCloudError('recorde', error);
    } catch (err) {
      warnCloudError('recorde', err);
    }
  }

  async function loadUserCloudData(sessionUser) {
    if (!supabaseClient || !sessionUser) return;
    const userId = sessionUser.id;
    const meta = sessionUser.user_metadata || {};

    // Preserva o cache local desta conta Google em vez de zerar tudo antes da resposta da nuvem
    const cached = loadState(userId);
    const merged = mergeWithDefaults(cached);
    merged.loggedIn = true;
    merged.authMode = 'google';
    merged.user = {
      id: userId,
      name: (cached && cached.user && cached.user.name && cached.user.name !== 'Visitante')
        ? cached.user.name
        : (meta.full_name || meta.name || (sessionUser.email ? sessionUser.email.split('@')[0] : 'Usuário')),
      email: sessionUser.email || (cached && cached.user ? cached.user.email : ''),
      avatarUrl: meta.avatar_url || meta.picture || (cached && cached.user ? cached.user.avatarUrl : '')
    };
    state = merged;

    let cloudErrors = [];
    try {
      const [profRes, memRes, evRes, rtRes, scRes] = await Promise.all([
        supabaseClient.from('kobi_profiles').select('*').eq('user_id', userId).maybeSingle(),
        supabaseClient.from('kobi_memories').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(200),
        supabaseClient.from('kobi_events').select('*').eq('user_id', userId).order('event_date', { ascending: true }),
        supabaseClient.from('kobi_routines').select('*').eq('user_id', userId).order('created_at', { ascending: true }),
        supabaseClient.from('kobi_game_scores').select('*').eq('user_id', userId)
      ]);

      if (profRes.error) {
        cloudErrors.push(profRes.error);
      } else if (profRes.data) {
        const p = profRes.data;
        if (p.display_name) state.user.name = p.display_name;
        if (p.avatar_url) state.user.avatarUrl = p.avatar_url;
        if (p.personality) state.personality = p.personality;
        if (p.theme) state.theme = p.theme;
        if (typeof p.show_floating_mascot === 'boolean') state.showFloatingMascot = p.show_floating_mascot;
        if (typeof p.voice_enabled === 'boolean') state.voiceEnabled = p.voice_enabled;
        if (p.location && (p.location.city || p.location.state || p.location.country)) {
          state.location = { ...state.location, ...p.location };
        }
        if (p.home_blocks) state.homeBlocks = { ...state.homeBlocks, ...p.home_blocks };
      } else {
        await syncProfileToCloud();
      }

      if (memRes.error) {
        cloudErrors.push(memRes.error);
      } else if (Array.isArray(memRes.data)) {
        if (memRes.data.length > 0) {
          const orderedMemories = memRes.data.slice().reverse();
          state.memories = orderedMemories.map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            date: m.event_date || todayIso()
          }));
          state.messages = orderedMemories
            .filter((m) => m.role === 'user' || m.role === 'assistant')
            .map((m) => ({
              role: m.role,
              content: m.content,
              time: m.created_at ? new Date(m.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : ''
            }));
        } else if (state.memories.length > 0) {
          // Nuvem vazia mas há cache local: envia de volta para a nuvem
          state.memories.forEach((m) => syncMemoryInsert(m));
        }
      }

      if (evRes.error) {
        cloudErrors.push(evRes.error);
      } else if (Array.isArray(evRes.data)) {
        if (evRes.data.length > 0) {
          state.events = evRes.data.map((e) => ({
            id: e.id,
            title: e.title,
            date: e.event_date,
            time: e.event_time,
            done: Boolean(e.done),
            notified: Boolean(e.notified)
          }));
        } else if (state.events.length > 0) {
          state.events.forEach((ev) => syncEventUpsert(ev));
        }
      }

      if (rtRes.error) {
        cloudErrors.push(rtRes.error);
      } else if (Array.isArray(rtRes.data)) {
        if (rtRes.data.length > 0) {
          state.routines = rtRes.data.map((r) => ({
            id: r.id,
            name: r.name,
            trigger: r.trigger_phrase,
            steps: Array.isArray(r.steps) ? r.steps : []
          }));
        } else if (state.routines.length > 0) {
          state.routines.forEach((rt) => syncRoutineUpsert(rt));
        }
      }

      if (scRes.error) {
        cloudErrors.push(scRes.error);
      } else if (Array.isArray(scRes.data)) {
        scRes.data.forEach((sc) => {
          if (sc.game_id in state.scores) {
            state.scores[sc.game_id] = Math.max(Number(state.scores[sc.game_id]) || 0, Number(sc.best_score) || 0);
          }
        });
      }

      if (cloudErrors.length > 0) {
        warnCloudError('carregar dados', cloudErrors[0]);
      }
    } catch (err) {
      warnCloudError('sincronização', err);
    }

    saveState();
    enterApp();
  }

  function loadSupabaseConfig() {
    try {
      const raw = localStorage.getItem(SUPABASE_CONFIG_KEY);
      if (raw) return { ...SUPABASE_DEFAULTS, ...JSON.parse(raw) };
    } catch {}
    return { ...SUPABASE_DEFAULTS };
  }

  function saveSupabaseConfig(cfg) {
    try {
      localStorage.setItem(SUPABASE_CONFIG_KEY, JSON.stringify(cfg));
    } catch {}
  }


  async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  // --------- HELPERS UI ---------
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function openModal(title, bodyHtml, buttons = []) {
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = bodyHtml;
    const footer = $('modalFooter');
    footer.innerHTML = '';
    buttons.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn ${b.cls || 'btn-secondary'} btn-sm`;
      btn.textContent = b.label;
      btn.addEventListener('click', () => {
        if (b.onClick) b.onClick();
        if (!b.keepOpen) closeModal();
      });
      footer.appendChild(btn);
    });
    if (buttons.length === 0) {
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'btn btn-primary btn-sm';
      closeBtn.textContent = 'Fechar';
      closeBtn.addEventListener('click', closeModal);
      footer.appendChild(closeBtn);
    }
    $('modalOverlay').classList.remove('hidden');
  }

  function closeModal() {
    $('modalOverlay').classList.add('hidden');
  }

  // --------- MASCOTE SVG (fiel à imagem enviada: Falando, Feliz, Rindo + Parado) ---------
  function getKobySvgMarkup(mood) {
    let features = '';
    if (mood === 'talking') {
      features = `
        <g class="koby-eye-group">
          <rect class="koby-feature" x="34" y="29" width="8.5" height="17" rx="4.25" stroke-width="0"/>
          <rect class="koby-feature" x="57.5" y="29" width="8.5" height="17" rx="4.25" stroke-width="0"/>
        </g>
        <ellipse class="koby-feature koby-mouth-talk" cx="50" cy="54" rx="5.5" ry="4" stroke-width="0"/>
      `;
    } else if (mood === 'happy') {
      features = `
        <path class="koby-feature" d="M30 43 Q37.5 31 45 43" fill="none" stroke-width="5.6" stroke-linecap="round"/>
        <path class="koby-feature" d="M55 43 Q62.5 31 70 43" fill="none" stroke-width="5.6" stroke-linecap="round"/>
      `;
    } else if (mood === 'laughing') {
      features = `
        <path class="koby-feature" d="M30 40 Q37.5 29 45 40" fill="none" stroke-width="5.4" stroke-linecap="round"/>
        <path class="koby-feature" d="M55 40 Q62.5 29 70 40" fill="none" stroke-width="5.4" stroke-linecap="round"/>
        <path class="koby-feature" d="M43 50 Q50 57 57 50" fill="none" stroke-width="4.4" stroke-linecap="round"/>
      `;
    } else {
      // idle: olhos verticais calmos que piscam e respiram
      features = `
        <g class="koby-eye-group">
          <rect class="koby-feature" x="34" y="30" width="8.5" height="19" rx="4.25" stroke-width="0"/>
          <rect class="koby-feature" x="57.5" y="30" width="8.5" height="19" rx="4.25" stroke-width="0"/>
        </g>
      `;
    }
    return `
      <svg class="koby-svg" viewBox="0 0 100 76" xmlns="http://www.w3.org/2000/svg">
        <rect class="koby-face-rect" x="8" y="6" width="84" height="64" rx="22"/>
        ${features}
      </svg>
    `;
  }

  function renderMascotEl(el, mood) {
    if (!el) return;
    el.dataset.mood = mood;
    el.innerHTML = getKobySvgMarkup(mood);
  }

  function refreshAllMascots(tempMood) {
    document.querySelectorAll('.koby-mascot').forEach((el) => {
      if (el.id === 'studioMascot') {
        renderMascotEl(el, state.studioMood);
      } else {
        renderMascotEl(el, tempMood || el.dataset.mood || 'idle');
      }
    });
  }

  // Exporta PNG 1024x1024 nítido do Koby
  function generateKobyPngBlob(mood, bgMode) {
    return new Promise((resolve) => {
      const size = 1024;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      let faceColor = '#ffffff';
      let eyeColor = '#0a0d14';

      if (bgMode === 'dark') {
        ctx.fillStyle = '#07090f';
        ctx.fillRect(0, 0, size, size);
      } else if (bgMode === 'light') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        faceColor = '#0d121c';
        eyeColor = '#ffffff';
      }

      // Centraliza a carinha 100x76 dentro de 1024x1024
      const scale = 7.4;
      const offsetX = (size - 100 * scale) / 2;
      const offsetY = (size - 76 * scale) / 2;

      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);

      // Rounded rect da face
      roundRect(ctx, 8, 6, 84, 64, 22);
      ctx.fillStyle = faceColor;
      ctx.fill();

      ctx.fillStyle = eyeColor;
      ctx.strokeStyle = eyeColor;
      ctx.lineCap = 'round';

      if (mood === 'talking') {
        roundRect(ctx, 34, 29, 8.5, 17, 4.25);
        ctx.fill();
        roundRect(ctx, 57.5, 29, 8.5, 17, 4.25);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(50, 54, 5.5, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (mood === 'happy') {
        ctx.lineWidth = 5.6;
        ctx.beginPath();
        ctx.moveTo(30, 43);
        ctx.quadraticCurveTo(37.5, 31, 45, 43);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(55, 43);
        ctx.quadraticCurveTo(62.5, 31, 70, 43);
        ctx.stroke();
      } else if (mood === 'laughing') {
        ctx.lineWidth = 5.4;
        ctx.beginPath();
        ctx.moveTo(30, 40);
        ctx.quadraticCurveTo(37.5, 29, 45, 40);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(55, 40);
        ctx.quadraticCurveTo(62.5, 29, 70, 40);
        ctx.stroke();
        ctx.lineWidth = 4.4;
        ctx.beginPath();
        ctx.moveTo(43, 50);
        ctx.quadraticCurveTo(50, 57, 57, 50);
        ctx.stroke();
      } else {
        roundRect(ctx, 34, 30, 8.5, 19, 4.25);
        ctx.fill();
        roundRect(ctx, 57.5, 30, 8.5, 19, 4.25);
        ctx.fill();
      }

      ctx.restore();
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // --------- TEMA ---------
  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    const meta = $('metaThemeColor');
    if (meta) meta.content = state.theme === 'light' ? '#f2f4f8' : '#06080e';

    const label = $('themeQuickLabel');
    if (label) label.textContent = state.theme === 'light' ? 'Modo escuro' : 'Modo claro';

    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeChoice === state.theme);
    });
    saveState();
    syncProfileToCloud();
  }

  // --------- RELÓGIO E STATUS DO DISPOSITIVO ---------
  function updateDeviceStatus() {
    const el = $('deviceStatusLine');
    if (!el) return;
    const now = new Date();
    const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const online = navigator.onLine ? 'Online' : 'Offline';
    const place = state.location.city ? ` • ${state.location.city}` : '';
    el.textContent = `${time} • ${online}${place}`;
  }

  // --------- AVATAR & SAUDAÇÃO ---------
  function renderProfileHeader() {
    const name = (state.user.name || 'Visitante').trim();
    const first = name.split(' ')[0] || 'Visitante';
    const initial = first.charAt(0).toUpperCase();
    const avatarHtml = state.user.avatarUrl
      ? `<img src="${escapeHtml(state.user.avatarUrl)}" alt="${escapeHtml(name)}" />`
      : escapeHtml(initial);

    $('sidebarAvatar').innerHTML = avatarHtml;
    $('topbarAvatar').innerHTML = avatarHtml;
    $('sidebarUserName').textContent = name;
    $('sidebarAccountType').textContent = state.authMode === 'google' ? 'Conta Google' : 'Modo local';
    $('greetingText').textContent = `Olá, ${first}`;
    $('profileNameInput').value = name === 'Visitante' ? '' : name;
  }

  // --------- NAVEGAÇÃO ---------
  function renderNav() {
    const sidebarNav = $('sidebarNav');
    sidebarNav.innerHTML = NAV_ITEMS.map((item) => `
      <button class="nav-item ${currentTab === item.id ? 'active' : ''}" ${currentTab === item.id ? 'aria-current="page"' : ''} type="button" data-tab="${item.id}">
        ${ICONS[item.icon]}
        <span>${item.label}</span>
      </button>
    `).join('');

    const bottomNav = $('bottomNav');
    bottomNav.innerHTML = NAV_ITEMS.filter((i) => i.mobileBar).map((item) => `
      <button class="bottom-item ${currentTab === item.id ? 'active' : ''}" ${currentTab === item.id ? 'aria-current="page"' : ''} type="button" data-tab="${item.id}">
        ${ICONS[item.icon]}
        <span>${item.label}</span>
      </button>
    `).join('');

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
  }

  function stopAllGames() {
    if (towerAnim) {
      cancelAnimationFrame(towerAnim);
      towerAnim = null;
    }
    if (towerState) towerState.running = false;
    if (snakeTimer) {
      clearInterval(snakeTimer);
      snakeTimer = null;
    }
    if (snakeState) snakeState.running = false;
  }

  function switchTab(tabId) {
    if (currentTab === 'games' && tabId !== 'games') {
      stopAllGames();
    }
    currentTab = tabId;
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${tabId}`);
    });
    renderNav();
    closeSidebar();
    updateFloatingBubble();

    if (tabId === 'home') renderHomeCards();
    if (tabId === 'chat') renderChatView();
    if (tabId === 'agenda') renderAgenda();
    if (tabId === 'routines') renderRoutines();
    if (tabId === 'games') refreshGameHud();
    if (tabId === 'koby') renderKobyStudio();
    if (tabId === 'integrations') renderIntegrations();
    if (tabId === 'settings') renderSettings();
  }

  function updateFloatingBubble() {
    const widget = $('floatingKobyWidget');
    const restore = $('btnRestoreBubble');
    // Na Home e no estúdio Koby, o mascote já está em destaque maior
    if (currentTab === 'home' || currentTab === 'koby') {
      widget.classList.add('hidden');
      restore.classList.add('hidden');
      return;
    }
    if (state.showFloatingMascot) {
      widget.classList.remove('hidden');
      restore.classList.add('hidden');
    } else {
      widget.classList.add('hidden');
      restore.classList.remove('hidden');
    }
  }

  function openSidebar() {
    $('sidebar').classList.add('open');
    $('sidebarOverlay').classList.remove('hidden');
  }
  function closeSidebar() {
    $('sidebar').classList.remove('open');
    $('sidebarOverlay').classList.add('hidden');
  }

  // --------- CLIMA, COTAÇÕES E NOTÍCIAS EM TEMPO REAL ---------
  async function fetchWeather() {
    const { city, state: st, country } = state.location;
    if (!city) {
      weatherCache = { status: 'unset', data: null, label: '' };
      if (currentTab === 'home') renderHomeCards();
      return;
    }

    weatherCache.status = 'loading';
    if (currentTab === 'home') renderHomeCards();

    try {
      const q = encodeURIComponent([city, st, country].filter(Boolean).join(', '));
      const geoRes = await fetchWithTimeout(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=pt&format=json`);
      const geoJson = await geoRes.json();
      const results = geoJson.results || [];
      if (!results.length) {
        weatherCache = { status: 'error', data: null, label: `Cidade não encontrada (${city}).` };
        if (currentTab === 'home') renderHomeCards();
        return;
      }

      const norm = (s) => String(s || '').toLowerCase();
      const match = results.find((r) =>
        (!country || norm(r.country).includes(norm(country)) || norm(r.country_code) === norm(country)) &&
        (!st || norm(r.admin1).includes(norm(st)))
      ) || results[0];

      const fcRes = await fetchWithTimeout(
        `https://api.open-meteo.com/v1/forecast?latitude=${match.latitude}&longitude=${match.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
      );
      const fcJson = await fcRes.json();
      const cur = fcJson.current || {};

      weatherCache = {
        status: 'ok',
        label: `${match.name}${match.admin1 ? `, ${match.admin1}` : ''}`,
        data: {
          temp: Math.round(cur.temperature_2m ?? 0),
          humidity: cur.relative_humidity_2m ?? 0,
          wind: Math.round(cur.wind_speed_10m ?? 0),
          desc: weatherCodeLabel(cur.weather_code)
        }
      };
    } catch {
      weatherCache = { status: 'error', data: null, label: `Sem conexão para buscar o clima (${decodeURIComponent(q || city)}).` };
    }
    if (currentTab === 'home') renderHomeCards();
  }

  function weatherCodeLabel(code) {
    if (code === 0) return 'Céu limpo';
    if (code <= 3) return 'Parcialmente nublado';
    if (code <= 48) return 'Neblina';
    if (code <= 67) return 'Chuva';
    if (code <= 77) return 'Neve';
    if (code <= 82) return 'Pancadas de chuva';
    if (code >= 95) return 'Trovoadas';
    return 'Tempo variável';
  }

  async function fetchQuotes() {
    quotesCache.status = 'loading';
    try {
      const res = await fetchWithTimeout('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL');
      const json = await res.json();
      quotesCache = {
        status: 'ok',
        data: [
          { pair: 'Dólar (USD)', val: Number(json.USDBRL.bid).toFixed(2), pct: Number(json.USDBRL.pctChange).toFixed(2) },
          { pair: 'Euro (EUR)', val: Number(json.EURBRL.bid).toFixed(2), pct: Number(json.EURBRL.pctChange).toFixed(2) },
          { pair: 'Bitcoin (BTC)', val: Math.round(Number(json.BTCBRL.bid)).toLocaleString('pt-BR'), pct: Number(json.BTCBRL.pctChange).toFixed(2) }
        ]
      };
    } catch {
      quotesCache = { status: 'error', data: null };
    }
    if (currentTab === 'home') renderHomeCards();
  }

  async function fetchNews() {
    newsCache.status = 'loading';
    try {
      const rssUrl = encodeURIComponent('https://news.google.com/rss?hl=pt-BR&gl=BR&ceid=BR:pt-419');
      const res = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
      const json = await res.json();
      const items = (json.items || []).slice(0, 4).map((i) => ({
        title: i.title,
        link: i.link
      }));
      newsCache = items.length ? { status: 'ok', data: items } : { status: 'error', data: [] };
    } catch {
      newsCache = { status: 'error', data: [] };
    }
    if (currentTab === 'home') renderHomeCards();
  }

  // --------- RENDER HOME ---------
  function renderBlocksPicker(containerId) {
    const el = $(containerId);
    if (!el) return;
    el.innerHTML = HOME_BLOCKS.map((b) => `
      <button class="chip ${state.homeBlocks[b.id] ? 'active' : ''}" type="button" data-toggle-block="${b.id}">
        ${b.label}
      </button>
    `).join('');
    el.querySelectorAll('[data-toggle-block]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleBlock;
        state.homeBlocks[id] = !state.homeBlocks[id];
        saveState();
        syncProfileToCloud();
        renderBlocksPicker('blocksPickerList');
        renderBlocksPicker('settingsBlocksList');
        renderHomeCards();
      });
    });
  }

  function renderHomeCards() {
    const grid = $('homeCardsGrid');
    const cards = [];

    if (state.homeBlocks.weather) {
      let body = '';
      if (weatherCache.status === 'unset') {
        body = `<p class="empty-state">Escolha seu país, estado e cidade para ver o clima em tempo real.</p>
                <button class="btn-link" type="button" data-go-tab="settings">Definir localidade</button>`;
      } else if (weatherCache.status === 'loading') {
        body = `<p class="empty-state">Buscando clima em tempo real...</p>`;
      } else if (weatherCache.status === 'ok') {
        const d = weatherCache.data;
        body = `
          <div class="metric-big tabular">${d.temp}°C</div>
          <p class="muted">${escapeHtml(weatherCache.label)} • ${escapeHtml(d.desc)}</p>
          <div class="metric-row"><span>Umidade</span><strong class="tabular">${d.humidity}%</strong></div>
          <div class="metric-row"><span>Vento</span><strong class="tabular">${d.wind} km/h</strong></div>
        `;
      } else {
        body = `<p class="empty-state">${escapeHtml(weatherCache.label || 'Não foi possível carregar o clima agora.')}</p>
                <button class="btn-link" type="button" id="btnRetryWeather">Tentar novamente</button>`;
      }
      cards.push(`<article class="card"><div class="card-head"><span class="card-kicker">Clima</span></div>${body}</article>`);
    }

    if (state.homeBlocks.quotes) {
      let body = '';
      if (quotesCache.status === 'ok' && quotesCache.data) {
        body = quotesCache.data.map((q) => `
          <div class="metric-row">
            <span>${q.pair}</span>
            <strong class="tabular">R$ ${q.val} (${Number(q.pct) >= 0 ? '+' : ''}${q.pct}%)</strong>
          </div>
        `).join('');
      } else if (quotesCache.status === 'loading') {
        body = `<p class="empty-state">Carregando cotações...</p>`;
      } else {
        body = `<p class="empty-state">Cotações indisponíveis offline.</p>`;
      }
      cards.push(`<article class="card"><div class="card-head"><span class="card-kicker">Cotações</span></div>${body}</article>`);
    }

    if (state.homeBlocks.news) {
      let body = '';
      if (newsCache.status === 'ok' && newsCache.data.length) {
        body = newsCache.data.map((n) => `
          <a class="news-item" href="${escapeHtml(n.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(n.title)}</a>
        `).join('');
      } else if (newsCache.status === 'loading') {
        body = `<p class="empty-state">Carregando notícias...</p>`;
      } else {
        body = `<p class="empty-state">Não foi possível atualizar as notícias agora.</p>`;
      }
      cards.push(`<article class="card"><div class="card-head"><span class="card-kicker">Notícias</span></div>${body}</article>`);
    }

    if (state.homeBlocks.agenda) {
      const next = state.events.filter((e) => !e.done).slice(0, 3);
      const body = next.length
        ? next.map((e) => `<div class="metric-row"><span>${escapeHtml(e.title)}</span><strong class="tabular">${escapeHtml(e.time)}</strong></div>`).join('')
        : `<p class="empty-state">Nenhum compromisso cadastrado ainda.</p>
           <button class="btn-link" type="button" data-go-tab="agenda">Adicionar compromisso</button>`;
      cards.push(`<article class="card"><div class="card-head"><span class="card-kicker">Agenda</span></div>${body}</article>`);
    }

    if (state.homeBlocks.routines) {
      const list = state.routines.slice(0, 3);
      const body = list.length
        ? list.map((r) => `
            <div class="metric-row">
              <span>${escapeHtml(r.name)}</span>
              <button class="btn-link" type="button" data-run-routine="${r.id}">Executar</button>
            </div>
          `).join('')
        : `<p class="empty-state">Nenhuma rotina criada. Monte sua primeira sequência.</p>
           <button class="btn-link" type="button" data-go-tab="routines">Criar rotina</button>`;
      cards.push(`<article class="card"><div class="card-head"><span class="card-kicker">Rotinas</span></div>${body}</article>`);
    }

    if (state.homeBlocks.music) {
      cards.push(`
        <article class="card">
          <div class="card-head"><span class="card-kicker">Música</span></div>
          <p class="empty-state">Conecte sua conta do Spotify em Integrações para controlar suas playlists por voz.</p>
          <div class="eq-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
          <button class="btn-link" type="button" data-go-tab="integrations" style="margin-top:8px;">Conectar Spotify</button>
        </article>
      `);
    }

    grid.innerHTML = cards.length
      ? cards.join('')
      : `<div class="card"><p class="empty-state">Todos os blocos estão ocultos. Clique em "Blocos" acima para escolher o que deseja ver.</p></div>`;

    grid.querySelectorAll('[data-go-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
    });
    grid.querySelectorAll('[data-run-routine]').forEach((btn) => {
      btn.addEventListener('click', () => runRoutine(btn.dataset.runRoutine));
    });
    const retry = $('btnRetryWeather');
    if (retry) retry.addEventListener('click', fetchWeather);
  }

  // --------- CHAT, PERSONALIDADE TRAVADA, AÇÕES, APPS NATIVOS E MEMÓRIA ---------
  function getLongTermFacts() {
    return state.memories.filter((m) => m.role === 'note' || m.role === 'fact');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function formatChatText(str) {
    let safe = escapeHtml(str || '');
    safe = safe.replace(/`([^`]+)`/g, '<code>$1</code>');
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/\n/g, '<br>');
    return safe;
  }

  function getSourceLabel(source) {
    if (source === 'gemini') return { text: 'Gemini', cls: 'is-gemini' };
    if (source === 'action') return { text: 'Ação', cls: 'is-action' };
    if (source === 'local') return { text: 'Local', cls: '' };
    return null;
  }

  function isIosDevice() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent || '') ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function resolveNativeApp(queryName) {
    const norm = normalizeText(queryName);
    if (!norm) return null;
    for (const app of NATIVE_APPS) {
      if (app.id === norm || normalizeText(app.name) === norm) return app;
      if (app.aliases.some((a) => normalizeText(a) === norm)) return app;
    }
    for (const app of NATIVE_APPS) {
      if (norm.includes(normalizeText(app.name))) return app;
      if (app.aliases.some((a) => {
        const na = normalizeText(a);
        return na.length >= 2 && new RegExp(`\\b${na.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(norm);
      })) return app;
    }
    return null;
  }

  function buildAppLaunchData(app, extraQuery = '') {
    if (!app) return null;
    const isIos = isIosDevice();
    const schemeUrl = isIos ? app.iosScheme(extraQuery) : (app.androidScheme(extraQuery) || app.iosScheme(extraQuery));
    const webUrl = app.webUrl ? app.webUrl(extraQuery) : '';
    const primaryUrl = schemeUrl || webUrl;
    return {
      appId: app.id,
      name: app.name,
      label: `Abrir ${app.name}`,
      url: primaryUrl,
      webUrl: webUrl && webUrl !== primaryUrl ? webUrl : '',
      note: app.note || ''
    };
  }

  function triggerNativeUrl(url) {
    if (!url || /^\s*javascript:/i.test(url)) return false;
    try {
      const a = document.createElement('a');
      a.href = url;
      if (url.startsWith('http://') || url.startsWith('https://')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      return true;
    } catch {
      return false;
    }
  }

  function detectOpenAppIntent(rawText) {
    const t = String(rawText || '').trim();
    const norm = normalizeText(t);

    // Exemplos: "abrir whatsapp", "abre o spotify", "abra youtube music", "liga para 81999999999"
    const callMatch = t.match(/^(?:liga|ligar|ligue|chama|chamar)\s+(?:para\s+|pro\s+|pra\s+)?(\+?[0-9\s\-()]{6,})$/i);
    if (callMatch) {
      const phoneApp = NATIVE_APPS.find((a) => a.id === 'phone');
      const digits = callMatch[1].trim();
      return { app: phoneApp, extra: digits };
    }

    const openMatch = norm.match(/^(?:por favor\s+)?(?:pode\s+)?(?:abrir|abre|abra|iniciar|inicia|executar|executa|acessar|acessa|entrar no|entrar na|open)\s+(?:o\s+|a\s+|meu\s+|minha\s+|aplicativo\s+|app\s+)*(?:do\s+|da\s+)?(.+)$/i);
    if (!openMatch) return null;

    const rest = openMatch[1].trim();
    // Permite "abrir youtube e pesquisar lo-fi" ou "abrir spotify lo-fi"
    const splitMatch = rest.match(/^([a-z0-9\s\-]+?)(?:\s+(?:e\s+)?(?:pesquisar|buscar|procurar|tocar|para|pra|com)\s+(.+))?$/i);
    const candidate = splitMatch ? splitMatch[1].trim() : rest;
    const extra = splitMatch && splitMatch[2] ? splitMatch[2].trim() : '';

    let app = resolveNativeApp(candidate);
    if (!app) {
      app = resolveNativeApp(rest);
      if (app) return { app, extra: '' };
    }
    return app ? { app, extra } : null;
  }

  function renderChatView() {
    $('memoryCount').textContent = getLongTermFacts().length;
    updateMicUi();

    const gate = $('personalityGate');
    const chatBox = $('chatContainer');

    if (!state.personality) {
      gate.classList.remove('hidden');
      chatBox.classList.add('hidden');
      $('chatPersonalityLabel').textContent = 'Escolha única na primeira conversa';
      const opts = $('personalityOptions');
      opts.innerHTML = PERSONALITIES.map((p) => `
        <button class="personality-card" type="button" data-pick-personality="${p.id}">
          <strong>${p.name}</strong>
          <span>${p.desc}</span>
        </button>
      `).join('');
      opts.querySelectorAll('[data-pick-personality]').forEach((btn) => {
        btn.addEventListener('click', () => confirmPersonality(btn.dataset.pickPersonality));
      });
      return;
    }

    gate.classList.add('hidden');
    chatBox.classList.remove('hidden');
    const chosen = PERSONALITIES.find((p) => p.id === state.personality);
    const factsCount = getLongTermFacts().length;
    $('chatPersonalityLabel').textContent = `Estilo: ${chosen ? chosen.name : state.personality} • ${factsCount} fato(s) na memória`;

    const list = $('chatMessages');
    if (!state.messages.length && !chatThinking) {
      list.innerHTML = `<div class="msg msg-assistant"><div class="msg-content">Tudo certo! Já estou pronto. Posso ver clima, agenda, cotações, guardar fatos, criar lembretes e abrir aplicativos do seu celular.</div><span class="msg-meta">KOBI</span></div>`;
      return;
    }

    const messagesHtml = state.messages.map((m) => {
      const src = m.role === 'assistant' ? getSourceLabel(m.source) : null;
      const badgeHtml = src ? `<span class="msg-source-badge ${src.cls}">${src.text}</span>` : '';
      let actionHtml = '';
      if (m.actionCard && m.actionCard.url) {
        const secondaryBtn = m.actionCard.webUrl
          ? `<a class="msg-action-btn is-secondary" href="${escapeHtml(m.actionCard.webUrl)}" target="_blank" rel="noopener noreferrer">Abrir na web</a>`
          : '';
        actionHtml = `
          <div class="msg-action-card">
            <a class="msg-action-btn" href="${escapeHtml(m.actionCard.url)}" ${m.actionCard.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
              ${ICONS.external}
              <span>${escapeHtml(m.actionCard.label || 'Abrir app')}</span>
            </a>
            ${secondaryBtn}
          </div>
        `;
      }
      return `
        <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-assistant'}">
          <div class="msg-content">${formatChatText(m.content)}</div>
          ${actionHtml}
          <span class="msg-meta">
            <span>${m.role === 'user' ? 'Você' : 'KOBI'}${m.time ? ` • ${escapeHtml(m.time)}` : ''}</span>
            ${badgeHtml}
          </span>
        </div>
      `;
    }).join('');

    const typingHtml = chatThinking
      ? `<div class="msg msg-assistant"><div class="msg-typing"><span>Pensando</span><span class="typing-dots"><span></span><span></span><span></span></span></div></div>`
      : '';

    list.innerHTML = messagesHtml + typingHtml;
    list.scrollTop = list.scrollHeight;
  }

  function confirmPersonality(personalityId) {
    const p = PERSONALITIES.find((x) => x.id === personalityId);
    if (!p) return;
    openModal(
      'Confirmar personalidade',
      `<p>Você escolheu <strong>${p.name}</strong>. Essa escolha é permanente e não poderá ser alterada em Configurações depois.</p>`,
      [
        { label: 'Voltar', cls: 'btn-secondary' },
        {
          label: 'Confirmar para sempre',
          cls: 'btn-primary',
          onClick: () => {
            state.personality = personalityId;
            state.messages.push({
              role: 'assistant',
              content: getFirstGreeting(personalityId),
              time: nowTime(),
              source: 'local'
            });
            saveState();
            syncProfileToCloud(true);
            renderChatView();
            speakIfEnabled(state.messages[0].content);
          }
        }
      ]
    );
  }

  function getFirstGreeting(pId) {
    if (pId === 'direto') return 'Pronto. Personalidade definida como direta. Como posso ajudar agora?';
    if (pId === 'engracado') return 'Fechado! Agora não tem mais volta — espero que aguente minhas piadas. O que manda?';
    if (pId === 'focado') return 'Perfeito. Modo produtivo travado. Qual é a sua prioridade número um agora?';
    return 'Aí sim! Que bom começar com você. Tudo que você me pedir pra guardar fica na minha memória pra te ajudar melhor.';
  }

  function updateMicUi() {
    const btn = $('btnMicToggle');
    const onIcon = $('micIconOn');
    const offIcon = $('micIconOff');
    const hint = $('voiceStateText');

    if (state.voiceEnabled) {
      btn.classList.add('is-on');
      btn.classList.remove('is-muted');
      onIcon.classList.remove('hidden');
      offIcon.classList.add('hidden');
      btn.title = 'Voz ativa (toque para mutar)';
      hint.textContent = 'Áudio ativo: o KOBI pode responder falando.';
    } else {
      btn.classList.remove('is-on');
      btn.classList.add('is-muted');
      onIcon.classList.add('hidden');
      offIcon.classList.remove('hidden');
      btn.title = 'Voz mutada (apenas texto)';
      hint.textContent = 'Áudio silenciado: o KOBI responde apenas por texto.';
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
  }

  function speakIfEnabled(text) {
    if (!state.voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const plain = String(text || '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
      const utter = new SpeechSynthesisUtterance(plain);
      utter.lang = 'pt-BR';
      utter.rate = 1.04;
      utter.onstart = () => refreshAllMascots('talking');
      utter.onend = () => refreshAllMascots('idle');
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  async function getEdgeAuthToken(sbCfg) {
    if (isCloudReady() && supabaseClient) {
      try {
        const { data } = await supabaseClient.auth.getSession();
        if (data && data.session && data.session.access_token) {
          return data.session.access_token;
        }
      } catch {}
    }
    return sbCfg.anonKey;
  }

  function addLongTermFact(content) {
    const clean = String(content || '').trim();
    if (!clean) return null;
    const exists = getLongTermFacts().some((m) => normalizeText(m.content) === normalizeText(clean));
    if (exists) return null;
    const fact = { id: uid(), role: 'note', content: clean, date: todayIso() };
    state.memories.push(fact);
    syncMemoryInsert(fact);
    return fact;
  }

  function applyChatActions(actions) {
    if (!Array.isArray(actions) || !actions.length) return { actionCard: null, notes: [] };
    let actionCard = null;
    const notes = [];

    actions.forEach((act) => {
      if (!act || !act.type) return;

      if (act.type === 'open_app') {
        const app = resolveNativeApp(act.app || act.name || '');
        if (app) {
          const launch = buildAppLaunchData(app, act.query || act.target || '');
          if (launch && launch.url) {
            actionCard = launch;
            triggerNativeUrl(launch.url);
            notes.push(`App: ${app.name}`);
          }
        }
      } else if (act.type === 'add_event' && act.title) {
        const newEv = {
          id: uid(),
          title: String(act.title).trim(),
          date: act.date || todayIso(),
          time: act.time || '09:00',
          done: false,
          notified: false
        };
        state.events.push(newEv);
        syncEventUpsert(newEv);
        if (currentTab === 'agenda') renderAgenda();
        if (currentTab === 'home') renderHomeCards();
        notes.push(`Agenda: ${newEv.title} (${formatDateBr(newEv.date)} às ${newEv.time})`);
      } else if (act.type === 'complete_event' && act.title) {
        const target = normalizeText(act.title);
        const ev = state.events.find((e) => !e.done && normalizeText(e.title).includes(target));
        if (ev) {
          ev.done = true;
          syncEventUpsert(ev);
          if (currentTab === 'agenda') renderAgenda();
          if (currentTab === 'home') renderHomeCards();
          notes.push(`Concluído: ${ev.title}`);
        }
      } else if (act.type === 'delete_event' && act.title) {
        const target = normalizeText(act.title);
        const ev = state.events.find((e) => normalizeText(e.title).includes(target));
        if (ev) {
          state.events = state.events.filter((x) => x.id !== ev.id);
          syncEventDelete(ev.id);
          if (currentTab === 'agenda') renderAgenda();
          if (currentTab === 'home') renderHomeCards();
          notes.push(`Removido: ${ev.title}`);
        }
      } else if (act.type === 'save_fact' && act.content) {
        const saved = addLongTermFact(act.content);
        if (saved) notes.push('Fato salvo na memória');
      } else if (act.type === 'run_routine') {
        const r = state.routines.find((x) =>
          (act.id && x.id === act.id) ||
          (act.name && normalizeText(x.name).includes(normalizeText(act.name)))
        );
        if (r) {
          notes.push(`Rotina: ${r.name}`);
          runRoutine(r.id);
        }
      } else if (act.type === 'set_theme' && (act.theme === 'light' || act.theme === 'dark')) {
        applyTheme(act.theme);
        notes.push(`Tema: ${act.theme === 'light' ? 'claro' : 'escuro'}`);
      } else if (act.type === 'toggle_voice' && typeof act.enabled === 'boolean') {
        state.voiceEnabled = act.enabled;
        syncProfileToCloud();
        updateMicUi();
        notes.push(`Voz: ${act.enabled ? 'ativada' : 'mutada'}`);
      }
    });

    saveState();
    $('memoryCount').textContent = getLongTermFacts().length;
    return { actionCard, notes };
  }

  async function sendChatMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    if (!state.personality) {
      showToast('Escolha a personalidade do KOBI primeiro.');
      return;
    }

    const userMsg = { role: 'user', content: clean, time: nowTime() };
    state.messages.push(userMsg);
    // Salva histórico na nuvem sem poluir a lista de fatos de longo prazo
    syncMemoryInsert({ id: uid(), role: 'user', content: clean, date: todayIso() });
    saveState();

    // Execução imediata de abertura de app (mantém gesto do usuário no iOS!)
    const immediateApp = detectOpenAppIntent(clean);
    if (immediateApp) {
      const launch = buildAppLaunchData(immediateApp.app, immediateApp.extra);
      if (launch && launch.url) {
        triggerNativeUrl(launch.url);
        const noteSuffix = launch.note ? `\n${launch.note}` : '';
        pushAssistantReply(
          `Abrindo **${launch.name}** no seu telefone.${noteSuffix}`,
          'happy',
          'action',
          launch
        );
        return;
      }
    }

    // Verifica se bateu com alguma frase-gatilho de rotina
    const matchedRoutine = state.routines.find(
      (r) => r.trigger && normalizeText(clean).includes(normalizeText(r.trigger))
    );
    if (matchedRoutine) {
      const summary = buildRoutineSummary(matchedRoutine);
      pushAssistantReply(summary, 'happy', 'action');
      return;
    }

    // Mostra indicador "Pensando..." enquanto consulta a IA
    chatThinking = true;
    renderChatView();
    refreshAllMascots('idle');

    // Se Supabase estiver configurado, chama Edge Function do Gemini com contexto completo
    const sbCfg = loadSupabaseConfig();
    if (sbCfg.url && sbCfg.anonKey) {
      try {
        const authToken = await getEdgeAuthToken(sbCfg);
        const res = await fetchWithTimeout(`${sbCfg.url.replace(/\/$/, '')}/functions/v1/kobi-gemini`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: sbCfg.anonKey,
            Authorization: `Bearer ${authToken}`
          },
          body: JSON.stringify({
            message: clean,
            personality: state.personality,
            userName: state.user.name,
            now: new Date().toISOString(),
            localDate: todayIso(),
            localTime: nowTime(),
            location: state.location,
            facts: getLongTermFacts().slice(-30).map((m) => ({ content: m.content, date: m.date })),
            history: state.messages.slice(-12).map((m) => ({ role: m.role, content: m.content })),
            context: {
              weather: weatherCache.status === 'ok' ? { label: weatherCache.label, ...weatherCache.data } : null,
              quotes: quotesCache.status === 'ok' ? quotesCache.data : null,
              news: newsCache.status === 'ok' ? newsCache.data.slice(0, 4).map((n) => n.title) : [],
              events: state.events.filter((e) => !e.done).slice(0, 12),
              routines: state.routines.map((r) => ({ id: r.id, name: r.name, trigger: r.trigger, steps: r.steps }))
            },
            availableApps: NATIVE_APPS.map((a) => ({ id: a.id, name: a.name, aliases: a.aliases }))
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.reply) {
            chatThinking = false;
            const { actionCard } = applyChatActions(data.actions);
            pushAssistantReply(data.reply, data.mood || 'talking', 'gemini', actionCard);
            return;
          }
        }
      } catch {
        // cai no modo local inteligente abaixo
      }
    }

    // Resposta local inteligente usando memória + clima + agenda + ações + apps
    const localReply = generateLocalReply(clean);
    setTimeout(() => {
      chatThinking = false;
      pushAssistantReply(localReply.text, localReply.mood, localReply.source || 'local', localReply.actionCard || null);
    }, 260);
  }

  function pushAssistantReply(content, mood = 'talking', source = 'local', actionCard = null) {
    chatThinking = false;
    state.messages.push({
      role: 'assistant',
      content,
      time: nowTime(),
      source,
      actionCard: actionCard || null
    });
    // Mantém histórico sincronizado na nuvem sem misturar com fatos de longo prazo
    syncMemoryInsert({ id: uid(), role: 'assistant', content, date: todayIso() });
    saveState();
    renderChatView();
    refreshAllMascots(mood);
    if (state.voiceEnabled) {
      speakIfEnabled(content);
    } else {
      setTimeout(() => refreshAllMascots('idle'), 1600);
    }
  }

  function addDaysIso(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function safeMathEval(expr) {
    const raw = String(expr || '').trim();
    if (!/^[\d.,\s+\-*/()xX÷]+$/.test(raw)) return null;
    const cleaned = raw.replace(/,/g, '.').replace(/[xX]/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
    if (!cleaned || !/\d/.test(cleaned) || !/[+\-*/]/.test(cleaned)) return null;

    let pos = 0;
    function parseExpression() {
      let left = parseTerm();
      while (pos < cleaned.length && (cleaned[pos] === '+' || cleaned[pos] === '-')) {
        const op = cleaned[pos++];
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }
    function parseTerm() {
      let left = parseFactor();
      while (pos < cleaned.length && (cleaned[pos] === '*' || cleaned[pos] === '/')) {
        const op = cleaned[pos++];
        const right = parseFactor();
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }
    function parseFactor() {
      if (cleaned[pos] === '+') { pos++; return parseFactor(); }
      if (cleaned[pos] === '-') { pos++; return -parseFactor(); }
      if (cleaned[pos] === '(') {
        pos++;
        const v = parseExpression();
        if (cleaned[pos] !== ')') throw new Error('Parêntese');
        pos++;
        return v;
      }
      const start = pos;
      while (pos < cleaned.length && /[\d.]/.test(cleaned[pos])) pos++;
      if (start === pos) throw new Error('Número esperado');
      const num = Number(cleaned.slice(start, pos));
      if (!Number.isFinite(num)) throw new Error('Número inválido');
      return num;
    }

    try {
      const val = parseExpression();
      if (pos !== cleaned.length || !Number.isFinite(val)) return null;
      return Number(val.toFixed(6));
    } catch {
      return null;
    }
  }

  function generateLocalReply(text) {
    const raw = String(text || '').trim();
    const norm = normalizeText(raw);
    const p = state.personality;

    // 1) Abrir aplicativo nativo (caso não tenha sido capturado antes)
    const appIntent = detectOpenAppIntent(raw);
    if (appIntent) {
      const launch = buildAppLaunchData(appIntent.app, appIntent.extra);
      if (launch && launch.url) {
        return {
          text: `Abrindo **${launch.name}** no seu telefone.${launch.note ? `\n${launch.note}` : ''}`,
          mood: 'happy',
          source: 'action',
          actionCard: launch
        };
      }
    }

    // 2) Salvar fato de longo prazo na memória
    const factMatch = raw.match(/^(?:lembra que|lembre que|anota que|anote que|guarda que|guarde que|salva na mem[oó]ria:?)\s+(.+)$/i);
    if (factMatch) {
      const factText = factMatch[1].trim().replace(/[.]+$/, '');
      addLongTermFact(factText);
      saveState();
      return {
        text: `Salvei na memória permanente: **${factText}**.`,
        mood: 'happy',
        source: 'action'
      };
    }

    // 3) Criar lembrete/evento na agenda por linguagem natural
    const remMatch = raw.match(/(?:me\s+lembr[ae]\s+(?:de\s+)?|agend[ae]\s+|marc[ae]\s+)(.+?)(?:\s+(hoje|amanh[ãa]|dia\s+\d{1,2}\/\d{1,2}))?(?:\s+(?:[àa]s|as)\s*(\d{1,2})(?::|h)?(\d{2})?h?)?$/i);
    if (remMatch && (remMatch[3] || remMatch[2])) {
      const title = remMatch[1].trim().replace(/\s+(hoje|amanh[ãa])$/i, '').trim();
      let date = todayIso();
      if (remMatch[2]) {
        const dWord = normalizeText(remMatch[2]);
        if (dWord.startsWith('amanha')) {
          date = addDaysIso(1);
        } else if (dWord.startsWith('dia')) {
          const parts = remMatch[2].replace(/[^\d/]/g, '').split('/');
          if (parts.length === 2) {
            const year = new Date().getFullYear();
            date = `${year}-${String(parts[1]).padStart(2, '0')}-${String(parts[0]).padStart(2, '0')}`;
          }
        }
      }
      const hh = remMatch[3] ? String(Math.min(23, Number(remMatch[3]))).padStart(2, '0') : '09';
      const mm = remMatch[4] ? String(Math.min(59, Number(remMatch[4]))).padStart(2, '0') : '00';
      const time = `${hh}:${mm}`;
      if (title) {
        const newEv = { id: uid(), title, date, time, done: false, notified: false };
        state.events.push(newEv);
        syncEventUpsert(newEv);
        saveState();
        if (currentTab === 'agenda') renderAgenda();
        if (currentTab === 'home') renderHomeCards();
        return {
          text: `Agendado: **${title}** para **${formatDateBr(date)} às ${time}**.`,
          mood: 'happy',
          source: 'action'
        };
      }
    }

    // 4) Comandos rápidos do app (tema e voz)
    if (norm.includes('modo claro') || norm.includes('tema claro')) {
      applyTheme('light');
      return { text: 'Pronto, ativei o **modo claro**.', mood: 'happy', source: 'action' };
    }
    if (norm.includes('modo escuro') || norm.includes('tema escuro')) {
      applyTheme('dark');
      return { text: 'Pronto, voltei para o **modo escuro**.', mood: 'happy', source: 'action' };
    }
    if (norm.includes('mutar') || norm.includes('muta a voz') || norm.includes('silenciar') || norm.includes('silencia')) {
      state.voiceEnabled = false;
      saveState();
      syncProfileToCloud();
      updateMicUi();
      return { text: 'Voz silenciada. Agora respondo só por texto.', mood: 'idle', source: 'action' };
    }
    if (norm.includes('ativar voz') || norm.includes('ativa a voz') || norm.includes('ligar voz')) {
      state.voiceEnabled = true;
      saveState();
      syncProfileToCloud();
      updateMicUi();
      return { text: 'Voz ativada novamente!', mood: 'happy', source: 'action' };
    }

    // 5) Resumo do dia
    if (norm.includes('resumo do dia') || norm === 'resumo' || norm.startsWith('bom dia')) {
      const lines = ['**Resumo de hoje:**'];
      if (weatherCache.status === 'ok') {
        const d = weatherCache.data;
        lines.push(`• Clima (${weatherCache.label}): **${d.temp}°C**, ${d.desc.toLowerCase()}, umidade ${d.humidity}%.`);
      } else {
        lines.push('• Clima: configure sua cidade em Configurações.');
      }
      const todayEvs = state.events.filter((e) => !e.done && e.date === todayIso());
      if (todayEvs.length) {
        lines.push(`• Agenda de hoje (${todayEvs.length}): ${todayEvs.map((e) => `${e.title} às ${e.time}`).join(', ')}.`);
      } else {
        const totalPending = state.events.filter((e) => !e.done).length;
        lines.push(`• Agenda: nenhum compromisso marcado para hoje (${totalPending} pendente(s) no geral).`);
      }
      if (quotesCache.status === 'ok' && quotesCache.data) {
        lines.push(`• Dólar: **R$ ${quotesCache.data[0].val}** | BTC: **R$ ${quotesCache.data[2].val}**.`);
      }
      if (newsCache.status === 'ok' && newsCache.data.length) {
        lines.push(`• Destaque: ${newsCache.data[0].title}`);
      }
      return { text: lines.join('\n'), mood: 'happy', source: 'local' };
    }

    // 6) Clima / tempo
    if (/(clima|tempo|chov|calor|frio|temperatura|previsao)/.test(norm)) {
      if (weatherCache.status === 'ok') {
        const d = weatherCache.data;
        return { text: `Em **${weatherCache.label}**: **${d.temp}°C**, ${d.desc.toLowerCase()}, umidade ${d.humidity}% e vento ${d.wind} km/h.`, mood: 'happy', source: 'local' };
      }
      return { text: 'Ainda não tenho sua cidade configurada. Vai em Configurações e escolhe país, estado e cidade.', mood: 'idle', source: 'local' };
    }

    // 7) Agenda / compromissos
    if (/(agenda|compromisso|lembrete|tarefa|amanha|hoje eu tenho|o que tenho)/.test(norm)) {
      const wantTomorrow = norm.includes('amanha');
      const targetDate = wantTomorrow ? addDaysIso(1) : todayIso();
      const filtered = norm.includes('hoje') || wantTomorrow
        ? state.events.filter((e) => !e.done && e.date === targetDate)
        : state.events.filter((e) => !e.done);
      if (!filtered.length) {
        return { text: wantTomorrow ? 'Nada agendado para amanhã.' : 'Sua agenda está livre por enquanto.', mood: 'happy', source: 'local' };
      }
      const listStr = filtered.slice(0, 5).map((e) => `• **${e.title}** — ${formatDateBr(e.date)} às ${e.time}`).join('\n');
      return { text: `Encontrei **${filtered.length}** compromisso(s):\n${listStr}`, mood: 'talking', source: 'local' };
    }

    // 8) Cotações
    if (/(cotacao|dolar|euro|bitcoin|btc|usd|moeda)/.test(norm)) {
      if (quotesCache.status === 'ok' && quotesCache.data) {
        const list = quotesCache.data.map((q) => `• **${q.pair}**: R$ ${q.val} (${Number(q.pct) >= 0 ? '+' : ''}${q.pct}%)`).join('\n');
        return { text: `Cotações agora:\n${list}`, mood: 'talking', source: 'local' };
      }
      return { text: 'Não consegui consultar as cotações agora.', mood: 'idle', source: 'local' };
    }

    // 9) Notícias
    if (/(noticia|manchete|novidade|acontecendo)/.test(norm)) {
      if (newsCache.status === 'ok' && newsCache.data.length) {
        const list = newsCache.data.slice(0, 4).map((n) => `• ${n.title}`).join('\n');
        return { text: `Principais manchetes agora:\n${list}`, mood: 'talking', source: 'local' };
      }
      return { text: 'Não consegui carregar as notícias agora.', mood: 'idle', source: 'local' };
    }

    // 10) Matemática simples offline
    const mathVal = safeMathEval(raw.replace(/^(quanto\s+[eé]\s+|calcula\s+|calcule\s+)/i, '').replace(/[?=]+$/g, ''));
    if (mathVal !== null) {
      return { text: `O resultado é **${mathVal.toLocaleString('pt-BR')}**.`, mood: 'happy', source: 'local' };
    }

    // 11) Piada
    if (/(piada|engracad|conta uma|me faz rir)/.test(norm)) {
      return { text: 'Por que o computador foi ao médico? Porque estava com vírus... clássico, mas eficiente.', mood: 'laughing', source: 'local' };
    }

    // 12) Busca por relevância nos fatos salvos na memória permanente
    const words = norm.split(/\s+/).filter((w) => w.length >= 4 && !['qual', 'como', 'onde', 'quando', 'sobre', 'voce', 'para', 'isso', 'este', 'essa', 'meu', 'minha'].includes(w));
    if (words.length) {
      const facts = getLongTermFacts();
      const matchedFact = facts.find((f) => {
        const nf = normalizeText(f.content);
        return words.some((w) => nf.includes(w));
      });
      if (matchedFact) {
        return { text: `Lembrei disso na minha memória: **${matchedFact.content}**.`, mood: 'happy', source: 'local' };
      }
    }

    // 13) Saudações
    if (/^(oi|ola|eai|e ai|hey|fala|salve|boa tarde|boa noite)\b/.test(norm)) {
      const first = (state.user.name || '').split(' ')[0];
      const hi = first && first !== 'Visitante' ? `, ${first}` : '';
      return { text: `Oi${hi}! Posso consultar clima, agenda, cotações, notícias, criar lembretes, guardar fatos ou abrir apps do seu celular.`, mood: 'happy', source: 'local' };
    }

    const factsTotal = getLongTermFacts().length;
    if (p === 'direto') {
      return { text: `Não achei um comando local para isso (${factsTotal} fato(s) salvo(s)). Conecte a Edge Function \`kobi-gemini\` no Supabase para respostas completas com IA.`, mood: 'talking', source: 'local' };
    }
    if (p === 'engracado') {
      return { text: `No modo local eu ainda tô com meio cérebro (${factsTotal} fato(s) na memória). Tenta "me lembra de...", "resumo do dia", "abrir WhatsApp" — ou liga o Gemini no Supabase!`, mood: 'laughing', source: 'local' };
    }
    if (p === 'focado') {
      return { text: `Dica rápida: diga "me lembra de [tarefa] às HH:MM", "lembra que [fato]", "resumo do dia" ou "abrir [app]". Para IA livre, ative o \`kobi-gemini\` no Supabase.`, mood: 'happy', source: 'local' };
    }
    return { text: `Ainda estou no modo local aqui! Já consigo fazer "resumo do dia", "me lembra de X às HH:MM", "lembra que...", ver clima/cotações/agenda e "abrir WhatsApp / Spotify / Waze...".`, mood: 'happy', source: 'local' };
  }

  function renderMemoryDrawer() {
    const list = $('memoryList');
    if (!state.memories.length) {
      list.innerHTML = `<p class="empty-state">Nenhuma memória registrada ainda.</p>`;
      return;
    }

    const facts = getLongTermFacts().slice().reverse();
    const logs = state.memories.filter((m) => m.role !== 'note' && m.role !== 'fact').slice().reverse().slice(0, 30);

    const renderRow = (m) => `
      <div class="list-item">
        <div class="item-left">
          <div>
            <span class="item-title">${escapeHtml(m.content)}</span>
            <span class="item-sub">${m.role === 'user' ? 'Você' : (m.role === 'note' || m.role === 'fact') ? 'Fato permanente' : 'KOBI'} • ${escapeHtml(m.date || '')}</span>
          </div>
        </div>
        <button class="icon-btn" type="button" data-del-memory="${m.id}" aria-label="Remover memória">${ICONS.trash}</button>
      </div>
    `;

    let html = '';
    if (facts.length) {
      html += `<div class="memory-group-label">Fatos permanentes (${facts.length})</div>` + facts.map(renderRow).join('');
    }
    if (logs.length) {
      html += `<div class="memory-group-label">Histórico recente (${logs.length})</div>` + logs.map(renderRow).join('');
    }
    list.innerHTML = html;

    list.querySelectorAll('[data-del-memory]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delId = btn.dataset.delMemory;
        state.memories = state.memories.filter((x) => x.id !== delId);
        saveState();
        syncMemoryDelete(delId);
        $('memoryCount').textContent = getLongTermFacts().length;
        renderMemoryDrawer();
      });
    });
  }

  // --------- AGENDA ---------
  function renderAgenda() {
    const today = todayIso();
    let items = [...state.events].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
    if (agendaFilter === 'today') items = items.filter((e) => e.date === today);
    if (agendaFilter === 'pending') items = items.filter((e) => !e.done);

    const list = $('agendaList');
    if (!items.length) {
      list.innerHTML = `<div class="card"><p class="empty-state">Nenhum item por aqui. Adicione seu primeiro compromisso ou lembrete acima.</p></div>`;
      return;
    }

    list.innerHTML = items.map((e) => `
      <div class="list-item ${e.done ? 'is-done' : ''}">
        <div class="item-left">
          <button class="icon-btn" type="button" data-toggle-event="${e.id}" aria-label="${e.done ? 'Reabrir' : 'Concluir'} ${escapeHtml(e.title)}">${ICONS.check}</button>
          <div>
            <span class="item-title">${escapeHtml(e.title)}</span>
            <span class="item-sub tabular">${escapeHtml(formatDateBr(e.date))} às ${escapeHtml(e.time)}</span>
          </div>
        </div>
        <button class="icon-btn" type="button" data-del-event="${e.id}" aria-label="Excluir ${escapeHtml(e.title)}">${ICONS.trash}</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-toggle-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = state.events.find((x) => x.id === btn.dataset.toggleEvent);
        if (ev) { ev.done = !ev.done; syncEventUpsert(ev); }
        saveState();
        renderAgenda();
      });
    });
    list.querySelectorAll('[data-del-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delEvId = btn.dataset.delEvent;
        state.events = state.events.filter((x) => x.id !== delEvId);
        saveState();
        syncEventDelete(delEvId);
        renderAgenda();
      });
    });
  }

  function checkDueNotifications() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const now = new Date();
    const today = todayIso();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    state.events.forEach((e) => {
      if (!e.done && !e.notified && e.date === today && e.time === hhmm) {
        e.notified = true;
        saveState();
        syncEventUpsert(e);
        try {
          new Notification('KOBI — Lembrete', { body: `${e.title} (${e.time})` });
        } catch {}
      }
    });
  }

  async function requestNotificationPermission() {
    if (!('Notification' in window)) {
      showToast('Este navegador não suporta notificações.');
      return;
    }
    const perm = await Notification.requestPermission();
    updateNotifStatus();
    if (perm === 'granted') showToast('Notificações ativadas!');
    else showToast('Permissão de notificações não concedida.');
  }

  function updateNotifStatus() {
    const el = $('notifStatusDesc');
    if (!el) return;
    if (!('Notification' in window)) {
      el.textContent = 'Status: não suportado neste navegador';
      return;
    }
    const map = { granted: 'ativadas', denied: 'bloqueadas no navegador', default: 'desativadas' };
    el.textContent = `Status: ${map[Notification.permission] || 'desativadas'}`;
  }

  // --------- ROTINAS ---------
  function renderRoutineStepsPicker() {
    const el = $('routineStepsPicker');
    el.innerHTML = ROUTINE_STEPS.map((s) => `
      <button class="chip ${selectedRoutineSteps.has(s.id) ? 'active' : ''}" type="button" data-rstep="${s.id}">
        ${s.label}
      </button>
    `).join('');
    el.querySelectorAll('[data-rstep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.rstep;
        if (selectedRoutineSteps.has(id)) selectedRoutineSteps.delete(id);
        else selectedRoutineSteps.add(id);
        renderRoutineStepsPicker();
      });
    });
  }

  function renderRoutines() {
    renderRoutineStepsPicker();
    const list = $('routinesList');
    if (!state.routines.length) {
      list.innerHTML = `<div class="card"><p class="empty-state">Nenhuma rotina cadastrada. Crie uma acima escolhendo a frase-gatilho e os blocos.</p></div>`;
      return;
    }
    list.innerHTML = state.routines.map((r) => `
      <article class="card">
        <div class="card-head">
          <h3>${escapeHtml(r.name)}</h3>
          <button class="icon-btn" type="button" data-del-routine="${r.id}" aria-label="Excluir">${ICONS.trash}</button>
        </div>
        <p class="muted small-text" style="margin-bottom:10px;">Frase: "${escapeHtml(r.trigger)}"</p>
        <div class="chip-grid" style="margin-bottom:14px;">
          ${r.steps.map((st) => {
            const meta = ROUTINE_STEPS.find((x) => x.id === st);
            return `<span class="chip active">${escapeHtml(meta ? meta.label : st)}</span>`;
          }).join('')}
        </div>
        <button class="btn btn-primary btn-sm" type="button" data-run-routine="${r.id}">
          ${ICONS.play}<span>Executar agora</span>
        </button>
      </article>
    `).join('');

    list.querySelectorAll('[data-del-routine]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delRtId = btn.dataset.delRoutine;
        state.routines = state.routines.filter((x) => x.id !== delRtId);
        saveState();
        syncRoutineDelete(delRtId);
        renderRoutines();
      });
    });
    list.querySelectorAll('[data-run-routine]').forEach((btn) => {
      btn.addEventListener('click', () => runRoutine(btn.dataset.runRoutine));
    });
  }

  function buildRoutineSummary(r) {
    const parts = [`Executando rotina "${r.name}":`];
    if (r.steps.includes('weather')) {
      parts.push(weatherCache.status === 'ok'
        ? `Clima em ${weatherCache.label}: ${weatherCache.data.temp}°C (${weatherCache.data.desc}).`
        : 'Clima ainda não configurado.');
    }
    if (r.steps.includes('agenda')) {
      const pending = state.events.filter((e) => !e.done).length;
      parts.push(`Agenda: ${pending} compromisso(s) pendente(s).`);
    }
    if (r.steps.includes('quotes') && quotesCache.status === 'ok') {
      parts.push(`Dólar hoje: R$ ${quotesCache.data[0].val}.`);
    }
    if (r.steps.includes('news') && newsCache.status === 'ok' && newsCache.data.length) {
      parts.push(`Destaque: ${newsCache.data[0].title}`);
    }
    if (r.steps.includes('music')) parts.push('Música: pronto para conectar ao Spotify.');
    if (r.steps.includes('whatsapp')) parts.push('WhatsApp: pronto para abrir mensagem.');
    return parts.join(' ');
  }

  function runRoutine(id) {
    const r = state.routines.find((x) => x.id === id);
    if (!r) return;
    const summary = buildRoutineSummary(r);
    openModal(`Rotina: ${r.name}`, `<p>${escapeHtml(summary)}</p>`);
    speakIfEnabled(summary);
  }

  // --------- KOBY STUDIO ---------
  function renderKobyStudio() {
    renderMascotEl($('studioMascot'), state.studioMood);
    $('kobyStage').dataset.stageBg = state.studioBg;

    document.querySelectorAll('#kobyMoodPicker [data-mood]').forEach((b) => {
      b.classList.toggle('active', b.dataset.mood === state.studioMood);
    });
    document.querySelectorAll('#kobyBgPicker [data-bg]').forEach((b) => {
      b.classList.toggle('active', b.dataset.bg === state.studioBg);
    });
  }

  // --------- INTEGRAÇÕES ---------
  function renderIntegrations() {
    const wrap = $('integrationsContainer');
    wrap.innerHTML = INTEGRATIONS.map((g) => `
      <div>
        <h3 class="integration-group-title">${g.group}</h3>
        <div class="bento-grid">
          ${g.items.map((item) => `
            <article class="card integration-card">
              <div class="integration-info">
                <div class="integration-badge">${item.code}</div>
                <div>
                  <span class="integration-name">${item.name}</span>
                  <span class="integration-desc">${item.desc}</span>
                </div>
              </div>
              <button class="btn btn-secondary btn-sm" type="button" data-connect="${item.id}" data-connect-name="${item.name}">Conectar</button>
            </article>
          `).join('')}
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-connect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.connectName;
        openModal(
          `Conectar ${name}`,
          `<p>O espaço de conexão direta (OAuth) para <strong>${escapeHtml(name)}</strong> já está estruturado. Quando você ativar a integração no backend, o usuário será direcionado direto para a conta dele — sem precisar copiar nenhuma chave de API.</p>`
        );
      });
    });
  }

  // --------- CONFIGURAÇÕES ---------
  function renderSettings() {
    $('toggleFloatingMascot').checked = state.showFloatingMascot;
    $('locCountry').value = state.location.country || '';
    $('locState').value = state.location.state || '';
    $('locCity').value = state.location.city || '';
    $('locationSavedHint').textContent = state.location.city
      ? `Localidade atual: ${state.location.city}, ${state.location.state} — ${state.location.country}`
      : 'Nenhuma localidade salva ainda.';

    const sbCfg = loadSupabaseConfig();
    $('sbUrl').value = sbCfg.url || '';
    $('sbAnonKey').value = sbCfg.anonKey || '';

    renderBlocksPicker('settingsBlocksList');
    updateNotifStatus();
  }

  // --------- JOGOS (TORRE, COBRINHA, VELHA) ---------
  function refreshGameHud() {
    $('towerBest').textContent = state.scores.tower || 0;
    $('snakeBest').textContent = state.scores.snake || 0;
    $('tttWins').textContent = state.scores.ttt || 0;
  }

  // 1) TORRE
  let towerAnim = null;
  let towerState = null;

  function drawTower() {
    const canvas = $('towerCanvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#07090f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!towerState) return;

    const colors = ['#a3e635', '#38bdf8', '#f472b6', '#fbbf24', '#c7d2fe'];
    const baseOffset = Math.max(0, towerState.stack.length - 8) * 26;

    towerState.stack.forEach((b, i) => {
      const y = canvas.height - (i + 1) * 26 + baseOffset;
      ctx.fillStyle = colors[i % colors.length];
      roundRect(ctx, b.x, y, b.w, 22, 6);
      ctx.fill();
    });

    if (towerState.running && towerState.moving) {
      const y = canvas.height - (towerState.stack.length + 1) * 26 + baseOffset;
      ctx.fillStyle = colors[towerState.stack.length % colors.length];
      roundRect(ctx, towerState.moving.x, y, towerState.moving.w, 22, 6);
      ctx.fill();
    }
  }

  function startTower() {
    cancelAnimationFrame(towerAnim);
    towerState = {
      running: true,
      score: 0,
      stack: [{ x: 80, w: 160 }],
      moving: { x: 0, w: 160, dir: 1, speed: 2.6 }
    };
    $('towerScore').textContent = '0';
    const loop = () => {
      if (!towerState || !towerState.running) return;
      const m = towerState.moving;
      m.x += m.dir * m.speed;
      if (m.x <= 0) m.dir = 1;
      if (m.x + m.w >= 320) m.dir = -1;
      drawTower();
      towerAnim = requestAnimationFrame(loop);
    };
    loop();
  }

  function dropTowerBlock() {
    if (!towerState || !towerState.running) {
      startTower();
      return;
    }
    const prev = towerState.stack[towerState.stack.length - 1];
    const m = towerState.moving;
    const overlapLeft = Math.max(prev.x, m.x);
    const overlapRight = Math.min(prev.x + prev.w, m.x + m.w);
    const overlapW = overlapRight - overlapLeft;

    if (overlapW <= 4) {
      towerState.running = false;
      cancelAnimationFrame(towerAnim);
      showToast(`Fim de jogo! Pontos: ${towerState.score}`);
      drawTower();
      return;
    }

    towerState.stack.push({ x: overlapLeft, w: overlapW });
    towerState.score += 1;
    $('towerScore').textContent = String(towerState.score);
    if (towerState.score > (state.scores.tower || 0)) {
      state.scores.tower = towerState.score;
      $('towerBest').textContent = String(state.scores.tower);
      saveState();
      syncScoreUpsert('tower', state.scores.tower);
    }
    towerState.moving = {
      x: 0,
      w: overlapW,
      dir: 1,
      speed: Math.min(6.2, 2.6 + towerState.score * 0.16)
    };
  }

  // 2) COBRINHA
  let snakeTimer = null;
  let snakeState = null;

  function drawSnake() {
    const canvas = $('snakeCanvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#07090f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!snakeState) return;

    const size = 15;
    ctx.fillStyle = '#f87171';
    ctx.beginPath();
    ctx.arc(snakeState.food.x * size + size / 2, snakeState.food.y * size + size / 2, 6, 0, Math.PI * 2);
    ctx.fill();

    snakeState.body.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? '#a3e635' : '#65a30d';
      roundRect(ctx, seg.x * size + 1, seg.y * size + 1, size - 2, size - 2, 4);
      ctx.fill();
    });
  }

  function startSnake() {
    clearInterval(snakeTimer);
    snakeState = {
      body: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
      dir: { x: 1, y: 0 },
      nextDir: { x: 1, y: 0 },
      food: { x: 14, y: 8 },
      score: 0,
      running: true
    };
    $('snakeScore').textContent = '0';
    drawSnake();

    snakeTimer = setInterval(() => {
      if (!snakeState || !snakeState.running) return;
      snakeState.dir = snakeState.nextDir;
      const head = {
        x: (snakeState.body[0].x + snakeState.dir.x + 20) % 20,
        y: (snakeState.body[0].y + snakeState.dir.y + 20) % 20
      };
      if (snakeState.body.some((s) => s.x === head.x && s.y === head.y)) {
        snakeState.running = false;
        clearInterval(snakeTimer);
        showToast(`Cobrinha terminou! Pontos: ${snakeState.score}`);
        return;
      }
      snakeState.body.unshift(head);
      if (head.x === snakeState.food.x && head.y === snakeState.food.y) {
        snakeState.score += 1;
        $('snakeScore').textContent = String(snakeState.score);
        if (snakeState.score > (state.scores.snake || 0)) {
          state.scores.snake = snakeState.score;
          $('snakeBest').textContent = String(state.scores.snake);
          saveState();
          syncScoreUpsert('snake', state.scores.snake);
        }
        let nextFood = null;
        for (let tries = 0; tries < 200; tries++) {
          const cand = { x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20) };
          if (!snakeState.body.some((s) => s.x === cand.x && s.y === cand.y)) { nextFood = cand; break; }
        }
        snakeState.food = nextFood || { x: 0, y: 0 };
      } else {
        snakeState.body.pop();
      }
      drawSnake();
    }, 130);
  }

  function setSnakeDir(dirName) {
    if (!snakeState) return;
    const map = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };
    const next = map[dirName];
    if (!next) return;
    if (snakeState.dir.x + next.x === 0 && snakeState.dir.y + next.y === 0) return;
    snakeState.nextDir = next;
  }

  // 3) JOGO DA VELHA
  let tttBoard = Array(9).fill('');
  let tttOver = false;

  function renderTtt() {
    const board = $('tttBoard');
    board.innerHTML = tttBoard.map((val, i) => `
      <button class="ttt-cell ${val.toLowerCase()}" type="button" data-ttt="${i}">${val}</button>
    `).join('');
    board.querySelectorAll('[data-ttt]').forEach((btn) => {
      btn.addEventListener('click', () => handleTttMove(Number(btn.dataset.ttt)));
    });
  }

  function checkTttWinner(b) {
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const [a, c, d] of wins) {
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    }
    return b.every(Boolean) ? 'draw' : null;
  }

  function handleTttMove(i) {
    if (tttOver || tttBoard[i]) return;
    tttBoard[i] = 'X';
    let res = checkTttWinner(tttBoard);
    if (!res) {
      const empties = tttBoard.map((v, idx) => v ? -1 : idx).filter((x) => x >= 0);
      if (empties.length) {
        const pick = empties[Math.floor(Math.random() * empties.length)];
        tttBoard[pick] = 'O';
        res = checkTttWinner(tttBoard);
      }
    }
    if (res === 'X') {
      tttOver = true;
      $('tttStatus').textContent = 'Você venceu!';
      state.scores.ttt = (state.scores.ttt || 0) + 1;
      $('tttWins').textContent = String(state.scores.ttt);
      saveState();
      syncScoreUpsert('ttt', state.scores.ttt);
    } else if (res === 'O') {
      tttOver = true;
      $('tttStatus').textContent = 'KOBI venceu!';
    } else if (res === 'draw') {
      tttOver = true;
      $('tttStatus').textContent = 'Empate!';
    } else {
      $('tttStatus').textContent = 'Sua vez (X)';
    }
    renderTtt();
  }

  function resetTtt() {
    tttBoard = Array(9).fill('');
    tttOver = false;
    $('tttStatus').textContent = 'Sua vez (X)';
    renderTtt();
  }

  // --------- AUTH (SUPABASE GOOGLE + ENTRADA PROVISÓRIA) ---------
  async function handleGoogleLogin() {
    const cfg = loadSupabaseConfig();
    if (!cfg.url || !cfg.anonKey) {
      openModal(
        'Login com Google indisponível',
        `<p>Verifique a configuração do Supabase para entrar com sua conta Google.</p>`,
        [{ label: 'Fechar', cls: 'btn-primary' }]
      );
      return;
    }

    const client = await ensureSupabaseClient();
    if (!client) {
      showToast('Não foi possível carregar o Supabase Auth agora.');
      return;
    }
    try {
      const redirectTo = window.location.origin + window.location.pathname;
      const { error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo }
      });
      if (error) showToast('Erro ao abrir login Google.');
    } catch {
      showToast('Falha ao redirecionar para o Google.');
    }
  }


  function enterApp() {
    $('authScreen').classList.add('hidden');
    $('appShell').classList.remove('hidden');
    applyTheme(state.theme);
    renderProfileHeader();
    renderNav();
    refreshAllMascots('idle');
    renderBlocksPicker('blocksPickerList');
    switchTab('home');
    updateDeviceStatus();
    fetchWeather();
    fetchQuotes();
    fetchNews();
  }

  // --------- UTILITÁRIOS ---------
  function uid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
  function nowTime() {
    return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function formatDateBr(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  // --------- INIT & EVENTOS ---------
  function bindEvents() {
    $('btnGoogleLogin').addEventListener('click', handleGoogleLogin);
    $('btnCloseModal').addEventListener('click', closeModal);
    $('modalOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'modalOverlay') closeModal();
    });

    $('btnOpenSidebar').addEventListener('click', openSidebar);
    $('btnCloseSidebar').addEventListener('click', closeSidebar);
    $('sidebarOverlay').addEventListener('click', closeSidebar);

    $('btnThemeQuick').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    $('btnLogout').addEventListener('click', () => {
      const msg = state.authMode === 'google'
        ? '<p>Você sairá da sua conta Google neste aparelho. Seus dados continuam salvos com segurança na sua conta.</p>'
        : '<p>Seus dados locais continuam salvos neste aparelho. Deseja voltar à tela de login?</p>';
      openModal('Sair da conta', msg, [
        { label: 'Cancelar', cls: 'btn-secondary' },
        {
          label: 'Sair',
          cls: 'btn-danger',
          onClick: async () => {
            if (state.authMode === 'google' && supabaseClient) {
              try { await supabaseClient.auth.signOut(); } catch {}
              state = createDefaultState();
            } else {
              state.loggedIn = false;
              saveState();
            }
            $('appShell').classList.add('hidden');
            $('authScreen').classList.remove('hidden');
          }
        }
      ]);
    });

    // Mascote Hero + Bolha flutuante
    $('btnHeroKoby').addEventListener('click', () => {
      refreshAllMascots('happy');
      switchTab('chat');
    });
    $('btnBubbleChat').addEventListener('click', () => switchTab('chat'));
    $('btnBubbleDismiss').addEventListener('click', () => {
      state.showFloatingMascot = false;
      saveState();
      syncProfileToCloud();
      updateFloatingBubble();
    });
    $('btnRestoreBubble').addEventListener('click', () => {
      state.showFloatingMascot = true;
      saveState();
      syncProfileToCloud();
      updateFloatingBubble();
    });

    // Home blocks picker
    $('btnToggleHomeBlocks').addEventListener('click', () => {
      $('homeBlocksPicker').classList.toggle('hidden');
    });
    $('btnCloseBlocksPicker').addEventListener('click', () => {
      $('homeBlocksPicker').classList.add('hidden');
    });
    document.querySelectorAll('[data-go-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
    });

    // Chat & Voz
    document.querySelectorAll('#chatQuickChips [data-quick-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prompt = btn.dataset.quickPrompt;
        if (prompt) sendChatMessage(prompt);
      });
    });

    $('chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('chatInput');
      const text = input.value;
      input.value = '';
      sendChatMessage(text);
    });

    $('btnMicToggle').addEventListener('click', () => {
      state.voiceEnabled = !state.voiceEnabled;
      saveState();
      syncProfileToCloud();
      updateMicUi();
      showToast(state.voiceEnabled ? 'Voz do KOBI ativada.' : 'Voz mutada (apenas texto).');
    });

    $('btnVoiceDictate').addEventListener('click', () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        showToast('Ditado por voz não suportado neste navegador.');
        return;
      }
      if (activeSpeechRec) {
        activeSpeechRec.stop();
        activeSpeechRec = null;
        return;
      }
      activeSpeechRec = new SpeechRec();
      activeSpeechRec.lang = 'pt-BR';
      activeSpeechRec.interimResults = false;
      showToast('Ouvindo...');
      refreshAllMascots('talking');
      activeSpeechRec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        sendChatMessage(transcript);
      };
      activeSpeechRec.onend = () => {
        activeSpeechRec = null;
        refreshAllMascots('idle');
      };
      activeSpeechRec.onerror = () => {
        activeSpeechRec = null;
        refreshAllMascots('idle');
        showToast('Não consegui captar o áudio.');
      };
      activeSpeechRec.start();
    });

    // Memória
    $('btnOpenMemory').addEventListener('click', () => {
      renderMemoryDrawer();
      $('memoryDrawerOverlay').classList.remove('hidden');
    });
    $('btnCloseMemory').addEventListener('click', () => $('memoryDrawerOverlay').classList.add('hidden'));
    $('memoryNoteForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('memoryNoteInput').value.trim();
      if (!val) return;
      const noteMem = { id: uid(), role: 'note', content: val, date: todayIso() };
      state.memories.push(noteMem);
      syncMemoryInsert(noteMem);
      $('memoryNoteInput').value = '';
      saveState();
      $('memoryCount').textContent = getLongTermFacts().length;
      renderMemoryDrawer();
    });

    // Agenda
    $('eventDate').value = todayIso();
    $('agendaForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('eventTitle').value.trim();
      const date = $('eventDate').value;
      const time = $('eventTime').value;
      if (!title || !date || !time) return;
      const newEv = { id: uid(), title, date, time, done: false, notified: false };
      state.events.push(newEv);
      syncEventUpsert(newEv);
      $('eventTitle').value = '';
      saveState();
      renderAgenda();
      showToast('Compromisso adicionado!');
    });
    document.querySelectorAll('[data-agenda-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        agendaFilter = btn.dataset.agendaFilter;
        document.querySelectorAll('[data-agenda-filter]').forEach((x) => x.classList.toggle('active', x === btn));
        renderAgenda();
      });
    });
    $('btnEnableNotifsAgenda').addEventListener('click', requestNotificationPermission);
    $('btnEnableNotifsSettings').addEventListener('click', requestNotificationPermission);

    // Rotinas
    $('routineForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('routineName').value.trim();
      const trigger = $('routineTrigger').value.trim();
      if (!name || !trigger || !selectedRoutineSteps.size) {
        showToast('Preencha nome, frase e pelo menos um bloco.');
        return;
      }
      const newRt = { id: uid(), name, trigger, steps: Array.from(selectedRoutineSteps) };
      state.routines.push(newRt);
      syncRoutineUpsert(newRt);
      $('routineName').value = '';
      $('routineTrigger').value = '';
      saveState();
      renderRoutines();
      showToast('Rotina salva!');
    });

    // Jogos
    document.querySelectorAll('#gamesSelector [data-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = btn.dataset.game;
        document.querySelectorAll('#gamesSelector [data-game]').forEach((x) => x.classList.toggle('active', x === btn));
        document.querySelectorAll('.game-panel').forEach((p) => p.classList.toggle('active', p.id === `game-${g}`));
      });
    });
    $('btnTowerStart').addEventListener('click', startTower);
    $('btnTowerDrop').addEventListener('click', dropTowerBlock);
    $('towerCanvas').addEventListener('click', dropTowerBlock);
    $('btnSnakeStart').addEventListener('click', startSnake);
    document.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => setSnakeDir(btn.dataset.dir));
    });
    $('btnTttReset').addEventListener('click', resetTtt);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('modalOverlay').classList.contains('hidden')) closeModal();
        if (!$('memoryDrawerOverlay').classList.contains('hidden')) $('memoryDrawerOverlay').classList.add('hidden');
        closeSidebar();
        return;
      }
      if (currentTab !== 'games') return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(tag)) return;
      if (e.code === 'Space' && $('game-tower').classList.contains('active')) {
        e.preventDefault();
        dropTowerBlock();
      }
      if ($('game-snake').classList.contains('active')) {
        if (e.key === 'ArrowUp') setSnakeDir('up');
        if (e.key === 'ArrowDown') setSnakeDir('down');
        if (e.key === 'ArrowLeft') setSnakeDir('left');
        if (e.key === 'ArrowRight') setSnakeDir('right');
      }
    });

    // Koby Studio
    document.querySelectorAll('#kobyMoodPicker [data-mood]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioMood = btn.dataset.mood;
        saveState();
        renderKobyStudio();
      });
    });
    document.querySelectorAll('#kobyBgPicker [data-bg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioBg = btn.dataset.bg;
        saveState();
        renderKobyStudio();
      });
    });
    $('btnDownloadKobyPng').addEventListener('click', async () => {
      const blob = await generateKobyPngBlob(state.studioMood, state.studioBg);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `koby-${state.studioMood}-${state.studioBg}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast('PNG do Koby gerado!');
    });
    $('btnShareKobyWhatsapp').addEventListener('click', async () => {
      const blob = await generateKobyPngBlob(state.studioMood, state.studioBg);
      const file = new File([blob], `koby-${state.studioMood}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'Koby', text: 'Olha o Koby!' });
          return;
        } catch {}
      }
      const a = document.createElement('a');
      const url = URL.createObjectURL(blob);
      a.href = url;
      a.download = `koby-${state.studioMood}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      window.open('https://wa.me/?text=' + encodeURIComponent('Olha o Koby, meu assistente pessoal!'), '_blank', 'noopener');
      showToast('PNG baixado. Anexe a imagem no WhatsApp!');
    });

    // Configurações
    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice));
    });
    $('toggleFloatingMascot').addEventListener('change', (e) => {
      state.showFloatingMascot = e.target.checked;
      saveState();
      syncProfileToCloud();
      updateFloatingBubble();
    });
    $('locationForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.location = {
        country: $('locCountry').value.trim(),
        state: $('locState').value.trim(),
        city: $('locCity').value.trim()
      };
      saveState();
      syncProfileToCloud();
      updateDeviceStatus();
      fetchWeather();
      renderSettings();
      showToast('Localidade salva! Atualizando clima...');
    });
    $('supabaseConfigForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const url = $('sbUrl').value.trim().replace(/\/$/, '');
      const anonKey = $('sbAnonKey').value.trim();
      if (url && !url.startsWith('https://')) {
        showToast('Use a URL segura https:// do Supabase.');
        return;
      }
      saveSupabaseConfig({ url, anonKey });
      supabaseClient = null;
      if (url && anonKey) {
        const client = await ensureSupabaseClient();
        showToast(client ? 'Supabase pronto! Login Google ativado.' : 'Salvo, mas não foi possível conectar agora.');
      } else {
        showToast('Configuração Supabase removida.');
      }
    });
    $('profileNameForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('profileNameInput').value.trim();
      if (!name) return;
      state.user.name = name;
      saveState();
      syncProfileToCloud();
      renderProfileHeader();
      showToast('Nome atualizado!');
    });
    $('btnExportData').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kobi-backup.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    $('btnResetData').addEventListener('click', () => {
      openModal('Zerar dados locais', '<p>Isso apaga sua agenda, rotinas, memórias, recordes e libera a escolha de personalidade novamente.</p>', [
        { label: 'Cancelar', cls: 'btn-secondary' },
        {
          label: 'Zerar tudo',
          cls: 'btn-danger',
          onClick: () => {
            state = createDefaultState();
            state.loggedIn = true;
            saveState();
            enterApp();
            showToast('Dados locais zerados.');
          }
        }
      ]);
    });

    // PWA Install
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });
    $('btnInstallPwa').addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
      } else {
        openModal('Instalar o KOBI', '<p>No iPhone (Safari): toque no ícone de <strong>Compartilhar</strong> e depois em <strong>Adicionar à Tela de Início</strong>.</p><p>No Android/PC (Chrome): use o menu do navegador e toque em <strong>Instalar aplicativo</strong>.</p>');
      }
    });

    window.addEventListener('online', updateDeviceStatus);
    window.addEventListener('offline', updateDeviceStatus);
  }

  async function init() {
    applyTheme(state.theme);
    refreshAllMascots('idle');
    renderTtt();
    drawTower();
    drawSnake();
    bindEvents();

    // Tenta restaurar sessão Google via Supabase se configurado
    const cfg = loadSupabaseConfig();
    if (cfg.url && cfg.anonKey && location.protocol.startsWith('http')) {
      const client = await ensureSupabaseClient();
      if (client) {
        try {
          const { data } = await client.auth.getSession();
          if (data && data.session && data.session.user) {
            await loadUserCloudData(data.session.user);
          }
          client.auth.onAuthStateChange(async (event, session) => {
            if (event === 'SIGNED_IN' && session && session.user && (!state.loggedIn || state.user.id !== session.user.id)) {
              await loadUserCloudData(session.user);
            }
          });
        } catch {}
      }
    }

    if (state.loggedIn && state.authMode !== 'google') {
      enterApp();
    }

    setInterval(() => {
      updateDeviceStatus();
      checkDueNotifications();
    }, 30000);

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
