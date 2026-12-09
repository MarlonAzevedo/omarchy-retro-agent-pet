.pragma library

// Textos do painel; chave sem tradução cai no português
var TEXTS = {
  pt: {
    character: "Personagem", computer: "Computador", cat: "Gato", robot: "ET", dog: "Cachorro", axolotl: "Axolote", owl: "Coruja", dragon: "Dragão",
    noLimitData: "Sem dados de limite", focus: "Foco", focusRound: "Foco {0}/{1}", breakRound: "Pausa {0}/{1}", paused: " · pausado",
    resume: "Continuar", pause: "Pausar", stop: "Parar", todaySummary: "Hoje · {0} respostas · {1} · {2}",
    moodAnimado: "animado", moodNormal: "normal", moodCansado: "cansado", moodEmburrado: "emburrado",
    sessions: "Sessões", noSessions: "Nenhuma sessão ativa", sessionsSummary: "● {0} rodando · {1} no total",
    limits: "Limites", depletion: "no ritmo atual, acaba às {0}", limit: "Limite", usage: "Uso", plan: "Assinatura",
    usageToday: "Hoje · {0} prompts · {1} · {2} tokens", oneSession: "{0} sessão", manySessions: "{0} sessões",
    tokensPerDay: "Tokens por dia", tokensPerModel: "Tokens por modelo", noUsage: "Sem dados de uso",
    needsYou: "● Precisa de você", waitingFor: "esperando há {0}", answerIn: "Responda no {0}; este painel continua aberto.",
    agent: "agente", moreWaiting: "+{0} esperando", moreRunning: "+{0} rodando", noRequest: "Nenhum pedido pendente",
    agents: "Agentes", noLimits: "Sem limites", noAgents: "Nenhum agente encontrado", discreet: "Modo discreto",
    discreetHint: "Sem notificações e sem piscar o ícone", enable: "Ativar", language: "Idioma", auto: "Automático",
    hiddenHint: "Agentes ocultos saem das telas de início, sessões e limites.", about: "Sobre", version: "versão {0}",
    license: "licença {0}", aboutText: "Acompanha as sessões do Claude Code, do Codex e do Antigravity CLI, os pedidos de permissão, os limites e o uso de cada agente.",
    createdBy: "Criado por", email: "E-mail", project: "Projeto", issues: "Problemas", openIssue: "abrir uma issue",
    credits: "Uso e limites: coletores do widget Agents do Omarchy. Inspirado no Mupli.", home: "Início", request: "Pedido",
    asked: "Pediu permissão", waitingAnswer: "Esperando resposta", idle: "Ocioso", thinking: "Pensando",
    focusDone: "Foco concluído · {0} rodadas", focusBreak: "Pausa de {0} min · rodada {1}/{2} concluída", focusWork: "Foco: rodada {0}/{1} · {2} min",
    hooksOk: "Acompanhando Claude Code, Codex e Antigravity", hooksMissing: "Desativado: ative para ver as sessões dos agentes", hooksInstalling: "Ativando…",
    hooksError: "Falhou; rode bin/agent-pet setup na pasta do plugin", hooksChecking: "Conferindo…", inTime: "em {0}", today: "Hoje"
  },
  en: {
    character: "Character", computer: "Computer", cat: "Cat", robot: "ET", dog: "Dog", axolotl: "Axolotl", owl: "Owl", dragon: "Dragon",
    noLimitData: "No limit data", focus: "Focus", focusRound: "Focus {0}/{1}", breakRound: "Break {0}/{1}", paused: " · paused",
    resume: "Resume", pause: "Pause", stop: "Stop", todaySummary: "Today · {0} replies · {1} · {2}",
    moodAnimado: "excited", moodNormal: "fine", moodCansado: "tired", moodEmburrado: "grumpy",
    sessions: "Sessions", noSessions: "No active sessions", sessionsSummary: "● {0} running · {1} total",
    limits: "Limits", depletion: "at this pace, runs out at {0}", limit: "Limit", usage: "Usage", plan: "Subscription",
    usageToday: "Today · {0} prompts · {1} · {2} tokens", oneSession: "{0} session", manySessions: "{0} sessions",
    tokensPerDay: "Tokens per day", tokensPerModel: "Tokens per model", noUsage: "No usage data",
    needsYou: "● Needs you", waitingFor: "waiting {0}", answerIn: "Answer in {0}; this panel stays open.",
    agent: "the agent", moreWaiting: "+{0} waiting", moreRunning: "+{0} running", noRequest: "No pending request",
    agents: "Agents", noLimits: "No limits", noAgents: "No agents found", discreet: "Discreet mode",
    discreetHint: "No notifications and no blinking icon", enable: "Turn on", language: "Language", auto: "Automatic",
    hiddenHint: "Hidden agents leave the home, sessions and limits screens.", about: "About", version: "version {0}",
    license: "license {0}", aboutText: "Follows your Claude Code, Codex and Antigravity CLI sessions, permission requests, limits and usage per agent.",
    createdBy: "Created by", email: "E-mail", project: "Project", issues: "Issues", openIssue: "open an issue",
    credits: "Usage and limits: collectors of Omarchy's Agents widget. Inspired by Mupli.", home: "Home", request: "Request",
    asked: "Asked for permission", waitingAnswer: "Waiting for an answer", idle: "Idle", thinking: "Thinking",
    focusDone: "Focus done · {0} rounds", focusBreak: "{0} min break · round {1}/{2} done", focusWork: "Focus: round {0}/{1} · {2} min",
    hooksOk: "Following Claude Code, Codex and Antigravity", hooksMissing: "Off: turn it on to see your agents' sessions", hooksInstalling: "Turning on…",
    hooksError: "Failed; run bin/agent-pet setup in the plugin folder", hooksChecking: "Checking…", inTime: "in {0}", today: "Today"
  }
}
var DAYS = { pt: ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] }
var VERBS = {
  pt: { Edit: "Editando", apply_patch: "Editando", MultiEdit: "Editando", Write: "Escrevendo", Read: "Lendo", NotebookEdit: "Editando",
    Grep: "Buscando", Glob: "Buscando", WebSearch: "Pesquisando", Task: "Subagente ·", Agent: "Subagente ·",
    read_file: "Lendo", write_file: "Escrevendo", edit_file: "Editando", run_command: "Rodando" },
  en: { Edit: "Editing", apply_patch: "Editing", MultiEdit: "Editing", Write: "Writing", Read: "Reading", NotebookEdit: "Editing",
    Grep: "Searching", Glob: "Searching", WebSearch: "Searching the web", Task: "Subagent ·", Agent: "Subagent ·",
    read_file: "Reading", write_file: "Writing", edit_file: "Editing", run_command: "Running" }
}

// "pt" ou "en": escolha do config, ou o LANG do sistema no automático
function language(setting, envLang) {
  if (setting === "pt" || setting === "en") return setting
  return /^pt/i.test(String(envLang || "")) ? "pt" : "en"
}

function t(lang, key) {
  var table = TEXTS[lang] || TEXTS.pt
  return table[key] !== undefined ? table[key] : (TEXTS.pt[key] !== undefined ? TEXTS.pt[key] : key)
}

// Preenche {0}, {1}… do texto
function format(lang, key, values) {
  return t(lang, key).replace(/\{(\d+)\}/g, function(match, index) { return String((values || [])[Number(index)]) })
}

function sortSessions(sessions) {
  return (sessions || []).slice().sort(function(a, b) {
    var attention = (b.status === "attention" ? 1 : 0) - (a.status === "attention" ? 1 : 0)
    if (attention) return attention
    return Number(b.updated_at || 0) - Number(a.updated_at || 0)
  })
}

function hasAttention(sessions) {
  return (sessions || []).some(function(session) { return session.status === "attention" })
}

// Sessão working sem nenhum evento por 30 min ficou órfã (terminal fechado/queda)
var STALE_WORKING_MS = 1800000
function isStaleWorking(session, now) {
  if (!session || session.status !== "working") return false
  var updated = Number(session.updated_at)
  var current = now === undefined ? Date.now() : Number(now)
  return isFinite(updated) && updated > 0 && isFinite(current) && current > 0 && current - updated > STALE_WORKING_MS
}

function petState(sessions, limits, now, focusing) {
  if (hasAttention(sessions)) return "attention"
  if (alarmingLimit(limits, 90, now)) return "limit"
  if (focusing) return "focus"
  if ((sessions || []).some(function(session) { return session.status === "working" && !isStaleWorking(session, now) })) return "working"
  return "idle"
}

function mood(sessions, limits, daily, now) {
  var current = now === undefined ? Date.now() : Number(now)
  if ((sessions || []).some(function(session) {
    return session.status === "attention" && Number(session.activity_started_at) > 0 &&
      current - Number(session.activity_started_at) > 300000
  })) return "emburrado"
  var date = new Date(current)
  var today = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0")
  var summary = daily && (!daily.date || daily.date === today) ? daily : {}
  if (Number(summary.active_seconds || 0) > 14400 || alarmingLimit(limits, 75, current)) return "cansado"
  return Number(summary.completed_responses || 0) >= 20 ? "animado" : "normal"
}

function pettingDetected(previous, x, now, state) {
  if (state === "attention" || state === "limit") return { lastX: x, lastDirection: 0, turns: 0, firstAt: now, gesture: false }
  var old = previous || { lastX: x, lastDirection: 0, turns: 0, firstAt: now }
  if (now - old.firstAt > 1500) old = { lastX: x, lastDirection: 0, turns: 0, firstAt: now }
  var direction = x > old.lastX ? 1 : x < old.lastX ? -1 : 0
  var turns = old.turns + (direction && old.lastDirection && direction !== old.lastDirection ? 1 : 0)
  return { lastX: x, lastDirection: direction || old.lastDirection, turns: turns, firstAt: old.firstAt, gesture: turns >= 3 }
}

function celebrationTrigger(previous, current) {
  if (!previous || !current || current.state === "attention" || current.state === "limit") return ""
  if (previous.state === "working" && current.state === "idle") return "session"
  if (previous.focus !== "done" && current.focus === "done") return "focus"
  if (Math.floor(Number(current.responses || 0) / 25) > Math.floor(Number(previous.responses || 0) / 25)) return "responses"
  return ""
}

function alarmingLimit(limits, threshold, now) {
  var cutoff = threshold === undefined ? 90 : Number(threshold)
  return (limits || []).some(function(limit) { return limitPercent(limit, now) >= cutoff })
}

function isExpired(value, now) {
  if (!value) return false
  var time = new Date(String(value)).getTime()
  return isFinite(time) && time <= (now === undefined ? Date.now() : Number(now))
}

function visible(sessions) {
  return (sessions || []).length > 0
}

function formatDuration(seconds) {
  var total = Math.max(0, Math.floor(Number(seconds) || 0))
  var hours = Math.floor(total / 3600)
  var minutes = Math.floor((total % 3600) / 60)
  return hours > 0 ? hours + "h " + minutes + "min" : minutes + " min"
}

function sessionElapsed(session, now) {
  if (!session || (session.status !== "working" && session.status !== "attention") || isStaleWorking(session, now)) return null
  var since = Number(session.activity_started_at || session.turn_started_at || session.updated_at)
  if (!isFinite(since) || since <= 0) return null
  return Math.max(0, Math.floor(((now === undefined ? Date.now() : Number(now)) - since) / 1000))
}

// Omarchy grava percent como fração (0..1); devolve 0..100
function limitPercent(limit, now) {
  return isExpired(limit && limit.resetsAt, now) ? 0 : Math.max(0, Math.min(100, (Number(limit && limit.percent) || 0) * 100))
}

// Horas da janela: "Session (5-hour)", "Weekly (7-day)", "720h window"
function windowHours(label) {
  var text = String(label || "")
  var match = text.match(/(\d+)-(hour|day)/i)
  if (match) return Number(match[1]) * (match[2].toLowerCase() === "hour" ? 1 : 24)
  match = text.match(/(\d+)h\b/i)
  return match ? Number(match[1]) : 0
}

// "5h", "7d", "30d"; sem janela reconhecida mantém o rótulo
function windowShort(label) {
  var hours = windowHours(label)
  if (!hours) return String(label || "")
  return hours >= 24 && hours % 24 === 0 ? hours / 24 + "d" : hours + "h"
}

