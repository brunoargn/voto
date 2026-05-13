/* ============================================================
   VOTO — app.js v4
   TODO: Substituir dados mockados por fetch() à API real.
   ============================================================ */

// =====================
// SHUFFLE GRID PHOTOS
// =====================
const SHUFFLE_PHOTOS = [
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80',
  'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=300&q=80',
  'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=300&q=80',
  'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=300&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&q=80',
]

// =====================
// TEMAS
// =====================
const THEMES = {
  'saúde':         { label: 'Saúde',        icon: '🏥', bg: '#FEE2E2', color: '#B91C1C', activeBg: '#EF4444' },
  'educação':      { label: 'Educação',      icon: '📚', bg: '#DBEAFE', color: '#1D4ED8', activeBg: '#3B82F6' },
  'segurança':     { label: 'Segurança',     icon: '🛡️', bg: '#E0E7FF', color: '#3730A3', activeBg: '#4F46E5' },
  'economia':      { label: 'Economia',      icon: '💰', bg: '#D1FAE5', color: '#065F46', activeBg: '#10B981' },
  'mobilidade':    { label: 'Mobilidade',    icon: '🚌', bg: '#FEF3C7', color: '#92400E', activeBg: '#F59E0B' },
  'direitos':      { label: 'Direitos',      icon: '⚖️', bg: '#F3E8FF', color: '#6B21A8', activeBg: '#9333EA' },
  'meio ambiente': { label: 'Meio Ambiente', icon: '🌱', bg: '#DCFCE7', color: '#14532D', activeBg: '#22C55E' },
  'lgbtqia+':      { label: 'LGBTQIA+',      icon: '🌈', bg: '#FCE7F3', color: '#9D174D', activeBg: '#EC4899' },
  'cultura':       { label: 'Cultura',       icon: '🎨', bg: '#FFF7ED', color: '#9A3412', activeBg: '#F97316' },
  'tecnologia':    { label: 'Tecnologia',    icon: '💻', bg: '#CFFAFE', color: '#164E63', activeBg: '#06B6D4' },
}

// Cargos para o filtro de descoberta
const CARGOS = [
  'Presidente', 'Governador', 'Senador',
  'Deputado Federal', 'Deputado Estadual', 'Prefeito',
  'Vereador', 'Ver mais',
]

// Todos os estados do Brasil
const ESTADOS_ALL = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO',
  'MA','MT','MS','MG','PA','PB','PR','PE','PI',
  'RJ','RN','RS','RO','RR','SC','SP','SE','TO',
]

// Paleta de cores das tags dos cards — só azul, verde-limão e cinza
const CARD_TAG_PALETTE = {
  'saúde':         { bg: '#EEF2FF', color: '#1A52F5' },
  'educação':      { bg: '#EDF5C0', color: '#4A5E00' },
  'segurança':     { bg: '#EBEBEB', color: '#444444' },
  'economia':      { bg: '#EEF2FF', color: '#1A52F5' },
  'mobilidade':    { bg: '#EDF5C0', color: '#4A5E00' },
  'direitos':      { bg: '#EBEBEB', color: '#444444' },
  'meio ambiente': { bg: '#EDF5C0', color: '#4A5E00' },
  'lgbtqia+':      { bg: '#EEF2FF', color: '#1A52F5' },
  'cultura':       { bg: '#EDF5C0', color: '#4A5E00' },
  'tecnologia':    { bg: '#EBEBEB', color: '#444444' },
}

