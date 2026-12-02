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
      verify(cat.rows[34].indexOf("I") >= 0, "Gato não apareceu no painel")
      var timer = test.find(cat, "blinkTimer")
      verify(!!timer && timer.running, "Gato ocioso não agenda piscada no painel")
      timer.interval = 60
      tryVerify(function() { return cat.blinking }, 500, "Gato ocioso não piscou no painel")
      tryVerify(function() { return cat.rows[34].slice(17, 30).indexOf("I") < 0 }, 500,
                "Olho do gato continuou aberto no painel")
    }

    function test_all_pets_blink_and_idle_look_respects_animate() {
      var pets = ["computer", "dog", "axolotl", "robot", "owl"]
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

    // Regressão: prévias do seletor apareciam vazias
    function test_picker_draws_characters() {
      var panel = loader.item
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      panel.config = { character: "computer", language: "pt" }
      panel.screen = "agents"
      Quickshell.readFiles = true
      var scan = test.find(panel, "characterScan")
      scan.stdout.text = ["computer", "cat", "robot", "dog", "axolotl", "owl"].map(function(id) {
        return panel.builtinCharactersDir + "/" + id + ".json\t20000\t1" }).join("\n") + "\n"
      scan.stdout.streamFinished()
      tryVerify(function() { return panel.characters.length === 6 })
      wait(100)
      panel.characters.forEach(function(item) {
        var pet = test.find(panel, "preview-" + item.id)
        verify(!!pet, "Prévia ausente: " + item.id)
        verify(/[^.]/.test(pet.rows.join("")), "Prévia vazia: " + item.id)
      })
      var drawn = panel.characters.map(function(item) { return test.find(panel, "preview-" + item.id).rows.join("") })
      compare(drawn.filter(function(rows, i) { return drawn.indexOf(rows) === i }).length, drawn.length, "Prévias repetem o mesmo desenho")
      compare(test.find(panel, "homePet").gridSize, 64, "Pet do painel deveria usar 64×64")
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
      verify(count(homePet) <= 3, "Pet do Início cria um item por pixel: " + count(homePet))
      // Fundo verde embaixo: pixel vazio precisa deixar o fundo aparecer
      var backdrop = createTemporaryQmlObject('import QtQuick; Rectangle { x: 400; y: 700; z: 100; width: 16; height: 16; color: "#00ff00" }', test)
      var pet = createTemporaryObject(petComponent, backdrop, { width: 16, height: 16, outlineColor: "#ff0000" })
      // Atribuído por JS: passado na criação, o base vira lista Qt e o pet cai no personagem padrão
      pet.definition = { id: "teste", frames: 2, base: ["O..............."].concat(Array(15).fill("................")),
        eyes: [], face: "F", mouth: [], work: [[0, 0], [0, 0]], overlays: [], detail: [] }
      verify(count(pet) <= 2, "Pet da barra cria um item por pixel: " + count(pet))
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
  }
}