// Renovação: "em 2h10" até 24 h; depois "sex 19:32"
function resetLabel(resetsAt, now, lang) {
  if (!resetsAt) return ""
  var time = new Date(String(resetsAt)).getTime()
  var current = now === undefined ? Date.now() : Number(now)
  if (!isFinite(time) || time <= current) return ""
  var minutes = Math.ceil((time - current) / 60000)
  if (minutes < 60) return format(lang, "inTime", [minutes + "min"])
  if (minutes < 24 * 60) {
    var rest = minutes % 60
    return format(lang, "inTime", [Math.floor(minutes / 60) + "h" + (rest < 10 ? "0" : "") + rest])
  }
  var date = new Date(time)
  var pad = function(value) { return (value < 10 ? "0" : "") + value }
  return (DAYS[lang] || DAYS.pt)[date.getDay()] + " " + pad(date.getHours()) + ":" + pad(date.getMinutes())
}

function sessionName(session) {
  if (session.session_title) return session.session_title
  var parts = String(session.cwd || "").split("/").filter(function(part) { return part })
  return parts.length ? parts[parts.length - 1] : session.session_id
}

function activityText(session, lang, now) {
  if (session.status === "attention") return t(lang, session.attention_reason === "permission" ? "asked" : "waitingAnswer")
  if (session.status !== "working" || isStaleWorking(session, now)) return t(lang, "idle")
  if (!session.current_tool) return t(lang, "thinking")
  if (!session.tool_detail) return session.current_tool
  return ((VERBS[lang] || VERBS.pt)[session.current_tool] || session.current_tool + " ·") + " " + session.tool_detail
}

function permissionText(session) {
  return (session.current_tool || "Claude Code") + (session.tool_detail ? ": " + session.tool_detail : "")
}

// "<1m", "3m", "1h05"
function shortDuration(seconds) {
  var minutes = Math.floor(Math.max(0, Number(seconds) || 0) / 60)
  if (minutes < 1) return "<1m"
  if (minutes < 60) return minutes + "m"
  var rest = minutes % 60
  return Math.floor(minutes / 60) + "h" + (rest < 10 ? "0" : "") + rest
}

function runningCount(sessions, now) {
  return (sessions || []).filter(function(session) { return session.status === "working" && !isStaleWorking(session, now) }).length
}

// No ritmo atual, quando o limite chega a 100%; null se durar até a renovação
function depletionTime(limit, now) {
  var hours = windowHours(limit && limit.label)
  var reset = new Date(String(limit && limit.resetsAt)).getTime()
  var percent = limitPercent(limit, now)
  if (!hours || !isFinite(reset) || percent <= 0) return null
  var current = now === undefined ? Date.now() : Number(now)
  var start = reset - hours * 3600000
  if (current <= start) return null
  var end = start + Math.round((current - start) * 100 / percent)
  return end < reset ? end : null
}

var AGENT_LABELS = { claude: "Claude Code", codex: "Codex", agy: "Antigravity" }

function agentLabel(session) {
  var agent = session && session.agent || "claude"
  return AGENT_LABELS[agent] || agent
}

// Sessão sem agent é do Claude Code (arquivos anteriores ao campo)
function visibleSessions(sessions, hidden) {
  return (sessions || []).filter(function(session) { return (hidden || []).indexOf(session.agent || "claude") < 0 })
}

// Agentes visíveis que têm limites, para o seletor dos gráficos
function limitRecords(records, hidden) {
  return visibleRecords(records, hidden).filter(function(record) { return record.limits && record.limits.length > 0 })
}

function pickRecord(records, id) {
  var list = records || []
  for (var i = 0; i < list.length; i++)
    if (list[i].id === id) return list[i]
  return list.length ? list[0] : null
}

// Saída do find em ordem fixa: a ordem de gravação muda e recriaria os leitores
function jsonFiles(text) {
  return String(text || "").split("\n").filter(function(path) { return path.endsWith(".json") }).sort()
}

// Personagem: linhas "caminho\ttamanho\tdata" do find; tamanho e data na chave recarregam o arquivo editado
var CHARACTER_MAX_BYTES = 262144
function characterFiles(text, maxBytes, suffix) {
  var limit = maxBytes || CHARACTER_MAX_BYTES
  return String(text || "").split("\n").filter(function(line) {
    var parts = line.split("\t")
    var size = Number(parts[1])
    return parts.length === 3 && parts[0].endsWith(suffix || ".json") && parts[1] !== "" && size >= 0 && size <= limit
  }).sort()
}

// Falha passageira do coletor grava limites vazios; mantém os últimos bons até maxAgeMs
function keepLimits(previous, current, now, maxAgeMs) {
  return (current || []).map(function(record) {
    if (record.limits && record.limits.length) return record
    var old = (previous || []).filter(function(item) { return item.id === record.id })[0]
    if (!old || !old.limits || !old.limits.length) return record
    var limitsAt = old.limitsAt || old.updatedAt
    if (now - Date.parse(limitsAt) > maxAgeMs) return record
    return Object.assign({}, record, { limits: old.limits, tierLabel: record.tierLabel || old.tierLabel, limitsAt: limitsAt })
  })
}

function visibleRecords(records, hidden) {
  return (records || []).filter(function(record) { return (hidden || []).indexOf(record.id) < 0 })
}

// Agente com algum dado, como o providerHasData do widget Agents do Omarchy
function hasUsage(record) {
  return record.todayPrompts > 0 || record.todaySessions > 0 || record.totalPrompts > 0
    || record.totalSessions > 0 || record.activeDays > 0 || (record.limits && record.limits.length > 0)
    || (record.accounts && record.accounts.length > 0) || !!record.balance
    || (record.ready === true && !!record.tierLabel)
}

// Tela Uso: agentes visíveis que já registraram algum uso
function usageRecords(records, hidden) {
  return visibleRecords(records, hidden).filter(hasUsage)
}

// Tokens dos últimos dias; share é a fração do dia mais movimentado
function dayRows(recentDays, today, lang) {
  var list = recentDays || []
  var peak = Math.max.apply(null, [0].concat(list.map(function(day) { return Number(day.messageCount) || 0 })))
  return list.map(function(day) {
    var tokens = Number(day.messageCount) || 0
    var date = new Date(day.date + "T00:00:00")
    return { date: day.date, label: day.date === today ? t(lang, "today") : (DAYS[lang] || DAYS.pt)[date.getDay()], tokens: tokens, share: peak ? tokens / peak : 0, today: day.date === today }
  })
}

// Os 4 modelos com mais tokens (entrada, saída e cache)
function modelRows(modelUsage) {
  var rows = Object.keys(modelUsage || {}).map(function(id) {
    var bucket = modelUsage[id] || {}
    var total = (Number(bucket.inputTokens) || 0) + (Number(bucket.outputTokens) || 0)
      + (Number(bucket.cacheReadInputTokens) || 0) + (Number(bucket.cacheCreationInputTokens) || 0)
    return { id: id, total: total }
  }).sort(function(a, b) { return b.total - a.total }).slice(0, 4)
  var peak = rows.length ? rows[0].total : 0
  return rows.map(function(row) { return { id: row.id, total: row.total, share: peak ? row.total / peak : 0 } })
}

// Foco/pomodoro: rodadas de trabalho com pausa entre elas (sem pausa após a última)
function focusPhase(focus, now) {
  if (!focus || typeof focus.started_at !== "number") return null
  var work = Number(focus.work_min) * 60000
  var rest = Number(focus.break_min) * 60000
  var rounds = Number(focus.rounds) || 1
  var cycle = work + rest
  var elapsed = Math.max(0, (typeof focus.paused_at === "number" ? focus.paused_at : now) - focus.started_at)
  var base = { rounds: rounds, paused: typeof focus.paused_at === "number" }
  if (elapsed >= rounds * work + (rounds - 1) * rest)
    return Object.assign({ phase: "done", round: rounds, remainingMs: 0, share: 1 }, base)
  var round = Math.floor(elapsed / cycle)
  var within = elapsed - round * cycle
  var working = within < work
  return Object.assign({
    phase: working ? "work" : "break",
    round: round + 1,
    remainingMs: working ? work - within : cycle - within,
    share: working ? within / work : (within - work) / rest
  }, base)
}

// "15:04"; segundos arredondados para cima, para não mostrar 0:00 antes do fim
function focusClock(ms) {
  var seconds = Math.ceil(Math.max(0, ms) / 1000)
  var rest = seconds % 60
  return Math.floor(seconds / 60) + ":" + (rest < 10 ? "0" : "") + rest
}

// Texto do aviso ao entrar em cada etapa do foco
function focusMessage(info, focus, lang) {
  if (info.phase === "done") return format(lang, "focusDone", [info.rounds])
  if (info.phase === "break") return format(lang, "focusBreak", [focus.break_min, info.round, info.rounds])
  return format(lang, "focusWork", [info.round, info.rounds, focus.work_min])
}

// Estado dos hooks na tela Agentes ("", ok, missing, installing, error)
var HOOKS_KEYS = { ok: "hooksOk", missing: "hooksMissing", installing: "hooksInstalling", error: "hooksError" }
function hooksText(state, lang) {
  return t(lang, HOOKS_KEYS[state] || "hooksChecking")
}

// Biblioteca compartilhada: só a primeira cópia do painel (um por monitor) avisa
var CLAIMED = {}
function claimOnce(key) {
  if (CLAIMED[key]) return false
  CLAIMED[key] = true
  return true
}

// Coleta de uso compartilhada entre monitores: uma única instância do Main.qml e ciclo de 5 min
var USAGE_REFRESH_INTERVAL_SEC = 300
var USAGE_REFRESH_COOLDOWN_MS = 15000
var USAGE_PANELS = []
var USAGE_OWNER = null
var SHARED_USAGE = null
var LAST_USAGE_REFRESH_AT = 0

function usageSettings(panelSettings) {
  var base = panelSettings && typeof panelSettings === "object" ? panelSettings : {}
  var interval = Number(base.refreshIntervalSec)
  var effective = isFinite(interval) && interval >= 30 ? Math.floor(interval) : USAGE_REFRESH_INTERVAL_SEC
  return Object.assign({}, base, { refreshIntervalSec: effective })
}

function joinUsage(panel) {
  if (!panel) return false
  if (USAGE_PANELS.indexOf(panel) < 0) USAGE_PANELS.push(panel)
  if (!USAGE_OWNER) {
    USAGE_OWNER = panel
    panel.ownsUsage = true
  } else {
    panel.ownsUsage = USAGE_OWNER === panel
    if (SHARED_USAGE && panel.sharedUsage !== SHARED_USAGE) panel.sharedUsage = SHARED_USAGE
  }
  return panel.ownsUsage
}

function publishUsage(panel, item) {
  if (panel !== USAGE_OWNER) return
  SHARED_USAGE = item || null
  for (var i = 0; i < USAGE_PANELS.length; i++) {
    var peer = USAGE_PANELS[i]
    if (peer) peer.sharedUsage = SHARED_USAGE
  }
}

function leaveUsage(panel) {
  var index = USAGE_PANELS.indexOf(panel)
  if (index >= 0) USAGE_PANELS.splice(index, 1)
  if (USAGE_OWNER !== panel) return
  SHARED_USAGE = null
  USAGE_OWNER = USAGE_PANELS.length ? USAGE_PANELS[0] : null
  for (var i = 0; i < USAGE_PANELS.length; i++) {
    if (USAGE_PANELS[i]) USAGE_PANELS[i].sharedUsage = null
  }
  if (USAGE_OWNER) USAGE_OWNER.ownsUsage = true
}

function claimUsageRefresh(now, cooldownMs) {
  var current = now === undefined ? Date.now() : Number(now)
  var wait = cooldownMs === undefined ? USAGE_REFRESH_COOLDOWN_MS : Number(cooldownMs)
  if (LAST_USAGE_REFRESH_AT > 0 && current - LAST_USAGE_REFRESH_AT < wait) return false
  LAST_USAGE_REFRESH_AT = current
  return true
}

function resetUsageCoordination() {
  USAGE_PANELS = []
  USAGE_OWNER = null
  SHARED_USAGE = null
  LAST_USAGE_REFRESH_AT = 0
}

// Definições carregadas pelo painel; sprites ficam nos arquivos characters/*.json.
var CHARACTERS = []