// Projetos por tema para gerar histórico de votações dinamicamente
const PROJETOS_POR_TEMA = {
  'saúde':         [
    { titulo: 'Ampliação das Unidades Básicas de Saúde', voto: 'sim' },
    { titulo: 'Privatização de Hospitais Públicos Federais', voto: 'não' },
    { titulo: 'Saúde Mental nas Escolas Públicas', voto: 'sim' },
  ],
  'educação':      [
    { titulo: 'Educação em Tempo Integral — Expansão Nacional', voto: 'sim' },
    { titulo: 'Corte de 30% no Orçamento das Universidades', voto: 'não' },
    { titulo: 'Programa Nacional de Alfabetização Digital', voto: 'sim' },
  ],
  'segurança':     [
    { titulo: 'Fundo Nacional de Segurança Pública', voto: 'sim' },
    { titulo: 'Redução da Maioridade Penal para 16 anos', voto: 'não' },
    { titulo: 'Modernização das Polícias Estaduais', voto: 'sim' },
  ],
  'economia':      [
    { titulo: 'Reforma Tributária Simplificada', voto: 'sim' },
    { titulo: 'Aumento do Salário Mínimo Acima da Inflação', voto: 'sim' },
    { titulo: 'Privatização da Petrobras', voto: 'não' },
  ],
  'mobilidade':    [
    { titulo: 'Expansão do Metrô nas Capitais', voto: 'sim' },
    { titulo: 'Concessão de Rodovias ao Setor Privado', voto: 'não' },
    { titulo: 'Ciclovias Integradas ao Transporte Público', voto: 'sim' },
  ],
  'direitos':      [
    { titulo: 'Marco Legal da Proteção à Mulher', voto: 'sim' },
    { titulo: 'Regulamentação do Trabalho Análogo à Escravidão', voto: 'não' },
    { titulo: 'Defensoria Pública Universal', voto: 'sim' },
  ],
  'meio ambiente': [
    { titulo: 'Fundo Amazônia — Ampliação de Recursos', voto: 'sim' },
    { titulo: 'Flexibilização do Código Florestal', voto: 'não' },
    { titulo: 'Transição para Energia Limpa até 2035', voto: 'sim' },
  ],
  'lgbtqia+':      [
    { titulo: 'Criminalização da LGBTfobia — Regulamentação', voto: 'sim' },
    { titulo: 'Proibição de Adoção por Casais do Mesmo Gênero', voto: 'não' },
    { titulo: 'Saúde Integral para a Comunidade LGBTQIA+', voto: 'sim' },
  ],
  'cultura':       [
    { titulo: 'Lei Rouanet — Ampliação do Teto de Captação', voto: 'sim' },
    { titulo: 'Corte do Fundo Nacional de Cultura', voto: 'não' },
    { titulo: 'Patrimônio Imaterial — Proteção Legal', voto: 'sim' },
  ],
  'tecnologia':    [
    { titulo: 'Marco Legal da Inteligência Artificial no Brasil', voto: 'sim' },
    { titulo: 'Vigilância Digital sem Mandado Judicial', voto: 'não' },
    { titulo: 'Internet de Alta Velocidade para Escolas Rurais', voto: 'sim' },
  ],
}

function gerarHistorico(politician) {
  const entries = []
  for (const tema of politician.temas) {
    const lista = PROJETOS_POR_TEMA[tema]
    if (lista && lista.length > 0) {
      const proj = lista[entries.length % lista.length]
      entries.push({ ...proj, tema })
    }
    if (entries.length >= 4) break
  }
  // Completa até 4
  const fallback = [
    { titulo: 'PL Infraestrutura Nacional 2024', voto: 'sim', tema: 'economia' },
    { titulo: 'Reforma Administrativa do Estado', voto: 'não', tema: 'economia' },
  ]
  let fi = 0
  while (entries.length < 4) {
    entries.push(fallback[fi % fallback.length])
    fi++
  }
  return entries
}

