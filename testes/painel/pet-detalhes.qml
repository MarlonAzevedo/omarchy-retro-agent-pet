import QtQuick
import QtQuick.Window
import "../.."
import "../../Model.js" as Model

Window {
  id: test
  visible: true
  width: 192
  height: 192
  property var definition: null
  Rectangle { anchors.fill: parent; color: "#070b1c" }
  Pet { anchors.fill: parent; character: "axolotl"; definition: test.definition; petState: "idle"; animate: false }
  Component.onCompleted: {
    var request = new XMLHttpRequest()
    request.open("GET", Qt.resolvedUrl("../../characters/axolotl.json"), false)
    request.send()
    definition = Model.characterFromJson(request.responseText, "axolotl.json")
  }
  Timer {
    interval: 700
    running: true
    onTriggered: {
      if (!test.definition) { Qt.exit(1); return }
      test.contentItem.grabToImage(function(result) {
        if (!result.saveToFile(Qt.application.arguments[Qt.application.arguments.length - 1])) Qt.exit(1)
        else Qt.quit()
      })
    }
  }
}