function characterFromJson(text, filename) {
  var item
  try { item = JSON.parse(String(text || "")) } catch (error) { return null }
  if (!item || typeof item !== "object" || Array.isArray(item)) return null
  var fileId = String(filename || "").split("/").pop().replace(/\.json$/, "")
  if (!/^[a-z][a-z0-9_-]*$/.test(item.id) || item.id !== fileId) return null
  if (!item.name || typeof item.name !== "object" || Array.isArray(item.name)) return null
  if (!Number.isInteger(item.frames) || item.frames < 1 || item.frames > 4) return null
  if (item.style === "owl-pixel" || item.style === "dragon-pixel") {
    return Array.isArray(item.art64) && item.art64.length === 64 &&
      item.art64.every(function(row) { return typeof row === "string" && /^[.OESBHTFGANIYKWVPDCRL]{64}$/.test(row) }) ? item : null
  }
  if (item.style !== undefined && item.style !== "wizard-cat") return null
  if (!Array.isArray(item.base) || item.base.length !== 16 ||
      !item.base.every(function(row) { return typeof row === "string" && /^[.OECBFAZX]{16}$/.test(row) })) return null
  function points(value) {
    return Array.isArray(value) && value.length === 2 && value.every(function(point) {
      return Array.isArray(point) && point.length === 2 && point.every(function(n) { return Number.isInteger(n) && n >= 0 && n < 16 })
    })
  }
  if (!points(item.eyes) || !points(item.mouth) || !points(item.work) || !/^[OECBFAZX]$/.test(item.face)) return null
  function validWhen(when) {
    if (!when || typeof when !== "object" || Array.isArray(when)) return false
    return Object.keys(when).every(function(key) {
      if (key === "state") return typeof when[key] === "string"
      if (key === "frame") return Number.isInteger(when[key]) && when[key] >= 0 && when[key] < item.frames
      if (key === "phase") return Number.isInteger(when[key]) && when[key] >= 0 && when[key] < item.frames
      if (key === "awake") return typeof when[key] === "boolean"
      return false
    })
  }
  if (!Array.isArray(item.overlays) || !item.overlays.every(function(overlay) {
    return overlay && validWhen(overlay.when) && overlay.rows && typeof overlay.rows === "object" && !Array.isArray(overlay.rows) &&
      Object.keys(overlay.rows).every(function(y) { return /^(?:[0-9]|1[0-5])$/.test(y) && /^[.OECBFAZX]{16}$/.test(overlay.rows[y]) })
  })) return null
  if (!Array.isArray(item.detail) || !item.detail.every(function(detail) {
    return detail && validWhen(detail.when) && Array.isArray(detail.lines) && detail.lines.every(function(line) {
      return Array.isArray(line) && line.length === 3 && Number.isInteger(line[0]) && Number.isInteger(line[1]) &&
        line[0] >= 0 && line[1] >= 0 && line[1] < 32 && typeof line[2] === "string" &&
        /^[.OECBFAZXHSGD]+$/.test(line[2]) && line[0] + line[2].length <= 32
    })
  })) return null
  return item
}

function characterList(builtins, user) {
  var result = []
  var seen = Object.create(null)
  var order = ["computer", "cat", "robot", "dog", "axolotl", "owl", "dragon"]
  var sortedBuiltins = (builtins || []).slice().sort(function(a, b) { return order.indexOf(a.id) - order.indexOf(b.id) })
  var sortedUser = (user || []).slice().sort(function(a, b) { return a.id.localeCompare(b.id) })
  ;sortedBuiltins.concat(sortedUser).forEach(function(item) {
    if (!item || seen[item.id]) return
    seen[item.id] = true
    result.push(item)
  })
  return result
}

function setCharacters(builtins, user) { CHARACTERS = characterList(builtins, user) }

function characterId(value, list) {
  var available = list || CHARACTERS
  return available.some(function(item) { return item.id === value }) ? value : "computer"
}

function characterName(item, lang) {
  if (!item) return ""
  return (item.name && (item.name[lang] || item.name.en)) || item.id
}

function characterDefinition(value) {
  if (value && typeof value === "object" && (Array.isArray(value.base) || (value.style === "owl-pixel" || value.style === "dragon-pixel") && Array.isArray(value.art64))) return value
  var id = characterId(value)
  return CHARACTERS.filter(function(item) { return item.id === id })[0] || null
}

function matchesWhen(when, state, frame, frames) {
  if (when.state !== undefined && when.state !== state) return false
  if (when.frame !== undefined && when.frame !== frame) return false
  if (when.phase !== undefined && when.phase !== frame % frames) return false
  if (when.awake !== undefined && when.awake !== (state !== "sleep")) return false
  return true
}

function drawCapsule(pixels, x1, y1, x2, y2, radius, color) {
  var steps = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 2))
  var r2 = radius * radius
  for (var i = 0; i <= steps; i++) {
    var cx = x1 + (x2 - x1) * i / steps
    var cy = y1 + (y2 - y1) * i / steps
    for (var y = Math.max(0, Math.floor(cy - radius)); y <= Math.min(63, Math.ceil(cy + radius)); y++)
      for (var x = Math.max(0, Math.floor(cx - radius)); x <= Math.min(63, Math.ceil(cx + radius)); x++)
        if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r2) pixels[y][x] = color
  }
}

var WIZARD_CAT_BASES = {}
function wizardCatBase(tailStep) {
  var key = tailStep || 0
  if (WIZARD_CAT_BASES[key]) return WIZARD_CAT_BASES[key]
  var pixels = Array.from({ length: 64 }, function() { return Array(64).fill(".") })
  function dot(x, y, color) { if (x >= 0 && x < 64 && y >= 0 && y < 64) pixels[y][x] = color }
  function ellipse(cx, cy, rx, ry, color) {
    for (var y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(63, Math.ceil(cy + ry)); y++)
      for (var x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(63, Math.ceil(cx + rx)); x++)
        if (Math.pow((x - cx) / rx, 2) + Math.pow((y - cy) / ry, 2) <= 1) dot(x, y, color)
  }
  function polygon(points, color) {
    for (var y = 0; y < 64; y++) for (var x = 0; x < 64; x++) {
      var inside = false
      for (var a = 0, b = points.length - 1; a < points.length; b = a++) {
        var p = points[a], q = points[b]
        if ((p[1] > y) !== (q[1] > y) && x < (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]) inside = !inside
      }
      if (inside) dot(x, y, color)
    }
  }
  function line(x1, y1, x2, y2, color) {
    var steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))
    for (var i = 0; i <= steps; i++) dot(Math.round(x1 + (x2 - x1) * i / steps), Math.round(y1 + (y2 - y1) * i / steps), color)
  }
  if (key === 0) {
    line(49, 52, 56, 58, "O"); line(56, 58, 60, 55, "O"); line(50, 52, 56, 57, "B")
  } else {
    var curves = {
      1: [51, 55, 57, 56, 60, 51],
      2: [51, 54, 58, 53, 61, 47],
      3: [51, 55, 57, 55, 61, 50]
    }[key]
    drawCapsule(pixels, curves[0], curves[1], curves[2], curves[3], 2.1, "O")
    drawCapsule(pixels, curves[2], curves[3], curves[4], curves[5], 2.0, "O")
    drawCapsule(pixels, curves[0], curves[1], curves[2], curves[3], 1.1, "B")
    drawCapsule(pixels, curves[2], curves[3], curves[4], curves[5], 1.0, "B")
    dot(curves[4], curves[5], "H")
  }
  polygon([[17, 41], [47, 41], [56, 62], [8, 62]], "O")
  polygon([[19, 43], [45, 43], [52, 60], [12, 60]], "A")
  for (var hem = 13; hem < 52; hem++) dot(hem, 60, "Y")
  ellipse(32, 52, 15, 13, "O"); ellipse(32, 51, 13, 11, "B")
  ellipse(23, 59, 6, 4, "O"); ellipse(41, 59, 6, 4, "O")
  ellipse(23, 58, 4, 3, "H"); ellipse(41, 58, 4, 3, "H")
  polygon([[13, 31], [15, 18], [23, 25], [25, 34]], "O")
  polygon([[39, 34], [41, 25], [49, 18], [51, 31]], "O")
  polygon([[16, 28], [17, 22], [22, 27], [22, 32]], "J")
  polygon([[42, 32], [42, 27], [47, 22], [48, 28]], "J")
  ellipse(32, 33, 20, 16, "O"); ellipse(32, 32, 18, 14, "B")
  ellipse(32, 37, 16, 9, "S"); ellipse(32, 30, 16, 11, "B")
  polygon([[17, 46], [27, 47], [32, 52], [21, 53]], "A")
  polygon([[47, 46], [37, 47], [32, 52], [43, 53]], "A")
  line(20, 51, 31, 55, "Y"); line(44, 51, 33, 55, "Y")
  ellipse(32, 51, 3, 3, "Y")
  dot(32, 49, "G"); dot(30, 53, "Y")
  ellipse(32, 39, 3, 2, "N")
  dot(30, 42, "K"); dot(34, 42, "K")
  line(17, 39, 9, 38, "P"); line(17, 41, 9, 43, "P")
  line(47, 39, 55, 38, "P"); line(47, 41, 55, 43, "P")
  polygon([[18, 23], [19, 11], [16, 8], [25, 2], [32, 5], [39, 13], [46, 23]], "O")
  polygon([[21, 21], [22, 11], [20, 8], [26, 4], [32, 7], [38, 14], [43, 21]], "A")
  polygon([[22, 10], [26, 4], [32, 7], [29, 10]], "V")
  polygon([[38, 14], [43, 21], [34, 21]], "W")
  polygon([[20, 19], [43, 19], [45, 23], [17, 23]], "W")
  ellipse(25, 21, 2, 2, "Y")
  polygon([[5, 27], [13, 22], [48, 21], [59, 25], [57, 29], [42, 27], [22, 29]], "O")
  polygon([[9, 26], [18, 23], [48, 23], [55, 25], [53, 27], [23, 27]], "A")
  line(13, 26, 49, 25, "V")
  WIZARD_CAT_BASES[key] = pixels.map(function(row) { return row.join("") })
  return WIZARD_CAT_BASES[key]
}

function stampPattern(pixels, x, y, pattern, colors, onlyEmpty, margin) {
  var min = margin || 0, max = 63 - min
  for (var py = 0; py < pattern.length; py++) {
    var row = pattern[py], ty = y + py
    if (ty < min || ty > max) continue
    for (var px = 0; px < row.length; px++) {
      var key = row.charAt(px), tx = x + px
      if (key === "." || tx < min || tx > max) continue
      if (onlyEmpty && pixels[ty][tx] !== ".") continue
      var color = colors[key] || key
      if (color) pixels[ty][tx] = color
    }
  }
}

function shiftPixels(pixels, dx, dy, margin) {
  if (!dx && !dy) return pixels
  var min = margin || 0, max = 63 - min
  var shifted = Array.from({ length: 64 }, function() { return Array(64).fill(".") })
  for (var py = 0; py < 64; py++) for (var px = 0; px < 64; px++) {
    var nx = px + dx, ny = py + dy
    if (nx >= min && nx <= max && ny >= min && ny <= max) shifted[ny][nx] = pixels[py][px]
  }
  return shifted
}

function drawSparkle(pixels, cx, cy, color, core, large, onlyEmpty, margin) {
  var pattern = large ? ["..A..", ".AGA.", "AGBGA", ".AGA.", "..A.."] : [".A.", "AGA", ".A."]
  var half = large ? 2 : 1
  stampPattern(pixels, cx - half, cy - half, pattern, { A: color, G: core || "G", B: core || "G" }, onlyEmpty, margin)
}

var ART_Z_BIG = ["AAAA", "..A.", ".A..", "AAAA"]
var ART_Z_SMALL = ["AAA", ".A.", "AAA"]
var ART_BANG = ["XX", "XX", "XX", "XX", "..", "XX", "XX"]
var ART_NOTE = ["..AA", "..A.", ".AA.", "AAA.", ".A.."]
var ART_HEART = [".AA.AA.", "AGAAAAA", "AAAAAAA", ".AAAAA.", "..AAA..", "...A..."]
var ART_BUBBLE = [".Q.", "QGQ", ".Q."]