// =====================
// DADOS MOCKADOS
// TODO: fetch('/api/politicians') quando integrado ao banco real.
// =====================
const politicians = [
  { id:1,  name:'Ana Beatriz Cardoso',  cargo:'Deputada Federal',    partido:'PSD',         estado:'SP', temas:['saúde','educação','lgbtqia+'],          bio:'Médica formada pela USP e especialista em saúde pública. Autora de projetos de lei voltados à ampliação da rede pública de atendimento e criação de programas de alfabetização em regiões periféricas.', projetos:23, presenca:97 },
  { id:2,  name:'Carlos Mendonça',      cargo:'Senador',             partido:'MDB',         estado:'MG', temas:['economia','tecnologia','mobilidade'],    bio:'Economista com doutorado em políticas públicas pela FGV. Defende a modernização da infraestrutura digital e um ambiente regulatório favorável à inovação e às startups nacionais.', projetos:41, presenca:94 },
  { id:3,  name:'Fernanda Lima',        cargo:'Governadora',         partido:'PSDB',        estado:'RJ', temas:['segurança','economia','educação'],        bio:'Ex-delegada e advogada criminalista. Sua gestão é marcada por programas de policiamento comunitário e incentivos fiscais para geração de emprego no estado.', projetos:18, presenca:91 },
  { id:4,  name:'Roberto Alves',        cargo:'Deputado Estadual',   partido:'PT',          estado:'BA', temas:['direitos','cultura','educação'],          bio:'Professor universitário e ativista cultural. Defende o acesso à cultura como direito fundamental e é autor de projetos que garantem financiamento às artes populares regionais.', projetos:15, presenca:98 },
  { id:5,  name:'Mariana Santos',       cargo:'Deputada Federal',    partido:'PSOL',        estado:'RS', temas:['meio ambiente','lgbtqia+','cultura'],     bio:'Bióloga e ativista ambiental eleita com plataforma centrada na proteção dos biomas sulistas e na garantia de direitos para minorias.', projetos:29, presenca:96 },
  { id:6,  name:'Paulo Teixeira',       cargo:'Prefeito',            partido:'PDT',         estado:'CE', temas:['mobilidade','tecnologia','saúde'],        bio:'Engenheiro civil com MBA em gestão urbana. Transformou a mobilidade da capital cearense com sistema integrado de transporte e lançou programa de telemedicina para bairros periféricos.', projetos:34, presenca:89 },
  { id:7,  name:'Lúcia Ferreira',       cargo:'Vereadora',           partido:'Republicanos',estado:'DF', temas:['saúde','direitos','educação'],            bio:'Assistente social e servidora pública por 20 anos. Foca em melhorias nas unidades básicas de saúde e na defesa dos direitos de idosos e crianças em vulnerabilidade.', projetos:11, presenca:100 },
  { id:8,  name:'Diego Rocha',          cargo:'Deputado Federal',    partido:'PP',          estado:'PR', temas:['economia','segurança','mobilidade'],     bio:'Empresário do setor logístico que defende a simplificação tributária e investimentos em infraestrutura de transporte. Apoiador da modernização das rodovias federais paranaenses.', projetos:19, presenca:88 },
  { id:9,  name:'Beatriz Nunes',        cargo:'Deputada Estadual',   partido:'REDE',        estado:'AM', temas:['meio ambiente','saúde','educação'],       bio:'Pesquisadora do INPA e doutora em ecologia amazônica. Defende um modelo de desenvolvimento baseado em bioeconomia e educação ambiental nas escolas públicas.', projetos:22, presenca:97 },
  { id:10, name:'Thiago Moreira',       cargo:'Vereador',            partido:'Solidariedade',estado:'SP',temas:['mobilidade','cultura','tecnologia'],      bio:'Designer urbano e fundador de organização de transformação de espaços públicos. Defende ciclovias, parklets e centros culturais comunitários em toda a cidade.', projetos:8,  presenca:100 },
  { id:11, name:'Camila Andrade',       cargo:'Senadora',            partido:'PT',          estado:'PE', temas:['saúde','educação','direitos','lgbtqia+'], bio:'Advogada e professora de direito constitucional, referência nacional em defesa de direitos humanos. Seus projetos incluem proteção a mulheres vítimas de violência e reformas no sistema de saúde.', projetos:47, presenca:95 },
  { id:12, name:'Henrique Castro',      cargo:'Deputado Federal',    partido:'NOVO',        estado:'SP', temas:['economia','tecnologia','educação'],       bio:'Investidor de venture capital e empreendedor serial. Defende a desburocratização do setor empresarial e o fomento ao ecossistema de inovação nacional.', projetos:16, presenca:92 },
  { id:13, name:'Isabela Vasconcelos',  cargo:'Deputada Federal',    partido:'PSB',         estado:'CE', temas:['meio ambiente','cultura','educação'],     bio:'Arquiteta e urbanista com foco em cidades sustentáveis. Cofundadora de uma rede de bibliotecas comunitárias no Nordeste e defensora da educação ambiental nas escolas.', projetos:27, presenca:94 },
  { id:14, name:'Marcos Oliveira',      cargo:'Governador',          partido:'PL',          estado:'RS', temas:['segurança','economia','mobilidade'],     bio:'Coronel da reserva e ex-secretário de segurança pública. Priorizou a modernização das forças policiais e a expansão da malha rodoviária estadual em seu governo.', projetos:14, presenca:86 },
  { id:15, name:'Raquel Pimentel',      cargo:'Prefeita',            partido:'PCdoB',       estado:'MG', temas:['saúde','cultura','lgbtqia+','direitos'],  bio:'Artista plástica e gestora cultural. Criou o maior festival de arte urbana do estado e reformulou a rede de saúde com ênfase em saúde mental e atendimento LGBTQIA+.', projetos:31, presenca:98 },
  { id:16, name:'Eduardo Leal',         cargo:'Deputado Estadual',   partido:'AVANTE',      estado:'GO', temas:['tecnologia','economia','educação'],       bio:'Professor e empreendedor no setor de agtech. Propõe hubs de inovação nas universidades estaduais e o uso de IA para modernizar o campo e a educação.', projetos:20, presenca:93 },
  { id:17, name:'Natália Cruz',         cargo:'Vereadora',           partido:'PSOL',        estado:'RJ', temas:['lgbtqia+','direitos','cultura','meio ambiente'], bio:'Pesquisadora de gênero e professora na UFRJ. Propõe políticas de inclusão, habitação para populações em risco e expansão de espaços verdes na cidade.', projetos:13, presenca:100 },
  { id:18, name:'Felipe Borges',        cargo:'Deputado Federal',    partido:'MDB',         estado:'SC', temas:['mobilidade','saúde','economia'],          bio:'Engenheiro de transportes com longa experiência em planejamento de infraestrutura. Defende a integração do transporte ferroviário ao portuário em Santa Catarina.', projetos:17, presenca:90 },
]

