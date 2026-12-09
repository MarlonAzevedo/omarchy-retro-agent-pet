import QtQuick
import QtQuick.Window
import "../.."
import "../../Model.js" as Model

Window {
  id: test
  visible: true
  width: 1344
  height: 192
  property var ids: ["computer", "cat", "robot", "dog", "axolotl", "owl", "dragon"]
  property var definitions: []
  property string output: Qt.application.arguments[Qt.application.arguments.length - 1]
  property bool blinkMode: output.endsWith("blink.ppm")
  property var idleMatch: output.match(/idle([0-3])\.ppm$/)
  property var workingMatch: output.match(/working([0-3])\.ppm$/)
  property var focusMatch: output.match(/focus([0-3])\.ppm$/)
  property var pettedMatch: output.match(/petted([0-3])\.ppm$/)
  property var limitMatch: output.match(/limit([0-3])\.ppm$/)
  property bool idleMotionMode: idleMatch && Number(idleMatch[1]) > 0
  property bool workingMode: !!workingMatch
  Rectangle { anchors.fill: parent; color: "#070b1c" }
  Repeater {
    id: pets
    model: test.ids
    delegate: Pet {
      required property int index
      x: index * 192
      width: 192
      height: 192
      character: test.ids[index]
      definition: test.definitions[index] || null
      petState: "idle"
      animate: false
    }
  }
  Timer {
    interval: 150
    running: test.blinkMode || test.idleMotionMode || test.workingMode || !!test.focusMatch || !!test.pettedMatch || !!test.limitMatch
    onTriggered: {
      for (var i = 0; i < pets.count; i++) {
        var pet = pets.itemAt(i)
        if (test.blinkMode) pet.blinking = true
        if (test.idleMotionMode) pet.idlePose = Number(test.idleMatch[1])
        if (test.workingMode) { pet.petState = "working"; pet.frame = Number(test.workingMatch[1]) }
        if (test.focusMatch) { pet.petState = "focus"; pet.frame = Number(test.focusMatch[1]) }
        if (test.pettedMatch) { pet.petState = "petted"; pet.frame = Number(test.pettedMatch[1]) }
        if (test.limitMatch) { pet.petState = "limit"; pet.frame = Number(test.limitMatch[1]) }
      }
    }
  }
  Component.onCompleted: {
    var result = []
    for (var id of ids) {
      var request = new XMLHttpRequest()
      request.open("GET", Qt.resolvedUrl("../../characters/" + id + ".json"), false)
      request.send()
      result.push(Model.characterFromJson(request.responseText, id + ".json"))
    }
    definitions = result
  }
  Timer {
    interval: 700
    running: true
    onTriggered: {
      if (test.definitions.length !== 7 || test.definitions.some(function(item) { return !item })) { Qt.exit(1); return }
      test.contentItem.grabToImage(function(result) {
        if (!result.saveToFile(Qt.application.arguments[Qt.application.arguments.length - 1])) Qt.exit(1)
        else Qt.quit()
      })
    }
  }
}