function wizardCatRows(state, frame, mood, size, blink, idlePose) {
  var phase = ((Number(frame || 0) % 4) + 4) % 4
  var pose = ((Number(idlePose || 0) % 4) + 4) % 4
  var tailStep = size !== 64 ? 0
    : state === "idle" ? (pose === 2 ? 1 : 0)
    : state === "sleep" || state === "focus" ? 0 : phase
  var pixels = wizardCatBase(tailStep).map(function(row) { return row.split("") })
  function dot(x, y, color) { if (x >= 0 && x < 64 && y >= 0 && y < 64) pixels[y][x] = color }
  function block(x, y, width, height, color) {
    for (var by = y; by < y + height; by++) for (var bx = x; bx < x + width; bx++) dot(bx, by, color)
  }
  var lookDx = size === 64 && !blink
    ? (state === "working" ? [-1, 0, 1, 0][phase] : state === "idle" && mood !== "cansado" ? [0, -1, 0, 1][pose] : 0)
    : 0
  function eye(cx, cy) {
    if (state === "sleep" || state === "focus" || mood === "cansado" && state === "idle") {
      for (var x = cx - 5; x <= cx + 5; x++) dot(x, cy, "P")
      return
    }
    if (size === 64 && state === "done") {
      for (var x = cx - 5; x <= cx + 5; x++) {
        var arch = Math.abs(x - cx) < 3 ? -2 : Math.abs(x - cx) < 5 ? -1 : 0
        dot(x, cy + arch, "Y")
        dot(x, cy + arch + 1, "P")
      }
      return
    }
    if (state === "petted" && size === 64 && phase === 2 || (state === "working" || state === "idle") && blink) {
      for (var x = cx - 5; x <= cx + 5; x++) dot(x, cy + (Math.abs(x - cx) < 4 ? 1 : 0), "P")
      return
    }
    var eyeHeight = state === "petted" && size === 64 && (phase === 1 || phase === 3) ? 2.5 : 5
    for (var y = cy - 5; y <= cy + 5; y++) for (var x = cx - 6; x <= cx + 6; x++) {
      var distance = Math.pow((x - cx) / 6, 2) + Math.pow((y - cy) / eyeHeight, 2)
      if (distance <= 1) dot(x, y, "I")
    }
    var pupilHeight = eyeHeight === 5 ? 3 : 1
    var pxCenter = cx + lookDx
    for (var y = cy - pupilHeight; y <= cy + pupilHeight; y++) for (var x = pxCenter - 1; x <= pxCenter + 1; x++) dot(x, y, "K")
    dot(cx - 3, cy - (eyeHeight === 5 ? 3 : 1), "G")
    if (eyeHeight === 5) dot(cx - 2, cy - 3, "G")
  }
  if (size !== 64) {
    eye(23, 34); eye(41, 34)
    if (state === "attention") {
      block(53 - phase * 3, 6, 2, 5, "X")
      block(53 - phase * 3, 13, 2, 2, "X")
    } else if (state === "limit") {
      block(4 + phase * 3, 7, 3, 3, "X")
      block(54 - phase * 3, 12, 2, 3, "X")
    } else if (state === "working") {
      block(4 + phase * 3, 9, 3, 3, "Y")
      block(56 - phase * 3, 14, 2, 2, "V")
    } else if (state === "petted") {
      var smallMagic = [[10, 17, 53, 8], [14, 9, 49, 15], [8, 12, 56, 10], [12, 6, 51, 17]][phase]
      drawSparkle(pixels, smallMagic[0], smallMagic[1], "Y", "G", true, false, 0)
      drawSparkle(pixels, smallMagic[2], smallMagic[3], "V", "G", true, false, 0)
    } else if (state === "celebrate") {
      block(4 + phase * 3, 7, 3, 3, "Y")
      block(55 - phase * 3, 11, 3, 3, "A")
    } else if (state === "done") {
      block(53 - phase * 3, 6, 3, 3, "Y")
    } else if (state === "focus") {
      block(54 - phase * 2, 11, 3, 3, "V")
    } else if (state === "sleep") {
      block(53 - phase * 2, 8, 3, 3, "P")
    } else if (mood === "animado") {
      block(6, 13, 3, 3, "Y")
    } else if (mood === "emburrado") {
      block(18, 28, 9, 2, "W")
      block(37, 28, 9, 2, "W")
    }
    if (state !== "idle") dot(phase * 2 + 1, 1, "Y")
    var reduced = []
    var ratio = 64 / size
    for (var smallY = 0; smallY < size; smallY++) {
      var reducedLine = ""
      for (var smallX = 0; smallX < size; smallX++) {
        var counts = {}, chosen = ".", best = 0
        for (var oy = 0; oy < ratio; oy++) for (var ox = 0; ox < ratio; ox++) {
          var pixel = pixels[smallY * ratio + oy][smallX * ratio + ox]
          counts[pixel] = (counts[pixel] || 0) + 1
          if (counts[pixel] > best || counts[pixel] === best && chosen === "." && pixel !== ".") {
            chosen = pixel
            best = counts[pixel]
          }
        }
        reducedLine += chosen
      }
      reduced.push(reducedLine)
    }
    if (size === 16) {
      var marks = {
        working: [[1, 2, "Y"]], attention: [[14, 2, "X"]],
        limit: [[1, 2, "X"], [14, 2, "X"]], done: [[14, 3, "Y"]],
        focus: [[14, 3, "V"]], sleep: [[14, 3, "P"]],
        petted: [[1, 3, "X"]], celebrate: [[1, 3, "Y"], [14, 3, "Y"]]
      }
      var markers = marks[state] || (mood === "animado" ? [[1, 3, "Y"]] : [])
      var smallPixels = reduced.map(function(row) { return row.split("") })
      markers.forEach(function(marker) {
        var x = marker[0] === 1 && phase % 2 ? 2 : marker[0] === 14 && phase % 2 ? 13 : marker[0]
        smallPixels[marker[1]][x] = marker[2]
      })
      return smallPixels.map(function(row) { return row.join("") })
    }
    return reduced
  }
  eye(23, 34); eye(41, 34)
  // Bochechas rosadas no carinho e comemoração
  if (state === "petted" || state === "celebrate") {
    var cheekW = phase % 2 ? 3 : 2
    block(14, 37, cheekW, 2, "R"); block(48 - cheekW + 2, 37, cheekW, 2, "R")
  }
  // Fones de ouvido no foco (encostados nas laterais da cabeça)
  if (state === "focus") {
    block(11, 28, 3, 10, "O"); block(12, 29, 2, 8, "V"); dot(12, 31, "Y")
    block(50, 28, 3, 10, "O"); block(50, 29, 2, 8, "V"); dot(51, 31, "Y")
  }
  // Movimento de corpo inteiro (petted preserva olhos/magic exatos)
  var catDx = state === "attention" ? [-1, 0, 1, 0][phase] : state === "limit" ? [-1, 1, -1, 1][phase] : 0
  var catDy = state === "working" || state === "done" ? [0, -1, 0, 0][phase] : state === "celebrate" ? [0, -2, -1, 0][phase] : 0
  if (catDx || catDy) pixels = shiftPixels(pixels, catDx, catDy, 0)
  if (state === "attention") {
    stampPattern(pixels, 54, [6, 5, 6, 4][phase], ART_BANG, { X: "X" }, false, 0)
    var catAtt = [[7, 13], [9, 10], [6, 11], [10, 14]][phase]
    drawSparkle(pixels, catAtt[0], catAtt[1], "X", "G", phase === 1 || phase === 3, true, 0)
  } else if (state === "limit") {
    var catLim = [[7, 9, 56, 10], [10, 7, 53, 12], [6, 11, 57, 8], [9, 8, 54, 13]][phase]
    drawSparkle(pixels, catLim[0], catLim[1], "X", "Y", phase % 2 === 0, true, 0)
    drawSparkle(pixels, catLim[2], catLim[3], "X", "Y", phase % 2 === 1, true, 0)
    block(17, 28, 9, 2, "X"); block(38, 28, 9, 2, "X")
  } else if (state === "working") {
    var workPos = [[9, 13, 54, 10], [12, 9, 51, 14], [7, 11, 56, 8], [11, 15, 53, 12]][phase]
    drawSparkle(pixels, workPos[0], workPos[1], "Y", "G", phase % 2 === 0, true, 0)
    drawSparkle(pixels, workPos[2], workPos[3], "V", "G", phase % 2 === 1, true, 0)
  } else if (state === "petted") {
    var magic = [[10, 17, 53, 8], [14, 9, 49, 15], [8, 12, 56, 10], [12, 6, 51, 17]][phase]
    drawSparkle(pixels, magic[0], magic[1], "Y", "G", true, false, 0)
    drawSparkle(pixels, magic[2], magic[3], "V", "G", true, false, 0)
  } else if (state === "celebrate") {
    var fire = [[8, 9, 55, 11], [12, 6, 51, 8], [6, 12, 57, 7], [10, 8, 53, 13]][phase]
    drawSparkle(pixels, fire[0], fire[1], "Y", "G", true, true, 0)
    drawSparkle(pixels, fire[2], fire[3], "V", "Y", true, true, 0)
    drawSparkle(pixels, 55 - phase * 2, 16 - phase, "A", "G", false, true, 0)
  } else if (state === "done") {
    var catDone = [[52, 9, 10, 13], [54, 7, 8, 11], [51, 10, 11, 14], [53, 8, 9, 10]][phase]
    drawSparkle(pixels, catDone[0], catDone[1], "Y", "G", phase % 2 === 0, true, 0)
    drawSparkle(pixels, catDone[2], catDone[3], "V", "G", phase % 2 === 1, true, 0)
  } else if (state === "focus") {
    stampPattern(pixels, 52 - (phase % 2), 9 - phase, ART_NOTE, { A: "V" }, true, 0)
    drawSparkle(pixels, 10, 12 - (phase % 2), "P", "G", false, true, 0)
  } else if (state === "sleep") {
    stampPattern(pixels, 51 + (phase % 2), 11 - phase * 2, ART_Z_BIG, { A: "P" }, true, 0)
    stampPattern(pixels, 46, 16 - phase, ART_Z_SMALL, { A: "G" }, true, 0)
  } else if (mood === "animado") {
    drawSparkle(pixels, 9, 13, "Y", "G", true, true, 0)
  } else if (mood === "emburrado") {
    block(18, 28, 9, 2, "W")
    block(37, 28, 9, 2, "W")
  }
  return pixels.map(function(row) { return row.join("") })
}