// =====================
// ESTADO
// =====================
const state = {
  searchQuery:  '',
  activeThemes: [],
  activeCargo:  '',
  activeEstado: '',
  sortBy:       'relevance',
  currentView:  'home',
  selectedId:   null,
}

// =====================
// HELPERS
// =====================
const AVATAR_COLORS = ['#2563EB','#7C3AED','#DB2777','#EA580C','#059669','#DC2626','#0891B2','#65A30D','#D97706','#6366F1']

function avatarColor(name) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h)
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length]
}

function initials(name) {
  return name.split(' ').filter(w => w.length > 2).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

function normalizeCargo(cargo) {
  return cargo
    .replace('Deputada','Deputado').replace('Senadora','Senador')
    .replace('Governadora','Governador').replace('Prefeita','Prefeito')
    .replace('Vereadora','Vereador')
}

function getFiltered() {
  let r = [...politicians]
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase()
    r = r.filter(p => p.name.toLowerCase().includes(q) || p.partido.toLowerCase().includes(q))
  }
  if (state.activeThemes.length > 0)
    r = r.filter(p => state.activeThemes.every(t => p.temas.includes(t)))
  if (state.activeCargo && state.activeCargo !== 'Ver mais')
    r = r.filter(p => normalizeCargo(p.cargo).includes(state.activeCargo))
  if (state.activeEstado && state.activeEstado !== 'Ver mais')
    r = r.filter(p => p.estado === state.activeEstado)
  if (state.sortBy === 'az')
    r.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
  else if (state.activeThemes.length > 0)
    r.sort((a, b) => b.temas.filter(t => state.activeThemes.includes(t)).length - a.temas.filter(t => state.activeThemes.includes(t)).length)
  return r
}

function escRx(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') }

// =====================
// SHUFFLE GRID
// =====================
let shuffleInterval = null

function initShuffleGrid() {
  const grid = document.getElementById('shuffle-grid')
  if (!grid) return

  // Cria 16 células
  const cells = []
  for (let i = 0; i < 16; i++) {
    const cell = document.createElement('div')
    cell.className = 'sg-cell'
    cell.style.backgroundImage = `url(${SHUFFLE_PHOTOS[i]})`
    grid.appendChild(cell)
    cells.push(cell)
  }

  // Embaralha a cada 3s com fade stagger
  shuffleInterval = setInterval(() => {
    // Escolhe 4 células aleatórias para trocar
    const indices = []
    while (indices.length < 4) {
      const r = Math.floor(Math.random() * 16)
      if (!indices.includes(r)) indices.push(r)
    }

    // Embaralha pool de fotos
    const shuffled = [...SHUFFLE_PHOTOS].sort(() => Math.random() - 0.5)

    indices.forEach((cellIdx, i) => {
      const cell = cells[cellIdx]
      setTimeout(() => {
        // Fade out
        cell.style.opacity = '0'
        cell.style.transform = 'scale(0.95)'
        setTimeout(() => {
          cell.style.backgroundImage = `url(${shuffled[i]})`
          // Fade in
          cell.style.opacity = '1'
          cell.style.transform = 'scale(1)'
        }, 420)
      }, i * 80)
    })
  }, 3000)
}

// =====================
// RENDER: ESTADO DROPDOWN
// =====================
function renderEstadoDropdown() {
  const wrap = document.getElementById('estado-grid')
  const sel  = state.activeEstado

  wrap.innerHTML = `
    <div class="estado-dropdown" id="estado-dropdown">
      <button class="estado-trigger ${sel ? 'has-value' : ''}" id="estado-trigger">
        <span>${sel || 'Todos os estados'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>
      <div class="estado-panel" id="estado-panel">
        <div class="estado-panel-grid">
          ${ESTADOS_ALL.map(e => `
            <button class="estado-option${sel === e ? ' active' : ''}" data-estado="${e}">${e}</button>
          `).join('')}
        </div>
      </div>
    </div>
  `

  const trigger = document.getElementById('estado-trigger')
  const panel   = document.getElementById('estado-panel')

  trigger.addEventListener('click', e => {
    e.stopPropagation()
    const isOpen = panel.classList.contains('open')
    panel.classList.toggle('open', !isOpen)
    trigger.classList.toggle('open', !isOpen)
  })

  wrap.querySelectorAll('.estado-option').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation()
      const est = btn.dataset.estado
      state.activeEstado = state.activeEstado === est ? '' : est
      panel.classList.remove('open')
      renderEstadoDropdown()
      updatePills()
      renderCards()
    })
  })
}

