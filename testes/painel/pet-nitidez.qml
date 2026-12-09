import QtQuick
import QtQuick.Window
import "../.."

Window {
  id: test
  visible: true
  width: 260
  height: 260
  Rectangle { anchors.fill: parent; color: "#00ff00" }
  Pet {
    x: 40; y: 40; width: 192; height: 192; scale: 1.25
    character: "teste"
    outlineColor: "#ff0000"
    definition: ({ id: "teste", frames: 2, base: ["O..............."].concat(Array(15).fill("................")),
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