function upscalePet(rows, state, frame, character, blink, idlePose) {
  var pixels = Array.from({ length: 64 }, function() { return Array(64).fill(".") })
  for (var y = 0; y < 32; y++) for (var x = 0; x < 32; x++) {
    var center = rows[y].charAt(x)
    var top = y > 0 ? rows[y - 1].charAt(x) : center
    var left = x > 0 ? rows[y].charAt(x - 1) : center
    var right = x < 31 ? rows[y].charAt(x + 1) : center
    var bottom = y < 31 ? rows[y + 1].charAt(x) : center
    pixels[y * 2][x * 2] = top !== bottom && left !== right && left === top ? left : center
    pixels[y * 2][x * 2 + 1] = top !== bottom && left !== right && top === right ? right : center
    pixels[y * 2 + 1][x * 2] = top !== bottom && left !== right && left === bottom ? left : center
    pixels[y * 2 + 1][x * 2 + 1] = top !== bottom && left !== right && bottom === right ? right : center
  }
  if (state === "petted" && (character.id === "computer" || character.id === "dog" || character.id === "axolotl")) {
    var heartClearRows = character.id === "computer" ? 4 : character.id === "dog" ? 6 : 7
    for (var heartY = 0; heartY < heartClearRows; heartY++) for (var heartX = 26; heartX < 38; heartX++) pixels[heartY][heartX] = "."
    if (character.id === "axolotl") {
      var drops = [ [[26, 1], [35, 2]], [[25, 2], [32, 1], [39, 2]],
        [[27, 2], [36, 1]], [[24, 1], [33, 2], [40, 2]] ][((Number(frame) % 4) + 4) % 4]
      drops.forEach(function(drop) {
        var x = drop[0], y = drop[1]
        pixels[y][x + 2] = "Q"
        pixels[y + 1][x + 1] = "Q"; pixels[y + 1][x + 2] = "Q"
        for (var dropletRow = y + 2; dropletRow <= y + 3; dropletRow++)
          for (var dropletColumn = x; dropletColumn <= x + 2; dropletColumn++) pixels[dropletRow][dropletColumn] = "Q"
        pixels[y + 4][x + 1] = "Q"
      })
    }
  }
  for (var y = 1; y < 31; y++) for (var x = 1; x < 31; x++) {
    var color = rows[y].charAt(x)
    if (color !== "B" && color !== "F") continue
    if (rows[y - 1].charAt(x) === "O" || rows[y].charAt(x - 1) === "O")
      pixels[y * 2][x * 2] = color === "B" ? "H" : "G"
    if (rows[y + 1].charAt(x) === "O" || rows[y].charAt(x + 1) === "O")
      pixels[y * 2 + 1][x * 2 + 1] = color === "B" ? "S" : "D"
  }
  for (var y = 17; y < 39; y++) for (var x = 12; x < 52; x++) {
    if (pixels[y][x] === "B" && y < 21 && x < 44) pixels[y][x] = "H"
    else if (pixels[y][x] === "B" && y > 36 && x > 20) pixels[y][x] = "S"
  }
  if (character.id === "axolotl") {
    for (var foreheadY = 16; foreheadY < 22; foreheadY++) for (var foreheadX = 16; foreheadX < 48; foreheadX++)
      if (pixels[foreheadY][foreheadX] === "H") pixels[foreheadY][foreheadX] = "B"
  }
  if (character.id === "axolotl" || character.id === "cat" || character.id === "dog") {
    for (var side = 0; side < 2; side++) {
      var cheekX = side ? 47 : 17
      for (var cy = 31; cy <= 34; cy++) for (var cx = cheekX - 4; cx <= cheekX + 4; cx++) {
        var distance = Math.pow((cx - cheekX) / 4, 2) + Math.pow((cy - 32.5) / 2, 2)
        if (distance <= 1 && (pixels[cy][cx] === "B" || pixels[cy][cx] === "A" || pixels[cy][cx] === "H")) pixels[cy][cx] = "R"
      }
    }
  }
  if (character.id === "axolotl") {
    for (var gy = 6; gy < 37; gy++) for (var gx = 0; gx < 64; gx++) {
      if (gx > 15 && gx < 48 || pixels[gy][gx] !== "A") continue
      pixels[gy][gx] = gy < 18 ? "V" : gy > 27 ? "W" : "A"
    }
  }
  for (var ty = 13; ty < 60; ty++) for (var tx = 8; tx < 56; tx++) {
    if (pixels[ty][tx] !== "B") continue
    if ((character.id === "cat" && ty >= 40) || character.id === "dog") {
      if ((tx * 17 + ty * 29) % 47 === 0) pixels[ty][tx] = "T"
      else if ((tx * 23 + ty * 11) % 53 === 0) pixels[ty][tx] = "U"
    } else if (character.id === "robot" && tx > 17 && tx < 23 && ty > 38 && ty < 54) pixels[ty][tx] = "T"
    else if (character.id === "computer" && tx > 15 && tx < 49 && ty > 42 && ty < 45) pixels[ty][tx] = "U"
  }
  if (character.id === "cat" || character.id === "axolotl") {
    var eyeStarts = character.id === "cat" ? [12, 44] : [18, 38]
    eyeStarts.forEach(function(left) {
      var darkPixels = 0
      for (var ey = 24; ey < 32; ey++) for (var ex = left; ex < left + 8; ex++)
        if (pixels[ey][ex] === "E") darkPixels++
      if (darkPixels < 20) return
      for (var ey = 24; ey < 32; ey++) for (var ex = left; ex < left + 8; ex++) {
        if (pixels[ey][ex] === "E" || pixels[ey][ex] === "G") pixels[ey][ex] = "B"
        var dx = ex - left - 3.5, dy = ey - 27.5
        if (dx * dx + dy * dy <= 14)
          pixels[ey][ex] = character.id === "cat" && dx * dx + dy * dy > 5 ? "I" : "E"
      }
      pixels[25][left + 2] = "G"
      pixels[26][left + 2] = "G"
    })
  } else character.eyes.forEach(function(point) {
    var eyeX = point[0] * 4 + 1, eyeY = point[1] * 4 + 1
    if (pixels[eyeY][eyeX] === "E") pixels[eyeY][eyeX] = "G"
  })
  if (character.id === "cat") {
    for (var muzzleY = 33; muzzleY < 41; muzzleY++) for (var muzzleX = 23; muzzleX < 41; muzzleX++) {
      var mx = (muzzleX - 31.5) / 9, my = (muzzleY - 36.5) / 4
      if (mx * mx + my * my <= 1 && "BHSTU".indexOf(pixels[muzzleY][muzzleX]) >= 0) pixels[muzzleY][muzzleX] = "F"
    }
    for (var hatY = 2; hatY < 12; hatY++) {
      var hatLeft = hatY < 5 ? 23 : hatY < 9 ? 20 : 17
      var hatRight = hatY < 5 ? 41 : hatY < 9 ? 44 : 47
      for (var hatX = hatLeft; hatX <= hatRight; hatX++) pixels[hatY][hatX] = hatY >= 9 ? "Y" : hatX < hatLeft + 3 ? "J" : "K"
    }
    for (var brimY = 11; brimY < 15; brimY++) for (var brimX = 5 + (brimY - 11) * 2; brimX < 59 - (brimY - 11) * 2; brimX++)
      pixels[brimY][brimX] = brimY === 14 ? "J" : "K"
    for (var feather = 0; feather < 11; feather++) {
      var featherX = 46 + feather, featherY = 10 - Math.floor(feather * 0.8)
      pixels[featherY][featherX] = "Y"
      pixels[featherY][featherX + 1] = "G"
    }
    for (var bootY = 55; bootY < 62; bootY++) for (var bootX = 13; bootX < 52; bootX++) {
      if (bootX > 28 && bootX < 36) continue
      if ("BHSTU".indexOf(pixels[bootY][bootX]) >= 0)
        pixels[bootY][bootX] = bootY === 55 ? "Y" : bootY === 56 ? "J" : "K"
    }
    for (var beltX = 23; beltX < 41; beltX++) if (pixels[49][beltX] !== ".") pixels[49][beltX] = beltX >= 30 && beltX <= 34 ? "Y" : "K"
  }
  var step = ((Number(frame || 0) % 4) + 4) % 4
  var pose = ((Number(idlePose || 0) % 4) + 4) % 4
  var isEyePet = character.id === "computer" || character.id === "robot" || character.id === "dog" || character.id === "axolotl"
  if (isEyePet && (state === "working" || state === "idle")) {
    var eyeTop = character.id === "axolotl" ? 24 : 22
    var eyeBottom = character.id === "axolotl" ? 31 : 29
    var faceFill = character.id === "computer" || character.id === "robot" ? "F" : "B"
    if (blink) {
      var lidY = character.id === "axolotl" ? 28 : 26
      ;[[18, 25], [38, 45]].forEach(function(span) {
        for (var ey = eyeTop; ey <= eyeBottom; ey++) for (var ex = span[0]; ex <= span[1]; ex++)
          if (pixels[ey][ex] === "E" || pixels[ey][ex] === "G" || pixels[ey][ex] === "H") pixels[ey][ex] = faceFill
        for (var ex = span[0] + 1; ex <= span[1] - 1; ex++) {
          pixels[lidY][ex] = "E"
          if (ex > span[0] + 1 && ex < span[1] - 1) pixels[lidY + 1][ex] = "E"
        }
      })
    } else {
      var lookDx = state === "working" ? [-1, 0, 1, 0][step] : [0, -1, 0, 1][pose]
      if (lookDx) {
        ;[18, 38].forEach(function(left) {
          if (character.id === "axolotl") {
            if (pixels[25][left + 2] === "G" && pixels[25][left + 2 + lookDx] === "E") {
              pixels[25][left + 2] = "E"; pixels[26][left + 2] = "E"
              pixels[25][left + 2 + lookDx] = "G"; pixels[26][left + 2 + lookDx] = "G"
            }
          } else {
            var gx = left + 3, gy = 25
            if (pixels[gy][gx] === "G" && pixels[gy][gx + lookDx] === "E") {
              pixels[gy][gx] = "E"
              pixels[gy][gx + lookDx] = "G"
            }
          }
        })
      }
    }
  }
  if (character.id === "dog" && (state === "working" || state === "petted" || state === "celebrate" || state === "done" || state === "attention" || state === "idle" && pose === 2)) {
    var dogTail = state === "idle" ? 1 : step
    if (dogTail > 0) {
      for (var ty = 44; ty <= 55; ty++) for (var tx = 50; tx <= 62; tx++) pixels[ty][tx] = "."
      var dogCurves = {
        1: [50, 55, 55, 51, 59, 45],
        2: [50, 55, 56, 52, 61, 48],
        3: [50, 55, 55, 53, 59, 50]
      }[dogTail]
      drawCapsule(pixels, dogCurves[0], dogCurves[1], dogCurves[2], dogCurves[3], 2.2, "O")
      drawCapsule(pixels, dogCurves[2], dogCurves[3], dogCurves[4], dogCurves[5], 2.0, "O")
      drawCapsule(pixels, dogCurves[0], dogCurves[1], dogCurves[2], dogCurves[3], 1.2, "B")
      drawCapsule(pixels, dogCurves[2], dogCurves[3], dogCurves[4], dogCurves[5], 1.1, "H")
    }
  }
  if (character.id === "axolotl" && (state === "working" || state === "petted" || state === "celebrate" || state === "focus" || state === "done" || state === "idle" && pose === 2)) {
    var gillPhase = state === "idle" ? 1 : step
    for (var gy = 4; gy <= 35; gy++) for (var gx = 0; gx < 64; gx++) {
      if (gx > 14 && gx < 49) continue
      var gp = pixels[gy][gx]
      if (gp !== "A" && gp !== "V" && gp !== "W") continue
      var band = (Math.floor(gy / 6) + gillPhase) % 3
      pixels[gy][gx] = band === 0 ? "V" : band === 1 ? "A" : "W"
    }
  }
  if (character.id === "computer") {
    if (state === "working") {
      var barX = 18 + step * 6
      for (var cx = barX; cx < barX + 5; cx++) if (pixels[35][cx] === "F") pixels[35][cx] = "A"
      if (pixels[35][barX + 5] === "F") pixels[35][barX + 5] = "G"
      for (var lx = 34; lx <= 42; lx++) if (pixels[45][lx] === "A" || pixels[45][lx] === "G") pixels[45][lx] = (lx + step) % 2 ? "G" : "A"
    } else if (state === "focus") {
      var bars = [[2, 4, 3, 2], [4, 2, 4, 3], [3, 4, 2, 4], [2, 3, 4, 2]][step]
      for (var bi = 0; bi < 4; bi++) for (var bh = 0; bh < bars[bi]; bh++) {
        var bx = 24 + bi * 5, by = 36 - bh
        if (pixels[by][bx] === "F") pixels[by][bx] = bh === bars[bi] - 1 ? "G" : "A"
        if (pixels[by][bx + 1] === "F") pixels[by][bx + 1] = bh === bars[bi] - 1 ? "G" : "A"
      }
    } else if (state === "sleep") {
      var ledColor = ["A", "G", "D", "A"][step]
      for (var slx = 34; slx <= 42; slx++) if (pixels[45][slx] === "A" || pixels[45][slx] === "G") pixels[45][slx] = ledColor
      var scx = 24 + step * 4
      if (pixels[35][scx] === "F") pixels[35][scx] = "G"
      if (pixels[35][scx + 1] === "F") pixels[35][scx + 1] = "G"
    } else if (state === "done") {
      for (var dlx = 34; dlx <= 42; dlx++) if (pixels[45][dlx] === "A" || pixels[45][dlx] === "G") pixels[45][dlx] = (dlx + step) % 2 ? "I" : "G"
      drawSparkle(pixels, 57 + (step % 2), 3 - (step === 1 ? 1 : 0), "I", "G", step % 2 === 0, true, 0)
      drawSparkle(pixels, 5 + (step % 2), 4 + (step >= 2 ? 1 : 0), "A", "G", false, true, 0)
    } else if (state === "idle" && (pose === 1 || pose === 3)) {
      if (pixels[35][44] === "F") pixels[35][44] = "A"
      if (pixels[35][45] === "F") pixels[35][45] = "A"
    } else if (state === "petted") {
      for (var plx = 34; plx <= 42; plx++) if (pixels[45][plx] === "A" || pixels[45][plx] === "G") pixels[45][plx] = (plx + step) % 2 ? "I" : "G"
    }
  }
  if (character.id === "robot") {
    for (var antennaY = 0; antennaY < 8; antennaY++) for (var antennaX = 25; antennaX < 40; antennaX++) pixels[antennaY][antennaX] = "."
    var antennaColor = state === "attention" || state === "limit" ? "X"
      : state === "celebrate" || state === "petted" ? (step % 2 ? "I" : "G")
      : state === "working" ? ["A", "G", "I", "G"][step]
      : state === "idle" && pose === 2 ? "G" : "A"
    for (var antennaRow = 3; antennaRow <= 6; antennaRow++) {
      var halfWidth = [2, 4, 5, 4][antennaRow - 3]
      for (var antennaColumn = 32 - halfWidth; antennaColumn <= 32 + halfWidth; antennaColumn++)
        pixels[antennaRow][antennaColumn] = antennaRow === 3 || antennaColumn === 32 - halfWidth || antennaColumn === 32 + halfWidth ? "O" : antennaColor
    }
    for (var stemY = 7; stemY <= 9; stemY++) for (var stemX = 30; stemX <= 34; stemX++)
      pixels[stemY][stemX] = stemX === 30 || stemX === 34 ? "O" : "B"
    if (state === "working") {
      var wave = step % 2
      stampPattern(pixels, 21 - wave * 2, 3, [".A", "A.", ".A"], { A: wave ? "G" : "A" }, true, 0)
      stampPattern(pixels, 41 + wave * 2, 3, ["A.", ".A", "A."], { A: wave ? "G" : "A" }, true, 0)
    }
  }
  var dx = state === "attention" ? [-1, 0, 1, 0][step] : state === "limit" ? [-1, 1, -1, 1][step] : 0
  var dy = state === "working" || state === "celebrate" ? [0, -1, 0, 1][step]
    : state === "petted" && character.id === "robot" ? [0, -1, 0, 0][step] : 0
  if (dx || dy) pixels = shiftPixels(pixels, dx, dy, 0)
  if (state === "working") {
    if (character.id === "axolotl") {
      var bub = [[2, 3, 59, 1], [1, 1, 58, 3], [3, 2, 60, 2], [2, 1, 59, 4]][step]
      stampPattern(pixels, bub[0], bub[1], ART_BUBBLE, { Q: "Q", G: "G" }, true, 0)
      stampPattern(pixels, bub[2], bub[3], ART_BUBBLE, { Q: "Q", G: "G" }, true, 0)
    } else {
      var workSpark = [[54, 9, 8, 12], [56, 6, 6, 9], [52, 8, 9, 13], [55, 11, 7, 7]][step]
      drawSparkle(pixels, workSpark[0], workSpark[1], "A", "G", step % 2 === 0, true, 0)
      drawSparkle(pixels, workSpark[2], workSpark[3], "I", "G", step % 2 === 1, true, 0)
    }
  } else if (state === "attention") {
    stampPattern(pixels, 55, [5, 4, 5, 3][step], ART_BANG, { X: "X" }, true, 0)
    var attPos = [[6, 9], [9, 7], [7, 11], [10, 8]][step]
    drawSparkle(pixels, attPos[0], attPos[1], "X", "G", step === 1 || step === 3, true, 0)
  } else if (state === "limit") {
    var limPos = [[6, 6, 57, 7], [9, 5, 54, 9], [5, 8, 58, 5], [8, 6, 55, 10]][step]
    drawSparkle(pixels, limPos[0], limPos[1], "X", "I", step % 2 === 0, true, 0)
    drawSparkle(pixels, limPos[2], limPos[3], "X", "I", step % 2 === 1, true, 0)
  } else if (state === "focus") {
    var noteX = character.id === "computer" ? 57 - (step % 2) : 53 - (step % 2)
    var noteY = character.id === "computer" ? 4 - step : 9 - step
    stampPattern(pixels, noteX, noteY, ART_NOTE, { A: "A" }, true, 0)
    drawSparkle(pixels, character.id === "computer" ? 4 + (step % 2) : 7 + step, character.id === "computer" ? 4 - (step >= 2 ? 1 : 0) : 10 - (step % 2), "A", "G", false, true, 0)
  } else if (state === "sleep") {
    var zX = character.id === "computer" ? 56 + (step % 2) : 52 + (step % 2)
    var zY = character.id === "computer" ? 4 - step : 10 - step * 2
    stampPattern(pixels, zX, zY, ART_Z_BIG, { A: "Z" }, true, 0)
    stampPattern(pixels, character.id === "computer" ? 4 + (step % 2) : 47, character.id === "computer" ? 5 - (step >= 2 ? 1 : 0) : 15 - step, ART_Z_SMALL, { A: "G" }, true, 0)
  } else if (state === "petted") {
    var petColor = character.id === "axolotl" ? "Q" : "A"
    var petPos = [[7, 10, 56, 8], [10, 7, 53, 12], [6, 8, 57, 10], [9, 12, 54, 6]][step]
    drawSparkle(pixels, petPos[0], petPos[1], petColor, "G", step % 2 === 0, true, 0)
    drawSparkle(pixels, petPos[2], petPos[3], character.id === "robot" ? "I" : petColor, "G", step % 2 === 1, true, 0)
  } else if (state === "celebrate") {
    var celPos = [[6, 8, 57, 7], [10, 5, 53, 10], [5, 11, 58, 6], [8, 6, 55, 12]][step]
    drawSparkle(pixels, celPos[0], celPos[1], "I", "G", true, true, 0)
    drawSparkle(pixels, celPos[2], celPos[3], "X", "I", true, true, 0)
    drawSparkle(pixels, 55 - step * 2, 16 - step, "A", "G", false, true, 0)
  } else if (state === "done") {
    var donePos = [[54, 8, 8, 10], [56, 6, 6, 8], [53, 9, 9, 11], [55, 7, 7, 9]][step]
    drawSparkle(pixels, donePos[0], donePos[1], "A", "G", step % 2 === 0, true, 0)
    drawSparkle(pixels, donePos[2], donePos[3], "I", "G", step % 2 === 1, true, 0)
  }
  return pixels.map(function(row) { return row.join("") })
}