// =====================
// RENDER: CARGO GRID
// =====================
function renderCargoGrid() {
  const grid = document.getElementById('cargo-grid')
  grid.innerHTML = CARGOS.map(c => {
    const isActive = state.activeCargo === c
    const isMuted  = c === 'Ver mais'
    const cls = isActive ? 'filter-btn active' : isMuted ? 'filter-btn muted' : 'filter-btn'
    return `<button class="${cls}" data-cargo="${c}">${c}</button>`
  }).join('')

  grid.querySelectorAll('.filter-btn[data-cargo]').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = btn.dataset.cargo
      if (c === 'Ver mais') return
      state.activeCargo = state.activeCargo === c ? '' : c
      renderCargoGrid()
      updatePills()
      renderCards()
    })
  })
}

// =====================
// RENDER: THEME GRID
// =====================
function renderThemeGrid() {
  const visible = Object.entries(THEMES).slice(0, 8)
  const grid = document.getElementById('theme-grid')

  grid.innerHTML = [
    ...visible.map(([key, t]) => {
      const isActive = state.activeThemes.includes(key)
      return `<button class="filter-btn ${isActive ? 'active' : ''}" data-theme="${key}">${t.label}</button>`
    }),
    `<button class="filter-btn muted">Ver mais</button>`
  ].join('')

  grid.querySelectorAll('.filter-btn[data-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.theme
      state.activeThemes = state.activeThemes.includes(k)
        ? state.activeThemes.filter(t => t !== k)
        : [...state.activeThemes, k]
      renderThemeGrid()
      updatePills()
      renderCards()
    })
  })
}

// =====================
// RENDER: PILLS (filtros ativos)
// =====================
function updatePills() {
  const row = document.getElementById('active-pills')
  const pills = []

  if (state.activeEstado) pills.push(`<span class="active-pill">📍 ${state.activeEstado}</span>`)
  if (state.activeCargo)  pills.push(`<span class="active-pill">🏛️ ${state.activeCargo}</span>`)
  state.activeThemes.forEach(k => {
    const t = THEMES[k]
    if (t) pills.push(`<span class="active-pill">${t.icon} ${t.label}</span>`)
  })

  if (pills.length > 0) {
    row.style.display = 'flex'
    row.innerHTML = pills.join('')
  } else {
    row.style.display = 'none'
  }
}

