// Uso: QT_SCALE_FACTOR=1.5 QT_QPA_PLATFORM=offscreen qml6 testes/painel/pet-escala.qml -- /tmp/pet.ppm
// Grava a janela na resolução real; test_painel_personalidade.py confere se só há vermelho e verde
import QtQuick
import QtQuick.Window
import "../.."

Window {
  id: test
  visible: true
  width: 24
  height: 24
  // A captura do contentItem não leva a cor da janela
  Rectangle { anchors.fill: parent; color: "#00ff00" }
  Pet {
    x: 4; y: 4; width: 16; height: 16
    outlineColor: "#ff0000"
    definition: ({ id: "teste", frames: 2, base: ["OOO.O.OO........", "O.O.O..O........"].concat(Array(14).fill("................")),
      eyes: [], face: "F", mouth: [], work: [[0, 0], [0, 0]], overlays: [], detail: [] })
  }
  Timer {
    interval: 500
    running: true
    onTriggered: test.contentItem.grabToImage(function(result) {
      if (!result.saveToFile(Qt.application.arguments[Qt.application.arguments.length - 1])) Qt.exit(1)
      else Qt.quit()
    })
  }
}
