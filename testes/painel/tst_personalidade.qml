import QtQuick
import QtTest
import QtCore
import Quickshell
import Quickshell.Hyprland
import "../.."
import "../../Model.js" as Model

Item {
  id: test
  width: 500
  height: 750
  Loader { id: loader; source: "../../Panel.qml" }
  Component { id: extraPanelLoader; Loader { source: "../../Panel.qml" } }
  Component { id: petComponent; Pet {} }

  function find(item, name) {
    if (!item) return null
    if (item.objectName === name) return item
    var children = item.data || item.children || []
    for (var i = 0; i < children.length; i++) {
      var found = find(children[i], name)
      if (found) return found
    }
    return null
  }

  TestCase {
    name: "PersonalidadeDoPet"
    when: windowShown && loader.status === Loader.Ready

    function test_home_has_no_message_balloon() {
      var panel = loader.item
      panel.screen = "home"
      verify(!test.find(panel, "recadoBalloon"), "Balão de frases ainda aparece no Início")
      verify(!test.find(panel, "recadoScan"), "Painel ainda procura arquivos de frases")
    }

    function test_choosing_user_character() {
      var configHome = StandardPaths.writableLocation(StandardPaths.GenericConfigLocation)
      Quickshell.envOverrides = { XDG_CONFIG_HOME: configHome }
      Quickshell.readFiles = true
      loader.active = false
      loader.active = true
      tryCompare(loader, "status", Loader.Ready)
      var panel = loader.item
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      var userPath = configHome + "/agent-pet/characters/custom.json"
      var scan = test.find(panel, "characterScan")
      verify(!!scan, "Busca de personagens ausente")
      compare(scan.command[0], "find")
      compare(scan.command[2], configHome + "/agent-pet/characters")
      // Regressão (#14507): só arquivos comuns e pequenos chegam ao FileView
      verify(scan.command.indexOf("-type") > 0 && scan.command[scan.command.indexOf("-type") + 1] === "f", "find sem -type f")
      verify(scan.command.indexOf("-size") > 0 && scan.command[scan.command.indexOf("-size") + 1] === "-256k", "find sem limite de tamanho")
      var bigPath = configHome + "/agent-pet/characters/big.json"
      scan.stdout.text = panel.builtinCharactersDir + "/computer.json\t20000\t1\n" + userPath + "\t2000\t1\n" + bigPath + "\t999999999\t1\n"
      scan.stdout.streamFinished()
      tryVerify(function() { return panel.characters.some(function(item) { return item.id === "custom" }) })
      compare(panel.characters.filter(function(item) { return item.id === "custom" })[0].name.pt, "Meu pet")
      compare(panel.characterFiles.filter(function(entry) { return entry.indexOf(bigPath) === 0 }).length, 0, "Personagem grande foi carregado")
      panel.config = { character: "computer", language: "pt" }
      panel.screen = "agents"
      wait(100)
      var button = test.find(panel, "choose-custom")
      verify(!!button, "Cartão do personagem novo não apareceu")
      mouseClick(button, button.width / 2, button.height / 2)
      compare(panel.config.character, "custom")
      compare(panel.character, "custom")
      var preview = test.find(panel, "preview-custom")
      verify(preview.rows.join("").indexOf("I") >= 0, "Cópia do gato perdeu os olhos amarelos")
      verify(Qt.colorEqual(preview.paintBodyColor, "#29253f"), "Cópia do gato perdeu a pelagem escura")
    }

    function test_screenshot_overlay_dismisses_live_panel() {
      var panel = loader.item
      panel.opened = true
      Hyprland.rawEvent({ name: "openlayer", data: "other-overlay" })
      compare(panel.opened, true, "Outra camada não deve fechar o painel")
      Hyprland.rawEvent({ name: "openlayer", data: "omasnap" })
      compare(panel.opened, false, "Painel vivo cobre a seleção congelada do Omasnap")
    }

    function test_petting_gesture() {
      var panel = loader.item
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      panel.screen = "home"
      panel.petState = "idle"
      wait(50)
      var area = test.find(panel, "pettingArea")
      verify(!!area, "Área de carinho ausente")
      mouseMove(area, 20, 20)
      mouseMove(area, 80, 20)
      mouseMove(area, 20, 20)
      mouseMove(area, 80, 20)
      mouseMove(area, 20, 20)
      compare(panel.petState, "petted")
      var pet = test.find(panel, "homePet")
      wait(420)
      verify(pet.frame > 0, "Animação do carinho não avança enquanto aparece")
    }

    function test_cat_blinks_while_awake() {
      var request = new XMLHttpRequest()
      request.open("GET", Qt.resolvedUrl("../../characters/cat.json"), false)
      request.send()
      var definition = Model.characterFromJson(request.responseText, "cat.json")
      var cat = petComponent.createObject(test, { character: "cat", width: 192, height: 192,
                                                  petState: "working", animate: true })
      verify(!!cat, "Gato não foi criado")
      cat.definition = definition
      var timer = test.find(cat, "blinkTimer")
      verify(!!timer && timer.running, "Piscar não está ativo enquanto o gato trabalha")
      var openEyes = cat.rows.join("")
      timer.triggered()
      compare(cat.blinking, true, "Temporizador não fechou os olhos")
      tryVerify(function() { return cat.rows.join("") !== openEyes }, 500, "Sprite não mudou ao piscar")
      cat.petState = "idle"
      compare(cat.blinking, false, "Piscada anterior continuou após mudar de estado")
      verify(timer.running, "Gato ocioso não inicia a piscada")
      timer.interval = 60
      tryVerify(function() { return cat.blinking }, 500, "Gato ocioso não piscou sozinho")
      cat.petState = "attention"
      compare(cat.blinking, false, "Piscada continuou durante a atenção")
      verify(!timer.running, "Temporizador continuou ativo durante a atenção")
      cat.destroy()
    }

    function test_idle_cat_blinks_in_home_panel() {
      var request = new XMLHttpRequest()
      request.open("GET", Qt.resolvedUrl("../../characters/cat.json"), false)
      request.send()
      var panel = loader.item
      panel.characters = [Model.characterFromJson(request.responseText, "cat.json")]
      panel.config = { character: "cat" }
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      panel.screen = "home"
      panel.petState = "idle"
      var cat = test.find(panel, "homePet")
      compare(cat.character, "cat")
      var art = test.find(cat, "highResSprite")
      var detail = test.find(cat, "detailCanvas")
      tryVerify(function() { return detail.imageReady && detail.visible }, 2000, "Arte do gato não apareceu no painel")
      verify(String(art.source).indexOf("/cat.png") >= 0, "Gato não usa a imagem de 192 pixels")
      var timer = test.find(cat, "blinkTimer")
      verify(!!timer && timer.running, "Gato ocioso não agenda piscada no painel")
      timer.interval = 60
      tryVerify(function() { return cat.blinking }, 500, "Gato ocioso não piscou no painel")
      tryVerify(function() { return String(art.source).indexOf("/cat-blink.png") >= 0 }, 500,
                "Gato não trocou para a imagem de piscada")
    }

    function test_all_pets_blink_and_idle_look_respects_animate() {
      var pets = ["computer", "dog", "axolotl", "robot", "owl", "dragon"]
      for (var i = 0; i < pets.length; i++) {
        var id = pets[i]
        var request = new XMLHttpRequest()
        request.open("GET", Qt.resolvedUrl("../../characters/" + id + ".json"), false)
        request.send()
        var pet = petComponent.createObject(test, { character: id, width: 192, height: 192, petState: "idle", animate: true })
        pet.definition = Model.characterFromJson(request.responseText, id + ".json")
        var blinkTimer = test.find(pet, "blinkTimer")
        var idleTimer = test.find(pet, "idleTimer")
        verify(!!blinkTimer && blinkTimer.running, id + ": blinkTimer não iniciou")
        verify(!!idleTimer && idleTimer.running, id + ": idleTimer não iniciou")
        var baseRows = pet.rows.join("")
        blinkTimer.triggered()
        verify(pet.blinking, id + ": não piscou")
        verify(pet.rows.join("") !== baseRows, id + ": sprite não mudou ao piscar")
        pet.blinking = false
        idleTimer.triggered()
        compare(pet.idlePose, 1, id + ": idlePose não avançou")
        compare(pet.frame, 0, id + ": frame mudou no idle")
        verify(pet.rows.join("") !== baseRows, id + ": idlePose não trouxe movimento")
        pet.animate = false
        compare(pet.idlePose, 0, id + ": idlePose não resetou ao pausar")
        verify(!blinkTimer.running && !idleTimer.running, id + ": timers continuaram rodando com animate=false")
        pet.destroy()
      }
    }

    function test_detailed_home_pets_move_with_their_animation_frames() {
      for (var id of ["computer", "cat", "robot", "dog", "axolotl", "owl", "dragon"]) {
        var pet = petComponent.createObject(test, { character: id, width: 192, height: 192, petState: "idle", animate: false })
        var art = test.find(pet, "highResSprite")
        tryCompare(art, "status", Image.Ready, 2000, id + ": arte nova não carregou")
        var idleY = art.y
        pet.idlePose = 1
        verify(Math.abs(art.y - idleY) >= 1, id + ": movimento ocioso não aparece")
        pet.petState = "working"
        pet.frame = 0
        var workingY = art.y
        pet.frame = 1
        verify(Math.abs(art.y - workingY) >= 2, id + ": movimento de trabalho não aparece")
        pet.destroy()
      }
    }

    function test_detailed_art_waits_without_showing_legacy_pixels() {
      var homePet = test.find(loader.item, "homePet")
      verify(!!homePet && homePet.highResAsset, "Pet do Início deve nascer pronto para arte 192px")
      var homeLegacy = test.find(homePet, "legacyCanvas")
      verify(!!homeLegacy && !homeLegacy.visible, "Canvas legado não deve sobrepor o pet do Início")
      var pet = petComponent.createObject(test, { character: "axolotl", width: 192, height: 192, animate: false })
      var art = test.find(pet, "highResSprite")
      var legacy = test.find(pet, "legacyCanvas")
      verify(!!legacy)
      art.source = ""
      compare(art.status, Image.Null)
      verify(!legacy.visible, "Sprite antigo aparece enquanto a imagem detalhada carrega")
      for (var st of ["idle", "working", "attention", "limit", "focus", "sleep", "petted", "celebrate"]) {
        pet.petState = st
        pet.frame = 1
        verify(!legacy.visible, "Canvas legado vazou no estado " + st)
      }
      pet.destroy()
    }

    function test_all_detailed_pets_advance_working_frames() {
      for (var id of ["computer", "cat", "robot", "dog", "axolotl", "owl", "dragon"]) {
        var pet = petComponent.createObject(test, { character: id, width: 192, height: 192, petState: "working" })
        tryVerify(function() { return pet.frame > 0 }, 700, id + ": animação de trabalho parou")
        pet.destroy()
      }
    }

    // Regressão: após 4h ativas no dia (mood === "cansado"), o pet em idle ficava congelado
    function test_tired_idle_pet_keeps_breathing_animation() {
      var pet = petComponent.createObject(test, { character: "axolotl", width: 192, height: 192, petState: "idle", mood: "cansado", animate: true })
      var idleTimer = test.find(pet, "idleTimer")
      verify(!!idleTimer && idleTimer.running, "Pet cansado em idle não deveria congelar o idleTimer")
      var art = test.find(pet, "highResSprite")
      var startY = art.y
      idleTimer.triggered()
      verify(pet.idlePose > 0 && art.y !== startY, "Pet cansado em idle não anima a respiração")
      pet.destroy()
    }

    // Regressão: prévias do seletor apareciam vazias
    function test_picker_draws_characters() {
      var panel = loader.item
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      panel.config = { character: "computer", language: "pt" }
      panel.screen = "agents"
      Quickshell.readFiles = true
      var scan = test.find(panel, "characterScan")
      scan.stdout.text = ["computer", "cat", "robot", "dog", "axolotl", "owl", "dragon"].map(function(id) {
        return panel.builtinCharactersDir + "/" + id + ".json\t20000\t1" }).join("\n") + "\n"
      scan.stdout.streamFinished()
      tryVerify(function() { return panel.characters.length === 7 })
      wait(100)
      panel.characters.forEach(function(item) {
        var pet = test.find(panel, "preview-" + item.id)
        verify(!!pet, "Prévia ausente: " + item.id)
        verify(/[^.]/.test(pet.rows.join("")), "Prévia vazia: " + item.id)
        var art = test.find(pet, "highResSprite")
        tryVerify(function() { return art.visible }, 2000, "Miniatura ainda usa o desenho antigo: " + item.id)
        verify(String(art.source).indexOf("/" + item.id + ".png") >= 0, "Imagem trocada na miniatura: " + item.id)
      })
      compare(test.find(panel, "preview-computer").width, 48, "Miniatura pequena demais para a nova arte")
      var drawn = panel.characters.map(function(item) { return test.find(panel, "preview-" + item.id).rows.join("") })
      compare(drawn.filter(function(rows, i) { return drawn.indexOf(rows) === i }).length, drawn.length, "Prévias repetem o mesmo desenho")
      compare(test.find(panel, "homePet").gridSize, 192, "Pet do painel deveria usar 192×192")
      compare(test.find(panel, "preview-computer").gridSize, 32, "Prévia pequena deveria manter 32×32")
      verify(!Qt.colorEqual(test.find(panel, "preview-cat").paintBodyColor, test.find(panel, "preview-dog").paintBodyColor), "Gato e cachorro perderam as cores próprias")
      verify(Qt.colorEqual(test.find(panel, "preview-cat").paintBodyColor, "#29253f"), "Gato perdeu a pelagem escura")
      verify(test.find(panel, "preview-cat").rows.join("").indexOf("I") >= 0, "Gato perdeu os olhos amarelos")
      verify(Qt.colorEqual(test.find(panel, "preview-axolotl").paintBodyColor, "#f7d6d4"), "Axolote perdeu a pele clara")
      verify(Qt.colorEqual(test.find(panel, "homePet").paintBodyColor, "#bda48d"), "Computador perdeu a paleta natural")
    }

    // Regressão: limite de um agente deixava o pet em alerta com outro selecionado
    function test_limit_follows_selected_agent() {
      var panel = loader.item
      panel.sessions = []
      panel.usageRecords = [
        { id: "claude", todayPrompts: 1, limits: [{ label: "5h", percent: 0.2 }] },
        { id: "codex", todayPrompts: 1, limits: [{ label: "5h", percent: 1 }] } ]
      panel.screen = "home"
      panel.selectedAgent = "codex"
      compare(panel.computedPetState, "limit")
      verify(panel.alarm, "Agente selecionado no limite deveria alertar")
      panel.selectedAgent = "claude"
      compare(panel.computedPetState, "idle")
      verify(!panel.alarm, "Limite de outro agente não deveria alertar")
      compare(panel.currentMood, "normal")
      tryCompare(panel, "petState", "idle")
      wait(50)
      var area = test.find(panel, "pettingArea")
      mouseMove(area, 20, 20)
      mouseMove(area, 80, 20)
      mouseMove(area, 20, 20)
      mouseMove(area, 80, 20)
      mouseMove(area, 20, 20)
      compare(panel.petState, "petted")
    }

    // Regressão: um Rectangle por pixel deixava a barra em ~20% de CPU com o pet animando
    function test_pet_draws_without_item_per_pixel() {
      function count(item) {
        var total = 0
        for (var i = 0; i < item.children.length; i++) total += 1 + count(item.children[i])
        return total
      }
      var homePet = test.find(loader.item, "homePet")
      verify(!!homePet, "Pet do Início ausente")
      compare(count(homePet), 4, "O pet deve usar a imagem e dois Canvas, sem itens por pixel")
      verify(!!test.find(homePet, "detailCanvas"), "Canvas da arte detalhada ausente")
      // Fundo verde embaixo: pixel vazio precisa deixar o fundo aparecer
      var backdrop = createTemporaryQmlObject('import QtQuick; Rectangle { x: 400; y: 700; z: 100; width: 16; height: 16; color: "#00ff00" }', test)
      var pet = createTemporaryObject(petComponent, backdrop, { width: 16, height: 16, outlineColor: "#ff0000" })
      // Atribuído por JS: passado na criação, o base vira lista Qt e o pet cai no personagem padrão
      pet.definition = { id: "teste", frames: 2, base: ["O..............."].concat(Array(15).fill("................")),
        eyes: [], face: "F", mouth: [], work: [[0, 0], [0, 0]], overlays: [], detail: [] }
      compare(count(pet), 3, "Pet da barra não deve criar itens por pixel")
      var image
      tryVerify(function() { image = grabImage(backdrop); return Qt.colorEqual(image.pixel(0, 0), "#ff0000") }, 2000, "Pixel do contorno não foi pintado")
      verify(Qt.colorEqual(image.pixel(8, 8), "#00ff00"), "Fundo do pet deveria ficar transparente")
      // Quadro novo precisa repintar, senão a animação congela
      pet.definition = { id: "teste", frames: 2, base: [".O.............."].concat(Array(15).fill("................")),
        eyes: [], face: "F", mouth: [], work: [[0, 0], [0, 0]], overlays: [], detail: [] }
      tryVerify(function() { image = grabImage(backdrop); return Qt.colorEqual(image.pixel(1, 0), "#ff0000") }, 2000, "Quadro novo não foi repintado")
      verify(Qt.colorEqual(image.pixel(0, 0), "#00ff00"), "Pixel do quadro anterior ficou na tela")
    }

    // Regressão: pets do painel fechado ou de outra tela animavam a cada 280 ms
    function test_hidden_pets_stay_still() {
      var panel = loader.item
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      Quickshell.readFiles = true
      var scan = test.find(panel, "characterScan")
      scan.stdout.text = panel.builtinCharactersDir + "/computer.json\t20000\t1\n"
      scan.stdout.streamFinished()
      tryVerify(function() { return !!test.find(panel, "preview-computer") }, 2000, "Prévia ausente")
      var homePet = test.find(panel, "homePet")
      var preview = test.find(panel, "preview-computer")
      panel.screen = "home"
      panel.opened = false
      panel.petState = "working"
      verify(homePet.visible, "Pet do Início deveria existir visível com o painel fechado, como no shell")
      // frame volta a 0 a cada ciclo: conta as trocas, não o valor
      var homeSpy = createTemporaryQmlObject('import QtTest; SignalSpy { signalName: "frameChanged" }', test)
      var previewSpy = createTemporaryQmlObject('import QtTest; SignalSpy { signalName: "frameChanged" }', test)
      homeSpy.target = homePet
      previewSpy.target = preview
      wait(800)
      compare(homeSpy.count, 0, "Pet do Início anima com o painel fechado")
      panel.opened = true
      tryVerify(function() { return homeSpy.count > 0 }, 2000, "Pet do Início não anima com o painel aberto")
      compare(previewSpy.count, 0, "Prévia anima fora da tela Agentes")
    }

    function test_daily_summary_is_not_reloaded_without_change() {
      var panel = loader.item
      var dailyFile = test.find(panel, "dailyFile")
      verify(!!dailyFile, "Arquivo do resumo diário ausente")
      panel.readDaily()
      var calls = dailyFile.reloadCalls
      panel.readDaily()
      compare(dailyFile.reloadCalls, calls, "Resumo diário relido sem alteração")
    }

    // Regressão: abrir o painel só atualizava limites e segurava tokens no cache de 15 min
    function test_opening_refreshes_usage_and_limits() {
      var panel = loader.item
      verify(!!panel.usage, "Camada de uso do Omarchy ausente")
      panel.opened = false
      panel.usage.refreshAllCalls = 0
      panel.usage.refreshLimitsCalls = 0
      panel.usage.lastRefreshForce = null
      panel.opened = true
      compare(panel.usage.refreshAllCalls, 1, "Abrir o painel deveria atualizar uso e limites")
      compare(panel.usage.lastRefreshForce, false, "Atualização ao abrir não deve forçar bypass do cache curto")
      compare(panel.usage.refreshLimitsCalls, 0, "Não deveria cair no fallback refreshLimits quando refreshAll existe")
    }

    // Regressão: sem settings, o Main.qml do Omarchy rodava no padrão de 15 min (900 s)
    function test_usage_refreshes_every_five_minutes() {
      var panel = loader.item
      verify(!!panel.usage, "Camada de uso do Omarchy ausente")
      compare(panel.usage.refreshIntervalSec, 300, "Intervalo padrão de atualização do uso deveria ser de 5 minutos (300 s)")
      panel.settings = { refreshIntervalSec: 120 }
      compare(panel.usage.refreshIntervalSec, 120, "Configuração do usuário deveria sobrescrever o intervalo padrão")
    }

    // Regressão: dois monitores carregavam dois Main.qml e disparavam coletas em dobro
    function test_multiple_monitors_share_single_usage_collector() {
      var panel1 = loader.item
      verify(!!panel1.usage, "Primeiro painel sem camada de uso")
      var secondLoader = createTemporaryObject(extraPanelLoader, test)
      tryCompare(secondLoader, "status", Loader.Ready)
      var panel2 = secondLoader.item
      var loader1 = test.find(panel1, "usageLoader")
      var loader2 = test.find(panel2, "usageLoader")
      verify(!!loader1 && !!loader2, "usageLoader ausente nos painéis")
      compare(loader1.active, true, "Primeiro monitor deveria manter o coletor ativo")
      compare(loader2.active, false, "Segundo monitor não deve abrir outro Main.qml")
      compare(panel2.usage, panel1.usage, "Os monitores deveriam compartilhar a mesma instância do Main.qml")

      panel1.usage.agents = [{ record: { id: "claude", todayPrompts: 5, limits: [{ label: "5h", percent: 0.25 }] } }]
      panel1.usage.dataRevision++
      compare(panel1.usageRecords.length, 1, "Primeiro monitor não recebeu os dados de uso")
      compare(panel2.usageRecords.length, 1, "Segundo monitor não recebeu os dados compartilhados")
      compare(panel2.usageRecords[0].todayPrompts, 5)

      panel1.opened = false
      panel2.opened = false
      panel1.usage.refreshAllCalls = 0
      panel1.opened = true
      panel2.opened = true
      compare(panel1.usage.refreshAllCalls, 1, "Abrir os dois painéis juntos não deve disparar coleta duplicada")

      // Monitor principal desconectado: o segundo assume o coletor
      loader.active = false
      tryCompare(loader2, "active", true)
      verify(!!panel2.usage, "Segundo monitor deveria assumir a camada de uso ao perder o primeiro")
      compare(panel2.usage.refreshIntervalSec, 300, "Coletor assumido pelo segundo monitor deveria manter 5 min")
    }

    // Regressão: sessão working antiga deixava o ícone da barra se mexendo sem IA ativa
    function test_stale_working_session_keeps_bar_icon_idle() {
      var panel = loader.item
      var barPet = test.find(panel, "barPet")
      verify(!!barPet, "Pet da barra ausente")
      var now = 2000000000000
      panel.nowMs = now
      panel.usageRecords = []
      panel.sessions = [{ session_id: "orphan", agent: "claude", status: "working", updated_at: now - 3600000 }]
      compare(panel.computedPetState, "idle", "Sessão working órfã não deveria ativar o estado working")
      tryCompare(panel, "petState", "idle")
      var spy = createTemporaryQmlObject('import QtTest; SignalSpy { signalName: "frameChanged" }', test)
      spy.target = barPet
      wait(700)
      compare(spy.count, 0, "Ícone da barra não deve se mexer quando só existe sessão órfã")
    }

    // Regressão (#16324): Text com AutoText podia interpretar markup de sessão/personagem e disparar rede
    function test_panel_texts_use_plain_text() {
      var panel = loader.item
      panel.sessions = [{
        session_id: "s-markup", agent: "claude", status: "attention", attention_reason: "permission",
        session_title: '<img src="https://example.invalid/tracker.png">',
        current_tool: "Bash", tool_detail: '<b>rm -rf</b>'
      }]
      panel.characters = [{ id: "custom", name: { pt: '<img src="https://example.invalid/pet.png">', en: "Pet" },
        frames: 2, base: Array(16).fill("................"), eyes: [], face: "F", mouth: [], work: [[0,0],[0,0]], overlays: [], detail: [] }]
      function checkTexts(item) {
        if (!item) return 0
        var checked = 0
        if ("textFormat" in item && "text" in item) {
          compare(item.textFormat, Text.PlainText, "Text sem Text.PlainText: " + item.text)
          checked++
        }
        var kids = item.children || []
        for (var i = 0; i < kids.length; i++) checked += checkTexts(kids[i])
        return checked
      }
      var total = 0
      for (var screen of ["home", "sessions", "attention", "agents", "about"]) {
        panel.screen = screen
        wait(20)
        total += checkTexts(panel)
      }
      verify(total >= 15, "Poucos elementos Text auditados: " + total)
    }
  }
}