// =====================
// RENDER: CARDS
// =====================
function renderCards() {
  const grid    = document.getElementById('politicians-grid')
  const empty   = document.getElementById('empty-state')
  const counter = document.getElementById('results-count')
  const results = getFiltered()
  const total   = politicians.length
  const hasFilter = state.activeThemes.length > 0 || state.activeCargo || state.activeEstado || state.searchQuery

  counter.innerHTML = hasFilter
    ? `<strong>${results.length}</strong> resultado${results.length !== 1 ? 's' : ''} de ${total} políticos`
    : `<strong>${total}</strong> políticos cadastrados`

  if (results.length === 0) {
    grid.style.display = 'none'
    empty.style.display = 'block'
    return
  }
  grid.style.display = 'grid'
  empty.style.display = 'none'

  grid.innerHTML = results.map((p, i) => {
    const col  = avatarColor(p.name)
    const ini  = initials(p.name)
    const tags = p.temas.slice(0, 3).map(k => {
      const t  = THEMES[k]
      const tc = CARD_TAG_PALETTE[k] || { bg: '#EBEBEB', color: '#444444' }
      return t ? `<span class="ctag" style="background:${tc.bg};color:${tc.color}">${t.label}</span>` : ''
    }).join('')
    const extra = p.temas.length > 3 ? `<span class="ctag-more">+${p.temas.length - 3}</span>` : ''

    return `
      <div class="card" data-id="${p.id}" style="animation-delay:${i*0.05}s">
        <div class="card-avatar" style="background:${col}">${ini}</div>
        <div class="card-body">
          <div class="card-name">${p.name}</div>
          <div class="card-cargo">${p.cargo}</div>
          <div class="card-meta"><span>${p.partido}</span><span class="dot-sep"></span><span>${p.estado}</span></div>
          <div class="card-tags">${tags}${extra}</div>
        </div>
        <svg class="card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </div>`
  }).join('')

  grid.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => showProfile(+card.dataset.id))
  })
}

// =====================
// RENDER: AUTOCOMPLETE
// =====================
function renderAutocomplete(query) {
  const ac = document.getElementById('autocomplete')
  if (!query.trim()) { ac.classList.remove('visible'); return }

  const q       = query.toLowerCase()
  const matches = politicians.filter(p => p.name.toLowerCase().includes(q)).slice(0, 6)

  if (!matches.length) {
    ac.innerHTML = `<div class="ac-empty">Nenhum político encontrado</div>`
    ac.classList.add('visible')
    return
  }

  ac.innerHTML = matches.map(p => {
    const col = avatarColor(p.name)
    const ini = initials(p.name)
    const hl  = p.name.replace(new RegExp(`(${escRx(query)})`, 'gi'),
      '<mark style="background:rgba(26,82,245,0.12);color:#1A52F5;border-radius:3px;padding:0 1px">$1</mark>')
    return `
      <div class="ac-item" data-id="${p.id}">
        <div class="ac-avatar" style="background:${col}">${ini}</div>
        <div class="ac-info">
          <div class="ac-name">${hl}</div>
          <div class="ac-meta">${p.cargo} · ${p.partido} · ${p.estado}</div>
        </div>
      </div>`
  }).join('')

  ac.classList.add('visible')
  ac.querySelectorAll('.ac-item').forEach(item => {
    item.addEventListener('click', () => {
      showProfile(+item.dataset.id)
      ac.classList.remove('visible')
      document.getElementById('search-input').value = ''
      state.searchQuery = ''
    })
  })
}

