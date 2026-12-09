import QtQuick
import QtQuick.Window
import "../.."
import "../../Model.js" as Model

Window {
  id: test
  visible: true
  width: 1344
  height: 192
  property int previewFrame: Number(Qt.application.arguments[Qt.application.arguments.length - 2]) || 0
  property var computerDefinition: null
  property var robotDefinition: null
  property var axolotlDefinition: null
  property var catDefinition: null
  property var dogDefinition: null
  property var owlDefinition: null
  property var dragonDefinition: null

  Rectangle { anchors.fill: parent; color: "#070b1c" }
  Pet { id: computerPet; x: 0; y: 0; width: 192; height: 192; character: "computer"; definition: test.computerDefinition; petState: "petted"; animate: false }
  Pet { id: robotPet; x: 192; y: 0; width: 192; height: 192; character: "robot"; definition: test.robotDefinition; petState: "working"; animate: false }
  Pet { id: axolotlPet; x: 384; y: 0; width: 192; height: 192; character: "axolotl"; definition: test.axolotlDefinition; petState: "petted"; animate: false }

  Pet { id: catPet; x: 576; y: 0; width: 192; height: 192; character: "cat"; definition: test.catDefinition; petState: "petted"; animate: false }
  Pet { id: dogPet; x: 768; y: 0; width: 192; height: 192; character: "dog"; definition: test.dogDefinition; petState: "petted"; animate: false }
  Pet { id: owlPet; x: 960; y: 0; width: 192; height: 192; character: "owl"; definition: test.owlDefinition; petState: "petted"; animate: false }
  Pet { id: dragonPet; x: 1152; y: 0; width: 192; height: 192; character: "dragon"; definition: test.dragonDefinition; petState: "petted"; animate: false }

  Component.onCompleted: {
    for (var id of ["computer", "robot", "axolotl", "cat", "dog", "owl", "dragon"]) {
      var request = new XMLHttpRequest()
      request.open("GET", Qt.resolvedUrl("../../characters/" + id + ".json"), false)
      request.send()
      if (id === "computer") computerDefinition = Model.characterFromJson(request.responseText, id + ".json")
      else if (id === "robot") robotDefinition = Model.characterFromJson(request.responseText, id + ".json")
      else if (id === "axolotl") axolotlDefinition = Model.characterFromJson(request.responseText, id + ".json")
      else if (id === "cat") catDefinition = Model.characterFromJson(request.responseText, id + ".json")
      else if (id === "dog") dogDefinition = Model.characterFromJson(request.responseText, id + ".json")
      else if (id === "owl") owlDefinition = Model.characterFromJson(request.responseText, id + ".json")
      else dragonDefinition = Model.characterFromJson(request.responseText, id + ".json")
    }
    for (var pet of [computerPet, robotPet, axolotlPet, catPet, dogPet, owlPet, dragonPet]) pet.frame = previewFrame
  }
  Timer {
    interval: 700
    running: true
    onTriggered: {
      if (!test.computerDefinition || !test.robotDefinition || !test.axolotlDefinition || !test.catDefinition || !test.dogDefinition || !test.owlDefinition || !test.dragonDefinition) { Qt.exit(1); return }
      test.contentItem.grabToImage(function(result) {
        if (!result.saveToFile(Qt.application.arguments[Qt.application.arguments.length - 1])) Qt.exit(1)
        else Qt.quit()
      })
    }
  }
}
