import QtQuick
import QtQuick.Window
import "../.."
import "../../Model.js" as Model

Window {
  id: test
  visible: true
  width: 384
  height: 192
  property var computerDefinition: null
  property var robotDefinition: null

  Rectangle { anchors.fill: parent; color: "#070b1c" }
  Pet { x: 0; y: 0; width: 192; height: 192; character: "computer"; definition: test.computerDefinition; petState: "working"; animate: false }
  Pet { x: 192; y: 0; width: 192; height: 192; character: "robot"; definition: test.robotDefinition; petState: "working"; animate: false }

  Component.onCompleted: {
    for (var id of ["computer", "robot"]) {
      var request = new XMLHttpRequest()
      request.open("GET", Qt.resolvedUrl("../../characters/" + id + ".json"), false)
      request.send()
      if (id === "computer") computerDefinition = Model.characterFromJson(request.responseText, id + ".json")
      else robotDefinition = Model.characterFromJson(request.responseText, id + ".json")
    }
  }
  Timer {
    interval: 700
    running: true
    onTriggered: {
      if (!test.computerDefinition || !test.robotDefinition) { Qt.exit(1); return }
      test.contentItem.grabToImage(function(result) {
        if (!result.saveToFile(Qt.application.arguments[Qt.application.arguments.length - 1])) Qt.exit(1)
        else Qt.quit()
      })
    }
  }
}