function highResPet(rows, id, state, blink) {
  var pixels = Array.from({ length: 192 }, function() { return Array(192).fill(".") })
  var inset = ["computer", "robot", "axolotl", "cat", "dog"].indexOf(id) >= 0 ? 12 : 0
  var span = 192 - inset * 2
  for (var sy = 0; sy < 64; sy++) {
    var top = inset + Math.round(sy * span / 64), bottom = inset + Math.round((sy + 1) * span / 64)
    for (var sx = 0; sx < 64; sx++) {
      var color = rows[sy].charAt(sx)
      if (color === ".") continue
      var left = inset + Math.round(sx * span / 64), right = inset + Math.round((sx + 1) * span / 64)
      for (var y = top; y < bottom; y++) for (var x = left; x < right; x++) pixels[y][x] = color
    }
  }
  for (var y = 20; y < 180; y++) for (var x = 12; x < 180; x++) {
    var light = Math.pow((x - 76) / 53, 2) + Math.pow((y - 70) / 42, 2)
    var shade = Math.pow((x - 123) / 59, 2) + Math.pow((y - 140) / 46, 2)
    if (pixels[y][x] === "B") {
      if (light < 1) pixels[y][x] = "M"
      else if (shade < 1) pixels[y][x] = "l"
    } else if (pixels[y][x] === "F") {
      if (light < 0.75) pixels[y][x] = "m"
      else if (shade < 0.85) pixels[y][x] = "n"
    }
  }
  if (state === "idle" && !blink) {
    var eyeMarks = {
      computer: [[70, 78], [121, 80]], cat: [[70, 99], [124, 99]],
      robot: [[70, 85], [121, 85]], dog: [[67, 88], [126, 88]],
      axolotl: [[68, 80], [121, 80]], owl: [[70, 69], [124, 69]],
      dragon: [[66, 65], [105, 65]]
    }[id] || []
    eyeMarks.forEach(function(point) {
      for (var yy = 0; yy < 3; yy++) for (var xx = 0; xx < 3; xx++)
        if (pixels[point[1] + yy][point[0] + xx] !== ".") pixels[point[1] + yy][point[0] + xx] = "G"
    })
  }
  if (id === "axolotl") {
    for (var gy = 40; gy < 88; gy++) for (var gx = 12; gx < 180; gx++) {
      if (gx >= 48 && gx <= 144) continue
      if ("AVW".indexOf(pixels[gy][gx]) >= 0 && (gx + gy * 2) % 9 < 2) pixels[gy][gx] = "L"
    }
    if (state === "idle" && !blink) {
      for (var freckle = 0; freckle < 3; freckle++) {
        pixels[97 + freckle][54 + freckle] = "L"
        pixels[97 + freckle][138 - freckle] = "L"
      }
    }
  } else if (id === "cat" || id === "dog") {
    for (var fy = 52; fy < 151; fy++) for (var fx = 30; fx < 162; fx++)
      if ((pixels[fy][fx] === "M" || pixels[fy][fx] === "l") && (fx * 7 + fy * 3) % 31 === 0) pixels[fy][fx] = "B"
  } else if (id === "owl" || id === "dragon") {
    for (var wy = 70; wy < 155; wy++) for (var wx = 20; wx < 172; wx++)
      if (pixels[wy][wx] === "M" && (wx * 3 + wy * 5) % 23 < 2) pixels[wy][wx] = "B"
  }
  return pixels.map(function(row) { return row.join("") })
}

