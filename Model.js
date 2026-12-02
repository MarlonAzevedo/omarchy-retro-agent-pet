.pragma library

// Textos do painel; chave sem tradução cai no português
var TEXTS = {
  pt: {
    character: "Personagem", computer: "Computador", cat: "Gato", robot: "ET", dog: "Cachorro", axolotl: "Axolote", owl: "Coruja",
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
    character: "Character", computer: "Computer", cat: "Cat", robot: "ET", dog: "Dog", axolotl: "Axolotl", owl: "Owl",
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

function petState(sessions, limits, now, focusing) {
  if (hasAttention(sessions)) return "attention"
  if (alarmingLimit(limits, 90, now)) return "limit"
  if (focusing) return "focus"
  if ((sessions || []).some(function(session) { return session.status === "working" })) return "working"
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
  if (!session || (session.status !== "working" && session.status !== "attention")) return null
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

function activityText(session, lang) {
  if (session.status === "attention") return t(lang, session.attention_reason === "permission" ? "asked" : "waitingAnswer")
  if (session.status !== "working") return t(lang, "idle")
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

function runningCount(sessions) {
  return (sessions || []).filter(function(session) { return session.status === "working" }).length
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
  if (item.style === "owl-pixel") {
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
  var order = ["computer", "cat", "robot", "dog", "axolotl", "owl"]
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
  if (value && typeof value === "object" && (Array.isArray(value.base) || value.style === "owl-pixel" && Array.isArray(value.art64))) return value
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

var WIZARD_CAT_BASE = null
function wizardCatBase() {
  if (WIZARD_CAT_BASE) return WIZARD_CAT_BASE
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
  line(49, 52, 56, 58, "O"); line(56, 58, 60, 55, "O"); line(50, 52, 56, 57, "B")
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
  WIZARD_CAT_BASE = pixels.map(function(row) { return row.join("") })
  return WIZARD_CAT_BASE
}

function wizardCatRows(state, frame, mood, size, blink) {
  var pixels = wizardCatBase().map(function(row) { return row.split("") })
  var phase = ((Number(frame) % 4) + 4) % 4
  function dot(x, y, color) { if (x >= 0 && x < 64 && y >= 0 && y < 64) pixels[y][x] = color }
  function block(x, y, width, height, color) {
    for (var by = y; by < y + height; by++) for (var bx = x; bx < x + width; bx++) dot(bx, by, color)
  }
  function eye(cx, cy) {
    if (state === "sleep" || state === "focus" || mood === "cansado" && state === "idle") {
      for (var x = cx - 5; x <= cx + 5; x++) dot(x, cy, "P")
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
    for (var y = cy - pupilHeight; y <= cy + pupilHeight; y++) for (var x = cx - 1; x <= cx + 1; x++) dot(x, y, "K")
    dot(cx - 3, cy - (eyeHeight === 5 ? 3 : 1), "G")
    if (eyeHeight === 5) dot(cx - 2, cy - 3, "G")
  }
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
    var magic = [[10, 17, 53, 8], [14, 9, 49, 15], [8, 12, 56, 10], [12, 6, 51, 17]][phase]
    function sparkle(cx, cy, color) {
      dot(cx, cy, "G")
      for (var distance = 1; distance <= 2; distance++) {
        dot(cx - distance, cy, color); dot(cx + distance, cy, color)
        dot(cx, cy - distance, color); dot(cx, cy + distance, color)
      }
      dot(cx - 1, cy - 1, color); dot(cx + 1, cy - 1, color)
      dot(cx - 1, cy + 1, color); dot(cx + 1, cy + 1, color)
    }
    sparkle(magic[0], magic[1], "Y")
    sparkle(magic[2], magic[3], "V")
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
  if (size !== 64) {
    var reduced = []
    var ratio = 64 / size
    for (var smallY = 0; smallY < size; smallY++) {
      var line = ""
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
        line += chosen
      }
      reduced.push(line)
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
  return pixels.map(function(row) { return row.join("") })
}

function upscalePet(rows, state, frame, character) {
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
  if (character.id === "robot") {
    for (var antennaY = 0; antennaY < 8; antennaY++) for (var antennaX = 25; antennaX < 40; antennaX++) pixels[antennaY][antennaX] = "."
    var antennaColor = state === "attention" || state === "limit" ? "X" : state === "working" && Number(frame) % 2 ? "G" : "A"
    for (var antennaRow = 3; antennaRow <= 6; antennaRow++) {
      var halfWidth = [2, 4, 5, 4][antennaRow - 3]
      for (var antennaColumn = 32 - halfWidth; antennaColumn <= 32 + halfWidth; antennaColumn++)
        pixels[antennaRow][antennaColumn] = antennaRow === 3 || antennaColumn === 32 - halfWidth || antennaColumn === 32 + halfWidth ? "O" : antennaColor
    }
    for (var stemY = 7; stemY <= 9; stemY++) for (var stemX = 30; stemX <= 34; stemX++)
      pixels[stemY][stemX] = stemX === 30 || stemX === 34 ? "O" : "B"
  }
  var step = ((Number(frame) % 4) + 4) % 4
  var dx = state === "attention" || state === "limit" ? [-1, 0, 1, 0][step] : 0
  var dy = state === "working" || state === "celebrate" ? [0, -1, 0, 1][step] : 0
  if (dx || dy) {
    var shifted = Array.from({ length: 64 }, function() { return Array(64).fill(".") })
    for (var py = 0; py < 64; py++) for (var px = 0; px < 64; px++) {
      var nx = px + dx, ny = py + dy
      if (nx >= 0 && nx < 64 && ny >= 0 && ny < 64) shifted[ny][nx] = pixels[py][px]
    }
    pixels = shifted
  }
  function mark(x, y, color) {
    if (x >= 0 && x < 64 && y >= 0 && y < 64 && pixels[y][x] === ".") pixels[y][x] = color
  }
  if (state === "working") {
    for (var i = 0; i <= step; i++) mark(53 + i, 8 + step, "A")
    mark(49 - step, 12, "G")
  } else if (state === "attention" || state === "limit") {
    var color = state === "attention" ? "X" : "Z"
    mark(4 + step * 2, 5, color)
    mark(59 - step * 2, 5, color)
    mark(5 + step * 2, 6, color)
    mark(58 - step * 2, 6, color)
  } else if (state === "focus") {
    mark(54 - step, 7, "A")
    mark(55 - step, 7, "A")
    mark(54 - step, 8, "G")
  } else if (state === "sleep") {
    mark(51 - step, 5 + step, "Z")
    mark(52 - step, 5 + step, "Z")
  } else if (state === "petted") {
    mark(5 + step, 4, "A")
    mark(6 + step, 4, "A")
    mark(5 + step, 5, "X")
  } else if (state === "celebrate" || state === "done") {
    mark(3 + step * 2, 3, "A")
    mark(60 - step * 2, 5, "X")
    mark(5 + step, 7, "G")
  }
  if (state !== "idle") pixels[1][2 + step * 3] = state === "attention" || state === "limit" ? "X" : "A"
  return pixels.map(function(row) { return row.join("") })
}

function owlRows(state, frame, mood, size, blink, item) {
  var phase = ((Number(frame) % 4) + 4) % 4
  var pixels = item.art64.map(function(row) { return row.split("") })
  function dot(x, y, color) { if (x > 0 && x < 63 && y > 0 && y < 63) pixels[y][x] = color }
  function block(x, y, width, height, color) {
    for (var yy = y; yy < y + height; yy++) for (var xx = x; xx < x + width; xx++) dot(xx, yy, color)
  }
  if (blink || state === "sleep" || state === "focus" || state === "petted" && phase === 2 || mood === "cansado" && state === "idle") {
    for (var eye = 0; eye < 2; eye++) {
      var cx = eye ? 43 : 21
      block(cx - 4, 20, 9, 7, "T")
      block(cx - 4, 23, 9, 2, "S")
      dot(cx - 4, 22, "S"); dot(cx + 4, 22, "S")
    }
  }
  var colors = {
    working: ["Y", "W"], attention: ["R", "I"], done: ["P", "Y"],
    focus: ["W", "P"], sleep: ["P", "G"], limit: ["R", "C"],
    petted: ["Y", "P"], celebrate: ["I", "R"]
  }
  if (colors[state]) {
    var pair = colors[state]
    block(25 + phase * 3, 2, 3, 3, pair[0])
    block(39 - phase * 3, 3, 2, 2, pair[1])
  }
  if (state === "idle" && mood && mood !== "normal") {
    if (mood === "animado") block(30, 2, 3, 3, "Y")
    else if (mood === "cansado") block(30, 2, 3, 3, "P")
    else if (mood === "emburrado") {
      block(30, 2, 3, 3, "R")
      block(18, 18, 7, 2, "S"); block(40, 18, 7, 2, "S")
    }
  }
  if (size === 64) return pixels.map(function(row) { return row.join("") })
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

function petRows(state, frame, character, detailed, mood, blink) {
  var item = characterDefinition(character)
  if (!item) {
    var size = detailed === 64 ? 64 : detailed ? 32 : 16
    return Array.from({ length: size }, function() { return ".".repeat(size) })
  }
  if (item.style === "wizard-cat") return wizardCatRows(state, frame, mood, detailed === 64 ? 64 : detailed ? 32 : 16, blink)
  if (item.style === "owl-pixel") return owlRows(state, frame, mood, detailed === 64 ? 64 : detailed ? 32 : 16, blink, item)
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
  return detailed === 64 ? upscalePet(detailedRows, state, frame, item) : detailedRows
}
