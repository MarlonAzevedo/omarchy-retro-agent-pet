import QtQuick
import QtTest
import QtCore
import Quickshell
import "../.."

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
    }

    function test_discreet_hides_balloon() {
      var panel = loader.item
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      panel.screen = "home"
      panel.config = { language: "pt", discreet: false }
      panel.daily = { completed_responses: 0, active_seconds: 0 }
      panel.builtinRecadoText = "[normal]\nOi"
      var balloon = test.find(panel, "recadoBalloon")
      verify(!!balloon, "Balão ausente")
      verify(balloon.visible, "Balão deveria aparecer com recado")
      panel.config = { language: "pt", discreet: true }
      verify(!balloon.visible, "Modo discreto deveria ocultar o balão")
    }

    // Regressão (#14507): recados do usuário também passam pelo limite de tamanho antes da leitura
    function test_user_recados_size_limit() {
      var configHome = StandardPaths.writableLocation(StandardPaths.GenericConfigLocation)
      Quickshell.envOverrides = { XDG_CONFIG_HOME: configHome }
      Quickshell.readFiles = true
      loader.active = false
      loader.active = true
      tryCompare(loader, "status", Loader.Ready)
      var panel = loader.item
      panel.config = { character: "computer", language: "pt" }
      var scan = test.find(panel, "recadoScan")
      verify(!!scan, "Busca de recados ausente")
      compare(scan.command[1], configHome + "/agent-pet/characters/computer")
      verify(scan.command.indexOf("-type") > 0 && scan.command[scan.command.indexOf("-type") + 1] === "f", "find sem -type f")
      verify(scan.command.indexOf("-size") > 0 && scan.command[scan.command.indexOf("-size") + 1] === "-64k", "find sem limite de tamanho")
      var path = configHome + "/agent-pet/characters/computer/recados.pt.txt"
      scan.stdout.text = path + "\t30\t1\n"
      scan.stdout.streamFinished()
      tryVerify(function() { return String(panel.userRecadoText || "").indexOf("Recado meu") >= 0 })
      scan.stdout.text = path + "\t999999999\t2\n"
      scan.stdout.streamFinished()
      tryCompare(panel, "userRecadoText", null)
    }

    // Regressão: prévias do seletor apareciam vazias
    function test_picker_draws_characters() {
      var panel = loader.item
      panel.usageRecords = [{ id: "claude", todayPrompts: 1, limits: [] }]
      panel.config = { character: "computer", language: "pt" }
      panel.screen = "agents"
      Quickshell.readFiles = true
      var scan = test.find(panel, "characterScan")
      scan.stdout.text = ["computer", "cat", "robot", "dog", "axolotl"].map(function(id) {
        return panel.builtinCharactersDir + "/" + id + ".json\t20000\t1" }).join("\n") + "\n"
      scan.stdout.streamFinished()
      tryVerify(function() { return panel.characters.length === 5 })
      wait(100)
      panel.characters.forEach(function(item) {
        var pet = test.find(panel, "preview-" + item.id)
        verify(!!pet, "Prévia ausente: " + item.id)
        verify(/[^.]/.test(pet.rows.join("")), "Prévia vazia: " + item.id)
      })
      var drawn = panel.characters.map(function(item) { return test.find(panel, "preview-" + item.id).rows.join("") })
      compare(drawn.filter(function(rows, i) { return drawn.indexOf(rows) === i }).length, drawn.length, "Prévias repetem o mesmo desenho")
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