function owlRows(state, frame, mood, size, blink, item, idlePose) {
  var phase = ((Number(frame || 0) % 4) + 4) % 4
  var pose = ((Number(idlePose || 0) % 4) + 4) % 4
  var pixels = item.art64.map(function(row) { return row.split("") })
  function dot(x, y, color) { if (x > 0 && x < 63 && y > 3 && y < 60) pixels[y][x] = color }
  function block(x, y, width, height, color) {
    for (var yy = y; yy < y + height; yy++) for (var xx = x; xx < x + width; xx++) dot(xx, yy, color)
  }
  function closeEye(cx, happy) {
    block(cx - 4, 20, 9, 7, "T")
    if (happy) {
      for (var x = cx - 4; x <= cx + 4; x++) {
        var arch = Math.abs(x - cx) < 2 ? -2 : Math.abs(x - cx) < 4 ? -1 : 0
        dot(x, 24 + arch, "S"); dot(x, 25 + arch, "E")
      }
    } else {
      block(cx - 4, 23, 9, 2, "S")
      dot(cx - 4, 22, "S"); dot(cx + 4, 22, "S")
    }
  }
  if (blink || state === "sleep" || state === "focus" || mood === "cansado" && state === "idle") {
    closeEye(22, false); closeEye(41, false)
  } else if (state === "done" || state === "petted" && phase === 2) {
    closeEye(22, true); closeEye(41, true)
  } else if (state === "petted" && (phase === 1 || phase === 3)) {
    ;[22, 41].forEach(function(pcx) {
      block(pcx - 4, 20, 9, 2, "T")
      block(pcx - 4, 22, 9, 1, "S")
    })
  } else {
    var owlLook = state === "working" ? [-1, 0, 1, 0][phase] : state === "idle" && mood !== "cansado" ? [0, -1, 0, 1][pose] : 0
    if (owlLook) {
      // Move apenas o brilho branco dentro da pupila escura, sem deformar o olho
      pixels[21][23] = "C"; pixels[21][24] = "C"; pixels[22][24] = "C"
      pixels[21][41] = "C"; pixels[21][42] = "C"; pixels[22][41] = "C"
      if (owlLook < 0) {
        pixels[21][21] = "G"; pixels[21][22] = "G"; pixels[22][21] = "G"
        pixels[21][39] = "G"; pixels[21][40] = "G"; pixels[22][39] = "G"
      } else {
        pixels[22][24] = "G"; pixels[22][25] = "G"; pixels[23][24] = "G"
        pixels[22][42] = "G"; pixels[22][43] = "G"; pixels[23][42] = "G"
      }
    }
  }
  if (state === "focus") {
    block(10, 21, 3, 10, "K"); block(11, 22, 2, 8, "W"); dot(11, 24, "Y")
    block(51, 21, 3, 10, "K"); block(51, 22, 2, 8, "W"); dot(52, 24, "Y")
  }
  // Abre as asas com pivô no ombro e preenche a junção com sombra das penas (sem rasgos)
  var wingOut = state === "working" ? [0, 1, 2, 1][phase]
    : state === "celebrate" ? [0, 2, 2, 1][phase]
    : state === "done" || state === "petted" ? [0, 1, 2, 1][phase]
    : state === "idle" && pose === 2 ? 1 : 0
  if (wingOut) {
    var profile = wingOut === 2
      ? [0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 0]
      : [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
    for (var wi = 0; wi < profile.length; wi++) {
      var wy = 35 + wi, lift = profile[wi]
      if (!lift) continue
      var row = pixels[wy].slice()
      for (var lx = 6; lx <= 17; lx++) {
        if (row[lx] !== "." && lx - lift > 1) pixels[wy][lx - lift] = row[lx]
      }
      for (var lf = 0; lf < lift; lf++) pixels[wy][17 - lf] = lf === 0 ? "S" : "B"
      for (var rx = 57; rx >= 46; rx--) {
        if (row[rx] !== "." && rx + lift < 62) pixels[wy][rx + lift] = row[rx]
      }
      for (var rf = 0; rf < lift; rf++) pixels[wy][46 + rf] = rf === 0 ? "S" : "B"
    }
  }
  var owlDx = state === "attention" ? [-1, 0, 1, 0][phase]
    : state === "limit" ? [-1, 1, -1, 1][phase]
    : state === "petted" ? [0, -1, 0, 1][phase]
    : state === "celebrate" ? [0, -1, 1, 0][phase] : 0
  var owlDy = state === "working" || state === "done" ? [0, -1, 0, 0][phase]
    : state === "celebrate" ? [0, -1, -1, 0][phase]
    : state === "sleep" ? [0, 0, 1, 0][phase] : 0
  if (owlDx || owlDy) pixels = shiftPixels(pixels, owlDx, owlDy, 4)
  if (state === "working") {
    var owlWork = [[7, 11, 56, 9], [10, 8, 53, 13], [6, 9, 57, 11], [9, 13, 54, 8]][phase]
    drawSparkle(pixels, owlWork[0], owlWork[1], "Y", "G", phase % 2 === 0, true, 4)
    drawSparkle(pixels, owlWork[2], owlWork[3], "P", "G", phase % 2 === 1, true, 4)
  } else if (state === "attention") {
    stampPattern(pixels, 54, [6, 5, 6, 4][phase], ART_BANG, { X: "R" }, true, 4)
    var owlAtt = [[7, 10], [10, 8], [8, 12], [11, 9]][phase]
    drawSparkle(pixels, owlAtt[0], owlAtt[1], "I", "G", phase === 1 || phase === 3, true, 4)
  } else if (state === "limit") {
    var owlLim = [[7, 8, 56, 9], [10, 7, 53, 11], [6, 10, 57, 7], [9, 8, 54, 12]][phase]
    drawSparkle(pixels, owlLim[0], owlLim[1], "R", "I", phase % 2 === 0, true, 4)
    drawSparkle(pixels, owlLim[2], owlLim[3], "R", "I", phase % 2 === 1, true, 4)
    block(18, 18, 7, 2, "S"); block(40, 18, 7, 2, "S")
  } else if (state === "done") {
    var owlDone = [[31, 6, 54, 10], [32, 5, 56, 8], [30, 6, 53, 11], [32, 6, 55, 9]][phase]
    drawSparkle(pixels, owlDone[0], owlDone[1], "Y", "G", phase % 2 === 0, true, 4)
    drawSparkle(pixels, owlDone[2], owlDone[3], "P", "G", phase % 2 === 1, true, 4)
  } else if (state === "focus") {
    stampPattern(pixels, 53 - (phase % 2), 10 - phase, ART_NOTE, { A: "P" }, true, 4)
    drawSparkle(pixels, 9, 11 - (phase % 2), "W", "G", false, true, 4)
  } else if (state === "sleep") {
    stampPattern(pixels, 51 + (phase % 2), 11 - phase * 2, ART_Z_BIG, { A: "P" }, true, 4)
    stampPattern(pixels, 47, 16 - phase, ART_Z_SMALL, { A: "G" }, true, 4)
  } else if (state === "petted") {
    stampPattern(pixels, 28, 4 + (phase % 2), ART_HEART, { A: "R", G: "Y" }, true, 4)
    drawSparkle(pixels, 8 + phase, 11 - (phase % 2), "Y", "G", false, true, 4)
    drawSparkle(pixels, 55 - phase, 10 + (phase % 2), "P", "G", false, true, 4)
  } else if (state === "celebrate") {
    var owlCel = [[7, 9, 56, 8], [10, 6, 53, 11], [6, 12, 57, 7], [9, 7, 54, 12]][phase]
    drawSparkle(pixels, owlCel[0], owlCel[1], "I", "G", true, true, 4)
    drawSparkle(pixels, owlCel[2], owlCel[3], "R", "Y", true, true, 4)
    drawSparkle(pixels, 31 + (phase % 2), 6, "Y", "G", false, true, 4)
  }
  if (state === "idle" && mood && mood !== "normal") {
    if (mood === "animado") drawSparkle(pixels, 31, 6, "Y", "G", true, true, 4)
    else if (mood === "cansado") stampPattern(pixels, 29, 5, ART_Z_SMALL, { A: "P" }, true, 4)
    else if (mood === "emburrado") {
      block(30, 5, 3, 3, "R")
      block(18, 18, 7, 2, "S"); block(40, 18, 7, 2, "S")
    }
  }
  if (size === 64) return pixels.map(function(row) { return row.join("") })
  var colors = {
    working: ["Y", "W"], attention: ["R", "I"], done: ["P", "Y"],
    focus: ["W", "P"], sleep: ["P", "G"], limit: ["R", "C"],
    petted: ["Y", "P"], celebrate: ["I", "R"]
  }
  var ratio = 64 / size, reduced = []
  for (var y = 0; y < size; y++) {
    var line = ""
    for (var x = 0; x < size; x++) {
      var counts = {}, best = 0, chosen = "."
      for (var oy = 0; oy < ratio; oy++) for (var ox = 0; ox < ratio; ox++) {
        var color = pixels[y * ratio + oy][x * ratio + ox]
        counts[color] = (counts[color] || 0) + 1
        if (counts[color] > best || counts[color] === best && chosen === "." && color !== ".") {
          best = counts[color]; chosen = color
        }
      }
      line += chosen
    }
    reduced.push(line.split(""))
  }
  if (colors[state]) {
    var markerY = size === 16 ? 1 : 2
    var markerX = size === 16 ? 4 + phase : 10 + phase * 2
    reduced[markerY][markerX] = colors[state][0]
    reduced[markerY][size - 1 - markerX] = colors[state][1]
  }
  if (state === "idle" && mood && mood !== "normal") reduced[1][Math.floor(size / 2)] =
    mood === "animado" ? "Y" : mood === "cansado" ? "P" : "R"
  return reduced.map(function(row) { return row.join("") })
}

var ART_FLAME_A = [
  "..R..",
  ".RNR.",
  "RNYNR",
  "RYIYR",
  ".RNR."
]
var ART_FLAME_B = [
  "...R.",
  ".RRN.",
  "RNYNR",
  "RYGYR",
  ".RRR."
]

function dragonRows(state, frame, mood, size, blink, item, idlePose) {
  var phase = ((Number(frame || 0) % 4) + 4) % 4
  var pose = ((Number(idlePose || 0) % 4) + 4) % 4
  var pixels = item.art64.map(function(row) { return row.split("") })
  function dot(x, y, color) { if (x > 0 && x < 63 && y > 3 && y < 60) pixels[y][x] = color }
  function block(x, y, width, height, color) {
    for (var yy = y; yy < y + height; yy++) for (var xx = x; xx < x + width; xx++) dot(xx, yy, color)
  }
  function drawFlame(x, y, alt) {
    stampPattern(pixels, x, y, alt ? ART_FLAME_B : ART_FLAME_A, { R: "R", N: "N", Y: "Y", I: "I", G: "G" }, true, 4)
  }
  function closeEye(cx, happy) {
    block(cx - 2, 20, 5, 5, "B")
    if (happy) {
      for (var dx = -2; dx <= 2; dx++) {
        var arch = Math.abs(dx) === 0 ? -1 : Math.abs(dx) === 1 ? -1 : 0
        dot(cx + dx, 22 + arch, "O"); dot(cx + dx, 23 + arch, "S")
      }
    } else {
      block(cx - 2, 22, 5, 1, "O")
      dot(cx - 2, 21, "O"); dot(cx + 2, 21, "O")
    }
  }
  if (blink || state === "sleep" || state === "focus" || mood === "cansado" && state === "idle") {
    closeEye(22, false); closeEye(35, false)
  } else if (state === "done" || state === "petted" && phase === 2) {
    closeEye(22, true); closeEye(35, true)
  } else if (state === "petted" && (phase === 1 || phase === 3)) {
    ;[22, 35].forEach(function(pcx) {
      block(pcx - 2, 20, 5, 2, "B")
      block(pcx - 2, 22, 5, 1, "O")
    })
  } else {
    var look = state === "working" ? [-1, 0, 1, 0][phase] : state === "idle" && mood !== "cansado" ? [0, -1, 0, 1][pose] : 0
    if (look) {
      pixels[20][21] = "T"; pixels[21][21] = "C"
      pixels[20][34] = "T"; pixels[21][34] = "C"
      if (look < 0) {
        pixels[21][20] = "G"; pixels[22][20] = "G"
        pixels[21][33] = "G"; pixels[22][33] = "G"
      } else {
        pixels[21][23] = "G"; pixels[22][23] = "G"
        pixels[21][36] = "G"; pixels[22][36] = "G"
      }
    }
  }
  // Fone de ouvido no modo foco
  if (state === "focus") {
    block(17, 20, 3, 8, "K"); block(18, 21, 2, 6, "W"); dot(18, 23, "Y")
    block(38, 20, 3, 8, "K"); block(38, 21, 2, 6, "W"); dot(39, 23, "Y")
  }
  // Chama viva na cauda: oscila no idle, cresce no trabalho/carinho/comemoração/limite e diminui dormindo
  var flameStep = state === "idle" ? pose : phase
  var flameMode = state === "sleep" ? "low"
    : (state === "working" || state === "petted" || state === "celebrate" || state === "limit") ? "high" : "mid"
  for (var fy = 28; fy <= 43; fy++) for (var fx = 52; fx <= 61; fx++) {
    if ("RNYIG".indexOf(pixels[fy][fx]) >= 0) pixels[fy][fx] = "."
  }
  var sway = [0, 1, 0, -1][flameStep]
  var fcx = 56 + (flameMode === "low" ? 0 : sway)
  var fTop = flameMode === "low" ? 36 + (flameStep % 2) : flameMode === "high" ? 29 + (flameStep % 2) : 31 + (flameStep % 2)
  for (var y = fTop; y <= 43; y++) {
    var t = (y - fTop) / Math.max(1, 43 - fTop)
    var half = flameMode === "low" ? Math.round(Math.sin(t * Math.PI) * 2.1)
      : flameMode === "high" ? Math.round(Math.sin(t * Math.PI) * 3.8 + (t > 0.4 && t < 0.85 ? 0.5 : 0))
      : Math.round(Math.sin(t * Math.PI) * 3.2)
    var lean = Math.round((1 - t) * sway)
    for (var dx = -half; dx <= half; dx++) {
      var dist = half > 0 ? Math.abs(dx) / half : 0
      var col = y >= 40 && dist < 0.35 ? "G"
        : t > 0.55 && dist < 0.45 ? "I"
        : t > 0.35 && dist < 0.65 ? "Y"
        : t > 0.18 && dist < 0.85 ? "N" : "R"
      dot(fcx + dx + lean, y, col)
    }
  }
  if (flameMode === "high") {
    dot(fcx + sway, fTop - 2, flameStep % 2 === 0 ? "Y" : "N")
    dot(fcx - 2 + sway, fTop + 1, "R")
  }
  // Abre as asas a partir dos ombros e preenche a junção com membrana/sombra (sem rasgos)
  var wingOut = state === "working" ? [0, 1, 2, 1][phase]
    : state === "celebrate" ? [0, 2, 2, 1][phase]
    : state === "done" || state === "petted" ? [0, 1, 2, 1][phase]
    : state === "idle" && pose === 2 ? 1 : 0
  if (wingOut) {
    var profile = wingOut === 2
      ? [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 0]
      : [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
    for (var wi = 0; wi < profile.length; wi++) {
      var wy = 19 + wi, lift = profile[wi]
      if (!lift) continue
      var row = pixels[wy].slice()
      for (var lx = 4; lx <= 16; lx++) {
        if (row[lx] !== "." && lx - lift > 1) pixels[wy][lx - lift] = row[lx]
      }
      for (var lf = 0; lf < lift; lf++) {
        if (row[16] !== ".") pixels[wy][16 - lf] = wy < 23 ? "B" : (lf === 0 ? "K" : "W")
      }
      for (var rx = 51; rx >= 41; rx--) {
        if (row[rx] !== "." && rx + lift < 53) pixels[wy][rx + lift] = row[rx]
      }
      for (var rf = 0; rf < lift; rf++) {
        if (row[41] !== ".") pixels[wy][41 + rf] = wy < 23 ? "B" : (rf === 0 ? "K" : "W")
      }
    }
  }
  // Cuspindo fogo no carinho: boca aberta em brasa e jato de chamas saindo para a esquerda
  if (state === "petted") {
    block(25, 27, 8, 4, "S")
    block(26, 28, 6, 2, "N")
    block(27, 28, 4, 2, "Y")
    dot(28, 29, "G"); dot(29, 29, "G")
    dot(25, 27, "G"); dot(32, 27, "G")
    var reach = [12, 16, 19, 15][phase]
    for (var step = 0; step <= reach; step++) {
      var p = step / Math.max(1, reach)
      var bx = 26 - step
      var by = 29 + Math.round(Math.sin(p * Math.PI * 1.4 + phase) * 1.3) - Math.round(p * 2.2)
      var swell = p < 0.72 ? (1.0 + p * 3.8) : Math.max(0.6, (1 - p) / 0.28 * 3.4)
      var rad = Math.round(swell)
      for (var dy = -rad; dy <= rad; dy++) for (var dx = -1; dx <= 1; dx++) {
        var rDist = rad > 0 ? Math.abs(dy) / rad : 0
        if (rDist > 1) continue
        var fcol = p < 0.22 && rDist < 0.45 ? "G"
          : rDist < 0.35 && p < 0.78 ? "I"
          : rDist < 0.62 && p < 0.88 ? "Y"
          : rDist < 0.85 ? "N" : "R"
        dot(bx + dx, by + dy, fcol)
      }
    }
    var tipX = 26 - reach
    dot(tipX - 2, 26 + (phase % 2), "R"); dot(tipX - 1, 26 + (phase % 2), "N")
    dot(tipX - 3, 28 - (phase % 2), "R")
    dot(tipX - 1, 30 - (phase % 2), "Y")
  }
  var dxShift = state === "attention" ? [-1, 0, 1, 0][phase]
    : state === "limit" ? [-1, 1, -1, 1][phase]
    : state === "petted" ? [0, -1, 0, 1][phase]
    : state === "celebrate" ? [0, -1, 1, 0][phase] : 0
  var dyShift = state === "working" || state === "done" ? [0, -1, 0, 0][phase]
    : state === "celebrate" ? [0, -1, -1, 0][phase]
    : state === "sleep" ? [0, 0, 1, 0][phase] : 0
  if (dxShift || dyShift) pixels = shiftPixels(pixels, dxShift, dyShift, 4)
  if (state === "working") {
    var workPos = [[5, 8, 51, 7], [7, 6, 48, 10], [4, 7, 52, 9], [6, 10, 49, 6]][phase]
    drawFlame(workPos[0], workPos[1], phase % 2 === 0)
    drawFlame(workPos[2], workPos[3], phase % 2 === 1)
  } else if (state === "attention") {
    stampPattern(pixels, 54, [6, 5, 6, 4][phase], ART_BANG, { X: "R" }, true, 4)
    var attPos = [[5, 8], [7, 6], [6, 10], [8, 7]][phase]
    drawFlame(attPos[0], attPos[1], phase % 2 === 1)
  } else if (state === "limit") {
    var limPos = [[5, 7, 51, 8], [7, 6, 48, 10], [4, 9, 52, 6], [6, 7, 49, 10]][phase]
    drawFlame(limPos[0], limPos[1], phase % 2 === 0)
    drawFlame(limPos[2], limPos[3], phase % 2 === 1)
    block(20, 19, 5, 2, "O"); block(33, 19, 5, 2, "O")
  } else if (state === "done") {
    var donePos = [[26, 4, 50, 8], [27, 4, 52, 6], [25, 4, 49, 9], [27, 5, 51, 7]][phase]
    drawFlame(donePos[0], donePos[1], phase % 2 === 0)
    drawFlame(donePos[2], donePos[3], phase % 2 === 1)
  } else if (state === "focus") {
    stampPattern(pixels, 52 - (phase % 2), 9 - phase, ART_NOTE, { A: "P" }, true, 4)
    drawFlame(6, 9 - (phase % 2), phase % 2 === 0)
  } else if (state === "sleep") {
    stampPattern(pixels, 50 + (phase % 2), 11 - phase * 2, ART_Z_BIG, { A: "P" }, true, 4)
    stampPattern(pixels, 46, 16 - phase, ART_Z_SMALL, { A: "G" }, true, 4)
  } else if (state === "petted") {
    drawFlame(26, 4 + (phase % 2), phase % 2 === 0)
    drawFlame(5 + (phase % 2), 8 - (phase % 2), phase % 2 === 1)
    drawFlame(51 - (phase % 2), 7 + (phase % 2), phase % 2 === 0)
  } else if (state === "celebrate") {
    var celPos = [[5, 7, 51, 7], [7, 5, 48, 9], [4, 10, 52, 6], [6, 6, 49, 10]][phase]
    drawFlame(celPos[0], celPos[1], phase % 2 === 0)
    drawFlame(celPos[2], celPos[3], phase % 2 === 1)
    drawFlame(26 + (phase % 2), 4, phase % 2 === 0)
  }
  if (state === "idle" && mood && mood !== "normal") {
    if (mood === "animado") drawFlame(26, 4, pose % 2 === 0)
    else if (mood === "cansado") stampPattern(pixels, 26, 5, ART_Z_SMALL, { A: "P" }, true, 4)
    else if (mood === "emburrado") {
      block(27, 5, 3, 3, "R")
      block(20, 19, 5, 2, "O"); block(33, 19, 5, 2, "O")
    }
  }
  if (size === 64) return pixels.map(function(row) { return row.join("") })
  var colors = {
    working: ["Y", "N"], attention: ["R", "Y"], done: ["P", "Y"],
    focus: ["V", "P"], sleep: ["P", "G"], limit: ["R", "O"],
    petted: ["R", "Y"], celebrate: ["Y", "R"]
  }
  var ratio = 64 / size, reduced = []
  for (var y = 0; y < size; y++) {
    var line = ""
    for (var x = 0; x < size; x++) {
      var counts = {}, best = 0, chosen = "."
      for (var oy = 0; oy < ratio; oy++) for (var ox = 0; ox < ratio; ox++) {
        var color = pixels[y * ratio + oy][x * ratio + ox]
        counts[color] = (counts[color] || 0) + 1
        if (counts[color] > best || counts[color] === best && chosen === "." && color !== ".") {
          best = counts[color]; chosen = color
        }
      }
      line += chosen
    }
    reduced.push(line.split(""))
  }
  if (colors[state]) {
    var markerY = size === 16 ? 1 : 2
    var markerX = size === 16 ? 4 + phase : 10 + phase * 2
    reduced[markerY][markerX] = colors[state][0]
    reduced[markerY][size - 1 - markerX] = colors[state][1]
  }
  if (state === "idle" && mood && mood !== "normal") reduced[1][Math.floor(size / 2)] =
    mood === "animado" ? "Y" : mood === "cansado" ? "P" : "R"
  return reduced.map(function(row) { return row.join("") })
}

function petRows(state, frame, character, detailed, mood, blink, idlePose) {
  var item = characterDefinition(character)
  if (!item) {
    var size = detailed === 192 ? 192 : detailed === 64 ? 64 : detailed ? 32 : 16
    return Array.from({ length: size }, function() { return ".".repeat(size) })
  }
  var size = detailed === 192 ? 64 : detailed === 64 ? 64 : detailed ? 32 : 16
  if (item.style === "wizard-cat") {
    var wizard = wizardCatRows(state, frame, mood, size, blink, idlePose)
    return detailed === 192 ? highResPet(wizard, item.id, state, blink) : wizard
  }
  if (item.style === "owl-pixel") {
    var owl = owlRows(state, frame, mood, size, blink, item, idlePose)
    return detailed === 192 ? highResPet(owl, item.id, state, blink) : owl
  }
  if (item.style === "dragon-pixel") {
    var dragon = dragonRows(state, frame, mood, size, blink, item, idlePose)
    return detailed === 192 ? highResPet(dragon, item.id, state, blink) : dragon
  }
  var phase = Number(frame) % item.frames || 0
  var rows = item.base.slice()
  function pixel(x, y, value) { rows[y] = rows[y].slice(0, x) + value + rows[y].slice(x + 1) }
  var override = item.overlays.some(function(overlay) { return matchesWhen(overlay.when, state, phase, item.frames) })
  if (!override) {
    var eye = state === "limit" && phase === 0 ? "X" : state === "sleep" || state === "focus" ? item.face : "E"
    item.eyes.forEach(function(point) {
      pixel(point[0], point[1], eye)
      if (point[1] + 1 < 16) pixel(point[0], point[1] + 1, state === "done" ? item.face : state === "focus" ? "C" : eye)
    })
    if (state === "attention") item.mouth.forEach(function(point) { pixel(point[0], point[1], "X") })
    if (state === "working") {
      var work = item.work[phase % 2]
      pixel(work[0], work[1], "A")
    }
    if (state === "petted") {
      item.eyes.forEach(function(point) { pixel(point[0], point[1], "F") })
      item.mouth.forEach(function(point) { pixel(point[0], point[1], "A") })
    }
    if (state === "celebrate") {
      var spark = Number(frame) % 2 || 0
      pixel(1 + spark, 1, "A"); pixel(14 - spark, 1, "X")
      pixel(1 + ((spark + 1) % 2), 3, "X"); pixel(14 - ((spark + 1) % 2), 3, "A")
    }
  }
  item.overlays.forEach(function(overlay) {
    if (matchesWhen(overlay.when, state, phase, item.frames))
      Object.keys(overlay.rows).forEach(function(y) { rows[Number(y)] = overlay.rows[y] })
  })
  var idleMood = state === "idle" && mood && mood !== "normal" ? mood : ""
  if (idleMood && !detailed) {
    var face = idleMood === "animado" ? "A" : idleMood === "cansado" ? "Z" : "X"
    item.eyes.forEach(function(point) { pixel(point[0], point[1], face) })
    if (idleMood === "emburrado") item.mouth.forEach(function(point) { pixel(point[0], point[1], "X") })
    if (idleMood === "animado") item.mouth.forEach(function(point) { pixel(point[0], point[1], "A") })
  }
  if (!detailed) return rows
  var pixels = []
  rows.forEach(function(row) {
    var doubled = row.split("").map(function(color) { return color + color }).join("")
    pixels.push(doubled.split(""), doubled.split(""))
  })
  for (var y = 1; y < 31; y++) for (var x = 1; x < 31; x++) {
    if (pixels[y][x] !== "B") continue
    if (pixels[y][x - 1] === "O" || pixels[y - 1][x] === "O") pixels[y][x] = "H"
    else if (pixels[y][x + 1] === "O" || pixels[y + 1][x] === "O") pixels[y][x] = "S"
  }
  item.detail.forEach(function(detail) {
    if ((state === "petted" || state === "celebrate") && detail.when.state !== state) return
    if (!matchesWhen(detail.when, state, phase, item.frames)) return
    detail.lines.forEach(function(line) {
      for (var i = 0; i < line[2].length; i++) pixels[line[1]][line[0] + i] = line[2].charAt(i)
    })
  })
  if (idleMood) {
    var moodColor = idleMood === "animado" ? "A" : idleMood === "cansado" ? "Z" : "X"
    item.eyes.forEach(function(point, idx) {
      var ex = point[0] * 2, ey = point[1] * 2
      var minDx = idx === 0 ? -4 : -1, maxDx = idx === 0 ? 2 : 5
      for (var dy = -1; dy <= 3; dy++) for (var dx = minDx; dx <= maxDx; dx++) {
        var px = ex + dx, py = ey + dy
        if (px < 0 || px >= 32 || py < 0 || py >= 32) continue
        if (pixels[py][px] === "E")
          pixels[py][px] = (idleMood === "cansado" && dy <= 0) ? item.face : moodColor
      }
    })
    if (idleMood === "animado" || idleMood === "emburrado") {
      item.mouth.forEach(function(point) {
        var mx = point[0] * 2, my = point[1] * 2
        for (var dy = -1; dy <= 3; dy++) for (var dx = -2; dx <= 3; dx++) {
          var px = mx + dx, py = my + dy
          if (px >= 0 && px < 32 && py >= 0 && py < 32 && pixels[py][px] === "E")
            pixels[py][px] = moodColor
        }
      })
    }
  }
  var detailedRows = pixels.map(function(row) { return row.join("") })
  if (detailed === 64 || detailed === 192) {
    var fullRows = upscalePet(detailedRows, state, frame, item, blink, idlePose)
    return detailed === 192 ? highResPet(fullRows, item.id, state, blink) : fullRows
  }
  return detailedRows
}