// =====================
// RENDER: PERFIL
// =====================
function renderProfile(id) {
  const p = politicians.find(x => x.id === id)
  if (!p) return

  const col = avatarColor(p.name)
  const ini = initials(p.name)
  const historico = gerarHistorico(p)

  // Pautas chips
  const pautasHTML = p.temas.map(k => {
    const t = THEMES[k]
    return t ? `<span class="pauta-chip" style="background:${t.bg};color:${t.color}">${t.icon} ${t.label}</span>` : ''
  }).join('')

  // Histórico de votações
  const histHTML = historico.map(h => {
    const t   = THEMES[h.tema]
    const bg  = t ? `linear-gradient(135deg, ${t.bg}, ${t.bg}cc)` : '#F5F5F5'
    const ico = t ? t.icon : '📋'
    const cls = h.voto === 'sim' ? 'sim' : 'nao'
    const lbl = h.voto === 'sim' ? '✔ Votou Sim' : '✖ Votou Não'
    return `
      <div class="hist-card">
        <div class="hist-img" style="background:${bg}">${ico}</div>
        <div class="hist-info">
          <span class="hist-voto ${cls}">${lbl}</span>
          <div class="hist-titulo">${h.titulo}</div>
          <button class="entenda-btn">Entenda o projeto</button>
        </div>
      </div>`
  }).join('')

  // Similares
  const similares = politicians
    .filter(x => x.id !== p.id && p.temas.filter(t => x.temas.includes(t)).length >= 2)
    .slice(0, 3)

  document.getElementById('profile-content').innerHTML = `
    <!-- TOP -->
    <div class="profile-top">
      <div class="profile-container">
        <div class="profile-top-inner">
          <div class="profile-photo" style="background:${col}">${ini}</div>
          <div class="profile-main">
            <div class="profile-name">${p.name}</div>
            <div class="profile-role">${p.cargo}</div>
            <div class="profile-party">${p.partido}</div>
            <div class="profile-divider"></div>
            <div class="profile-quote">${p.bio}</div>
            <button class="ver-btn">
              Ver projetos de lei
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- STATS -->
    <div class="profile-stats-section">
      <div class="profile-container">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-label">Quantos projetos<br>de lei apresentou?</div>
            <div class="stat-number">${p.projetos}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Presença nas<br>votações (%)</div>
            <div class="stat-number">${p.presenca}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Quantas pautas<br>defende?</div>
            <div class="stat-number">${p.temas.length}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- PAUTAS -->
    <div class="pautas-section">
      <div class="profile-container">
        <div class="section-label">Pautas que defende</div>
        <div class="pautas-chips">${pautasHTML}</div>
      </div>
    </div>

    <!-- SIMILARES -->
    ${similares.length > 0 ? `
    <div class="similares-section">
      <div class="profile-container">
        <div class="section-label">Políticos com pautas similares</div>
        <div class="similares-grid">
          ${similares.map(s => `
            <div class="sim-card" data-id="${s.id}">
              <div class="sim-avatar" style="background:${avatarColor(s.name)}">${initials(s.name)}</div>
              <div>
                <div class="sim-name">${s.name}</div>
                <div class="sim-meta">${s.cargo} · ${s.partido}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>` : ''}

    <!-- HISTÓRICO -->
    <div class="historico-section">
      <div class="profile-container">
        <div class="section-title">Histórico do candidato</div>
        <div class="historico-grid">${histHTML}</div>
      </div>
    </div>
  `

  document.querySelectorAll('.sim-card').forEach(card => {
    card.addEventListener('click', () => showProfile(+card.dataset.id))
  })
}

// =====================
// NAVEGAÇÃO
// =====================
function showProfile(id) {
  state.currentView = 'profile'
  state.selectedId  = id
  document.getElementById('home-view').style.display    = 'none'
  document.getElementById('profile-view').style.display = 'block'
  renderProfile(id)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function showHome() {
  state.currentView = 'home'
  state.selectedId  = null
  document.getElementById('profile-view').style.display = 'none'
  document.getElementById('home-view').style.display    = 'block'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function resetFilters() {
  state.activeThemes  = []
  state.activeCargo   = ''
  state.activeEstado  = ''
  state.searchQuery   = ''
  document.getElementById('search-input').value = ''
  document.getElementById('search-clear').classList.remove('visible')
  document.getElementById('autocomplete').classList.remove('visible')
  renderEstadoDropdown()
  renderCargoGrid()
  renderThemeGrid()
  updatePills()
  renderCards()
}

// =====================
// EVENTOS
// =====================
function initEvents() {
  document.getElementById('logo').addEventListener('click', showHome)
  document.getElementById('back-btn').addEventListener('click', showHome)

  const input = document.getElementById('search-input')
  const clear = document.getElementById('search-clear')

  input.addEventListener('input', e => {
    state.searchQuery = e.target.value
    clear.classList.toggle('visible', !!e.target.value)
    renderAutocomplete(e.target.value)
    renderCards()
  })

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('autocomplete').classList.remove('visible')
    if (e.key === 'Escape') document.getElementById('autocomplete').classList.remove('visible')
  })

  clear.addEventListener('click', () => {
    input.value = ''
    state.searchQuery = ''
    clear.classList.remove('visible')
    document.getElementById('autocomplete').classList.remove('visible')
    renderCards()
    input.focus()
  })

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) document.getElementById('autocomplete').classList.remove('visible')
    if (!e.target.closest('#estado-grid')) {
      const panel   = document.getElementById('estado-panel')
      const trigger = document.getElementById('estado-trigger')
      if (panel)   panel.classList.remove('open')
      if (trigger) trigger.classList.remove('open')
    }
  })

  document.getElementById('btn-reset').addEventListener('click', resetFilters)
  document.getElementById('sort-by').addEventListener('change', e => { state.sortBy = e.target.value; renderCards() })
}

// =====================
// INIT
// =====================
initShuffleGrid()
initEvents()
renderEstadoDropdown()
renderCargoGrid()
renderThemeGrid()
updatePills()
renderCards()
