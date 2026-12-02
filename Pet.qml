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
  property int idlePose: 0
  property bool blinking: false
  property int blinkCycle: 0
  readonly property bool owlStyle: (definition || loadedDefinition) && (definition || loadedDefinition).style === "owl-pixel"
  readonly property bool wizardStyle: (definition || loadedDefinition) && (definition || loadedDefinition).style === "wizard-cat"
  readonly property bool blinkable: character === "computer" || character === "cat" || character === "robot" || character === "dog" || character === "axolotl" || wizardStyle || owlStyle
  readonly property var naturalPalette: width >= 32 || character === "cat" || wizardStyle ? ({
    computer: { outline: "#735e54", ink: "#24323b", body: "#bda48d", face: "#8ac5c7", accent: "#e3a16f" },
    cat: { outline: "#100e20", ink: "#171426", body: "#29253f", face: "#fff2a0", accent: "#754397" },
    robot: { outline: "#435668", ink: "#263746", body: "#9aafba", face: "#84c8ce", accent: "#efb47c" },
    dog: { outline: "#6d4938", ink: "#302c2a", body: "#ad7957", face: "#eac5a0", accent: "#d98e77" },
    axolotl: { outline: "#92737e", ink: "#352f3c", body: "#f7d6d4", face: "#fff0e7", accent: "#ca8eaa" }
  })[wizardStyle ? "cat" : character] || null : null
  readonly property color paintOutlineColor: naturalPalette ? naturalPalette.outline : outlineColor
  readonly property color paintInkColor: naturalPalette ? naturalPalette.ink : inkColor
  readonly property color paintBodyColor: naturalPalette ? naturalPalette.body : bodyColor
  readonly property color paintFaceColor: naturalPalette ? naturalPalette.face : faceColor
  readonly property color paintAccentColor: naturalPalette && petState !== "attention" && petState !== "limit" ? naturalPalette.accent : accentColor
  // Falso para pets fora da tela (painel fechado); escondido também não anima
  property bool animate: true
  readonly property int frameCount: Math.max(width >= 64 ? 4 : 0, definition && Number(definition.frames) > 0 ? definition.frames : loadedDefinition && Number(loadedDefinition.frames) > 0 ? loadedDefinition.frames : 2)
  readonly property var rows: Model.petRows(petState, frame, definition || loadedDefinition || character, width >= 64 ? 64 : width >= 32, mood, blinking, idlePose)
  readonly property int gridSize: rows.length
  readonly property int spriteInset: width >= 64 && (character === "computer" || character === "robot" || character === "axolotl" || character === "cat" || character === "dog" || wizardStyle) ? Math.round(Math.min(width, height) / 16) : 0

  implicitWidth: 16
  implicitHeight: 16
  clip: true

  function pixelColor(pixel) {
    if (owlStyle) {
      var owlColors = { O: "#181416", E: "#2f221f", S: "#57312a", B: "#854a32", H: "#b4744e",
        T: "#da9c68", F: "#f9e5bb", G: "#fff9db", A: "#cf530c", N: "#e97d10",
        I: "#fdb421", Y: "#ffdd45", K: "#144143", W: "#2a726c", V: "#64a289",
        P: "#a5ce96", D: "#6b5b50", C: "#0f0f12", R: "#cb6046", L: "#f2be7f" }
      return owlColors[pixel] || "transparent"
    }
    if (pixel === "O") return paintOutlineColor
    if (pixel === "E" || pixel === "C") return paintInkColor
    if (pixel === "B") return paintBodyColor
    if (pixel === "H") return Qt.lighter(paintBodyColor, 1.18)
    if (pixel === "S") return Qt.darker(paintBodyColor, 1.4)
    if (pixel === "T") return Qt.lighter(paintBodyColor, 1.08)
    if (pixel === "U") return Qt.darker(paintBodyColor, 1.13)
    if (pixel === "I") return "#ffe548"
    if (pixel === "Q") return "#68c9e8"
    if (pixel === "J") return "#4d3569"
    if (pixel === "K") return "#121021"
    if (pixel === "N") return "#a77862"
    if (pixel === "P") return "#bca7d0"
    if (pixel === "Y") return "#edc43b"
    if (pixel === "F") return paintFaceColor
    if (pixel === "G") return Qt.lighter(paintFaceColor, 1.25)
    if (pixel === "D") return Qt.darker(paintFaceColor, 1.35)
    if (pixel === "R") return Qt.rgba(paintBodyColor.r * 0.65 + warningColor.r * 0.35, paintBodyColor.g * 0.65 + warningColor.g * 0.35, paintBodyColor.b * 0.65 + warningColor.b * 0.35, 1)
    if (pixel === "V") return Qt.lighter(paintAccentColor, 1.3)
    if (pixel === "W") return Qt.darker(paintAccentColor, 1.3)
    if (pixel === "A" || pixel === "Z") return paintAccentColor
    if (pixel === "X") return warningColor
    return "transparent"
  }

  onCharacterChanged: {
    frame = 0
    idlePose = 0
  }

  FileView {
    path: root.definition ? "" : Qt.resolvedUrl("characters/" + root.character + ".json").toString().replace("file://", "")
    printErrors: false
    onLoaded: root.loadedDefinition = Model.characterFromJson(text(), root.character + ".json")
    onLoadFailed: root.loadedDefinition = null
  }

  onPetStateChanged: {
    frame = 0
    idlePose = 0
    blinking = false
    blinkEnd.stop()
  }

  onAnimateChanged: {
    if (!animate) {
      idlePose = 0
      blinking = false
      blinkEnd.stop()
    }
  }

  Timer {
    interval: root.petState === "working" || root.petState === "celebrate" ? 280 : root.petState === "attention" || root.petState === "limit" ? 420 : root.width >= 64 && root.petState === "petted" ? 350 : root.width >= 64 && (root.petState === "focus" || root.petState === "sleep") ? 650 : 0
    running: interval > 0 && root.animate && root.visible
    repeat: true
    onTriggered: root.frame = (root.frame + 1) % (root.petState === "celebrate" ? Math.max(2, root.frameCount) : root.frameCount)
  }

  Timer {
    id: blinkTimer
    objectName: "blinkTimer"
    interval: 2200
    running: root.blinkable && (root.petState === "working" || root.petState === "idle" && root.mood !== "cansado") && root.width >= 64 && root.animate && root.visible
    repeat: true
    onTriggered: {
      root.blinking = true
      blinkEnd.restart()
      if (interval >= 1000) {
        var rhythm = [2600, 1700, 3200, 2100]
        interval = rhythm[root.blinkCycle % rhythm.length]
        root.blinkCycle++
      }
    }
  }
  Timer {
    id: blinkEnd
    interval: 180
    onTriggered: root.blinking = false
  }
  Timer {
    id: idleTimer
    objectName: "idleTimer"
    interval: 1400
    running: root.blinkable && root.petState === "idle" && root.mood !== "cansado" && root.width >= 64 && root.animate && root.visible
    repeat: true
    onTriggered: root.idlePose = (root.idlePose + 1) % 4
  }

  // Um só Canvas: um item por pixel custava ~20% de CPU com o pet animando
  Canvas {
    id: canvas
    anchors.fill: parent
    // Sem isso, em escala fracionária (1,25/1,5) a borda de cada pixel mistura com o fundo
    antialiasing: false
    readonly property var paintPalette: [root.paintOutlineColor, root.paintInkColor, root.paintBodyColor, root.paintFaceColor, root.paintAccentColor, root.warningColor]
    onPaintPaletteChanged: requestPaint()
    onWidthChanged: requestPaint()
    onHeightChanged: requestPaint()
    onPaint: {
      var ctx = getContext("2d")
      ctx.clearRect(0, 0, width, height)
      var rows = root.rows, size = root.gridSize, colors = {}
      var inset = root.spriteInset, drawWidth = width - 2 * inset, drawHeight = height - 2 * inset
      for (var y = 0; y < size; y++) {
        var top = inset + Math.round(y * drawHeight / size), bottom = inset + Math.round((y + 1) * drawHeight / size)
        var start = 0, current = "."
        for (var x = 0; x <= size; x++) {
          var pixel = x < size ? rows[y].charAt(x) : "."
          if (pixel === current) continue
          if (current !== ".") {
            if (!(current in colors)) colors[current] = root.pixelColor(current)
            if (colors[current] !== "transparent") {
              var left = inset + Math.round(start * drawWidth / size)
              ctx.fillStyle = colors[current]
              ctx.fillRect(left, top, inset + Math.round(x * drawWidth / size) - left, bottom - top)
            }
          }
          start = x
          current = pixel
        }
      }
      if (root.petState === "petted" && size === 64 && (root.character === "computer" || root.character === "dog")) {
        var unit = Math.max(1, Math.round(drawWidth / size))
        var phase = root.frame % 4
        if (root.character === "computer") {
          var bolts = ["..II.", ".II..", "..I..", ".II..", "II..."]
          var boltLeft = Math.round(width / 2) - 8 * unit + (phase % 2) * unit
          var boltRight = Math.round(width / 2) + 3 * unit - (phase % 2) * unit
          ctx.fillStyle = root.pixelColor("I")
          for (var boltY = 0; boltY < bolts.length; boltY++) for (var boltX = 0; boltX < 5; boltX++)
            if (bolts[boltY].charAt(boltX) === "I") {
              ctx.fillRect(boltLeft + boltX * unit, 2 + (phase >= 2 ? 1 : 0) + boltY * unit, unit, unit)
              ctx.fillRect(boltRight + boltX * unit, 3 + (phase % 2) + boltY * unit, unit, unit)
            }
          ctx.fillStyle = root.pixelColor("G")
          ctx.fillRect(boltLeft + 2 * unit, 2 + (phase >= 2 ? 1 : 0), unit, unit)
          ctx.fillRect(boltRight + 2 * unit, 3 + (phase % 2), unit, unit)
        } else {
          var heart = ["..AA..AA..", ".AAAAAAAA.", "AAAAAAAAAA", ".AAAAAAAA.", "....AA...."]
          var heartLeft = Math.round((width - 10 * unit) / 2)
          var heartTop = Math.max(1, Math.round(inset / 4)) + (phase === 1 || phase === 3 ? 1 : 0)
          ctx.fillStyle = root.paintAccentColor
          for (var heartY = 0; heartY < heart.length; heartY++) for (var heartX = 0; heartX < 10; heartX++)
            if (heart[heartY].charAt(heartX) === "A") ctx.fillRect(heartLeft + heartX * unit, heartTop + heartY * unit, unit, unit)
          if (phase > 0) {
            ctx.fillStyle = root.pixelColor("G")
            ctx.fillRect(heartLeft + 2 * unit, heartTop + unit, unit, unit)
            if (phase === 1 || phase === 3) {
              ctx.fillRect(heartLeft - 2 * unit, heartTop + unit, unit, unit)
              ctx.fillRect(heartLeft + 11 * unit, heartTop + unit, unit, unit)
            }
          }
        }
      }
    }
  }

  onRowsChanged: canvas.requestPaint()
}
