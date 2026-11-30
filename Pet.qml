import QtQuick
import Quickshell.Io
import "Model.js" as Model

Item {
  id: root

  property string character: "computer"
  property var definition: null
  property var loadedDefinition: null
  property string petState: "idle"
  property string mood: "normal"
  property color inkColor: "#202630"
  property color outlineColor: inkColor
  property color bodyColor: "#f3e5c8"
  property color faceColor: "#e7b744"
  property color accentColor: "#79bdc5"
  property color warningColor: "#e06a59"
  property int frame: 0
  // Falso para pets fora da tela (painel fechado); escondido também não anima
  property bool animate: true
  readonly property int frameCount: definition && Number(definition.frames) > 0 ? definition.frames : loadedDefinition && Number(loadedDefinition.frames) > 0 ? loadedDefinition.frames : 2
  readonly property var rows: Model.petRows(petState, frame, definition || loadedDefinition || character, width >= 32, mood)
  readonly property int gridSize: rows.length

  implicitWidth: 16
  implicitHeight: 16
  clip: true

  function pixelColor(pixel) {
    if (pixel === "O") return outlineColor
    if (pixel === "E" || pixel === "C") return inkColor
    if (pixel === "B") return bodyColor
    if (pixel === "H") return Qt.lighter(bodyColor, 1.18)
    if (pixel === "S") return Qt.darker(bodyColor, 1.4)
    if (pixel === "F") return faceColor
    if (pixel === "G") return Qt.lighter(faceColor, 1.25)
    if (pixel === "D") return Qt.darker(faceColor, 1.35)
    if (pixel === "A" || pixel === "Z") return accentColor
    if (pixel === "X") return warningColor
    return "transparent"
  }

  onCharacterChanged: frame = 0

  FileView {
    path: root.definition ? "" : Qt.resolvedUrl("characters/" + root.character + ".json").toString().replace("file://", "")
    printErrors: false
    onLoaded: root.loadedDefinition = Model.characterFromJson(text(), root.character + ".json")
    onLoadFailed: root.loadedDefinition = null
  }

  onPetStateChanged: {
    frame = 0
  }

  Timer {
    interval: root.petState === "working" || root.petState === "celebrate" ? 280 : root.petState === "attention" || root.petState === "limit" ? 420 : 0
    running: interval > 0 && root.animate && root.visible
    repeat: true
    onTriggered: root.frame = (root.frame + 1) % (root.petState === "celebrate" ? Math.max(2, root.frameCount) : root.frameCount)
  }

  // Um só Canvas: um item por pixel custava ~20% de CPU com o pet animando
  Canvas {
    id: canvas
    anchors.fill: parent
    // Sem isso, em escala fracionária (1,25/1,5) a borda de cada pixel mistura com o fundo
    antialiasing: false
    readonly property var palette: [root.outlineColor, root.inkColor, root.bodyColor, root.faceColor, root.accentColor, root.warningColor]
    onPaletteChanged: requestPaint()
    onWidthChanged: requestPaint()
    onHeightChanged: requestPaint()
    onPaint: {
      var ctx = getContext("2d")
      ctx.clearRect(0, 0, width, height)
      var rows = root.rows, size = root.gridSize, colors = {}
      for (var y = 0; y < size; y++) {
        var top = Math.round(y * height / size), bottom = Math.round((y + 1) * height / size)
        for (var x = 0; x < size; x++) {
          var pixel = rows[y].charAt(x)
          if (pixel === ".") continue
          if (!(pixel in colors)) colors[pixel] = root.pixelColor(pixel)
          if (colors[pixel] === "transparent") continue
          var left = Math.round(x * width / size)
          ctx.fillStyle = colors[pixel]
          ctx.fillRect(left, top, Math.round((x + 1) * width / size) - left, bottom - top)
        }
      }
    }
  }

  onRowsChanged: canvas.requestPaint()
}
