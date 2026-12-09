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
  readonly property bool dragonStyle: (definition || loadedDefinition) && (definition || loadedDefinition).style === "dragon-pixel"
  readonly property bool wizardStyle: (definition || loadedDefinition) && (definition || loadedDefinition).style === "wizard-cat"
  readonly property bool blinkable: character === "computer" || character === "cat" || character === "robot" || character === "dog" || character === "axolotl" || wizardStyle || owlStyle || dragonStyle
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
  readonly property bool isBuiltInArt: ["computer", "cat", "robot", "dog", "axolotl", "owl", "dragon"].indexOf(character) >= 0
  readonly property bool highResAsset: Math.max(width, implicitWidth) >= 48 && isBuiltInArt
  readonly property bool eyesClosed: blinking || petState === "sleep" || petState === "focus" || petState === "petted" || petState === "idle" && mood === "cansado"
  readonly property string artVariant: {
    if (petState === "petted") return frame % 2 === 1 ? "-petted" : "-blink"
    if (petState === "sleep") return "-blink"
    if (petState === "focus") return character === "axolotl" && frame % 2 === 1 ? "-petted" : "-blink"
    if (blinking || petState === "idle" && mood === "cansado") return "-blink"
    if (petState === "idle") return idlePose === 2 ? "-active" : ""
    if (petState === "working" || petState === "celebrate" || petState === "done") return frame % 2 === 1 ? "-active" : ""
    if (petState === "attention" || petState === "limit") return frame % 2 === 1 ? "-active" : ""
    return ""
  }
  readonly property int frameCount: Math.max(width >= 64 ? 4 : 0, definition && Number(definition.frames) > 0 ? definition.frames : loadedDefinition && Number(loadedDefinition.frames) > 0 ? loadedDefinition.frames : 2)
  readonly property var rows: Model.petRows(petState, frame, definition || loadedDefinition || character, width >= 160 ? 192 : width >= 64 ? 64 : width >= 32, mood, blinking, idlePose)
  readonly property int gridSize: rows.length
  readonly property int spriteInset: gridSize !== 192 && width >= 64 && (character === "computer" || character === "robot" || character === "axolotl" || character === "cat" || character === "dog" || wizardStyle) ? Math.round(Math.min(width, height) / 16) : 0

  implicitWidth: 16
  implicitHeight: 16
  clip: true

  function pixelColor(pixel) {
    if (owlStyle) {
      var owlColors = { O: "#181416", E: "#2f221f", S: "#57312a", B: "#854a32", H: "#b4744e",
        T: "#da9c68", F: "#f9e5bb", G: "#fff9db", A: "#cf530c", N: "#e97d10",
        I: "#fdb421", Y: "#ffdd45", K: "#144143", W: "#2a726c", V: "#64a289",
        P: "#a5ce96", D: "#6b5b50", C: "#0f0f12", R: "#cb6046", L: "#f2be7f", M: "#a96d49", l: "#6e3f31", m: "#fff1d5", n: "#e6c49c" }
      return owlColors[pixel] || "transparent"
    }
    if (dragonStyle) {
      var dragonColors = { O: "#1a1014", C: "#100c10", S: "#5a1014", D: "#961c1c", B: "#d62828",
        H: "#f04838", L: "#ff785a", E: "#c9a86a", F: "#f5dfb0", G: "#fff8e8",
        K: "#0f4448", W: "#1b7678", V: "#36a49e", T: "#269286", P: "#7ad4c8",
        R: "#e8362a", N: "#ff7c1c", Y: "#ffd83e", I: "#fff49c", M: "#ef6048", l: "#ae2424", m: "#fff9df", n: "#dcc68c" }
      return dragonColors[pixel] || "transparent"
    }
    if (pixel === "O") return paintOutlineColor
    if (pixel === "E" || pixel === "C") return paintInkColor
    if (pixel === "B") return paintBodyColor
    if (pixel === "M") return Qt.lighter(paintBodyColor, 1.12)
    if (pixel === "l") return Qt.darker(paintBodyColor, 1.12)
    if (pixel === "L") return Qt.darker(paintAccentColor, 1.25)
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
    if (pixel === "m") return Qt.lighter(paintFaceColor, 1.1)
    if (pixel === "n") return Qt.darker(paintFaceColor, 1.12)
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
    interval: root.petState === "working" || root.petState === "celebrate" ? 190 : root.petState === "limit" ? 220 : root.petState === "attention" ? 280 : root.width >= 64 && (root.petState === "petted" || root.petState === "done") ? 225 : root.width >= 64 && (root.petState === "focus" || root.petState === "sleep") ? 470 : 0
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
    interval: 160
    onTriggered: root.blinking = false
  }
  Timer {
    id: idleTimer
    objectName: "idleTimer"
    interval: root.mood === "cansado" ? 650 : 800
    running: root.blinkable && root.petState === "idle" && root.width >= 64 && root.animate && root.visible
    repeat: true
    onTriggered: root.idlePose = (root.idlePose + 1) % 4
  }

  Image {
    id: highResSprite
    objectName: "highResSprite"
    x: root.petState === "limit" ? [-3, 3, -3, 3][root.frame % 4]
      : root.petState === "attention" ? [-2, 0, 2, 0][root.frame % 4]
      : root.petState === "working" ? [0, 1, 0, -1][root.frame % 4]
      : root.petState === "petted" ? [0, -1, 0, 1][root.frame % 4]
      : root.petState === "celebrate" ? [0, -1, 1, 0][root.frame % 4]
      : root.petState === "idle" && root.mood !== "cansado" ? [0, 1, 0, -1][root.idlePose % 4] : 0
    y: root.petState === "idle" ? (root.mood === "cansado" ? [0, 2, 0, -2][root.idlePose % 4] : [0, -2, 0, 1][root.idlePose % 4])
      : root.petState === "working" ? [0, -4, 0, -2][root.frame % 4]
      : root.petState === "celebrate" ? [0, -6, 0, -3][root.frame % 4]
      : root.petState === "petted" ? [0, -2, 0, -1][root.frame % 4]
      : root.petState === "limit" ? [0, -2, 0, -2][root.frame % 4]
      : root.petState === "attention" ? [0, -2, 0, -1][root.frame % 4]
      : root.petState === "focus" || root.petState === "sleep" ? [0, 1, 0, -1][root.frame % 4] : 0
    width: parent.width
    height: parent.height
    asynchronous: false
    cache: true
    mipmap: true
    smooth: root.width < 160
    source: root.highResAsset ? Qt.resolvedUrl("assets/192/" + root.character + root.artVariant + ".png") : ""
    visible: root.highResAsset && status === Image.Ready && root.width < 160
    onStatusChanged: detailCanvas.requestPaint()
  }

  Canvas {
    id: detailCanvas
    objectName: "detailCanvas"
    anchors.fill: parent
    visible: root.highResAsset && root.width >= 160 && imageReady
    smooth: false
    antialiasing: false
    readonly property bool imageReady: highResSprite.status === Image.Ready
    readonly property url artSource: highResSprite.source
    readonly property int motionPhase: root.petState === "idle" ? root.idlePose : root.frame
    readonly property string motionState: root.petState
    readonly property string motionMood: root.mood
    readonly property string motionChar: root.character
    onImageReadyChanged: requestPaint()
    onArtSourceChanged: requestPaint()
    onMotionPhaseChanged: requestPaint()
    onMotionStateChanged: requestPaint()
    onMotionMoodChanged: requestPaint()
    onMotionCharChanged: { preloadArt(); requestPaint() }
    onWidthChanged: requestPaint()
    onHeightChanged: requestPaint()
    Component.onCompleted: preloadArt()

    function preloadArt() {
      if (!root.highResAsset) return
      var base = "assets/192/" + root.character
      loadImage(Qt.resolvedUrl(base + ".png"))
      loadImage(Qt.resolvedUrl(base + "-blink.png"))
      loadImage(Qt.resolvedUrl(base + "-active.png"))
      loadImage(Qt.resolvedUrl(base + "-petted.png"))
    }

    function drawEyeShift(ctx, cx, cy, rx, ry, lookDx) {
      ctx.save()
      ctx.beginPath()
      ctx.ellipse(cx - rx, cy - ry, rx * 2, ry * 2)
      ctx.clip()
      ctx.drawImage(highResSprite, lookDx, 0, 192, 192)
      ctx.restore()
    }

    function stamp(ctx, x, y, unit, pattern, palette) {
      for (var py = 0; py < pattern.length; py++) {
        var row = pattern[py]
        for (var px = 0; px < row.length; px++) {
          var key = row.charAt(px)
          if (key === "." || !palette[key]) continue
          ctx.fillStyle = palette[key]
          ctx.fillRect(Math.round(x + px * unit), Math.round(y + py * unit), unit, unit)
        }
      }
    }

    function drawSparkle(ctx, cx, cy, color, core, big) {
      var u = 3
      var pat = big
        ? ["..A..", "..A..", "AAGAA", "..A..", "..A.."]
        : [".A.", "AGA", ".A."]
      var off = big ? 2 * u : u
      stamp(ctx, cx - off, cy - off, u, pat, { A: color, G: core })
    }

    function drawFlameIcon(ctx, x, y, alt) {
      var pat = alt
        ? ["...R.", ".RRN.", "RNYNR", "RYGYR", ".RRR."]
        : ["..R..", ".RNR.", "RNYNR", "RYIYR", ".RNR."]
      stamp(ctx, x, y, 3, pat, { R: "#e8362a", N: "#ff7c1c", Y: "#ffd83e", I: "#fff49c", G: "#fff8e8" })
    }

    function drawAngryBrows(ctx, lx, rx, topY, color) {
      var u = 3
      stamp(ctx, lx, topY, u, ["AA...", ".AAA.", "...AA"], { A: color })
      stamp(ctx, rx, topY, u, ["...AA", ".AAA.", "AA..."], { A: color })
    }

    function drawHeadphones(ctx, lx, rx, topY, h, rim, pad, dot) {
      ctx.fillStyle = rim
      ctx.fillRect(lx, topY, 9, h)
      ctx.fillRect(rx, topY, 9, h)
      ctx.fillStyle = pad
      ctx.fillRect(lx + 3, topY + 3, 5, h - 6)
      ctx.fillRect(rx + 1, topY + 3, 5, h - 6)
      ctx.fillStyle = dot
      ctx.fillRect(lx + 3, topY + 9, 3, 3)
      ctx.fillRect(rx + 3, topY + 9, 3, 3)
    }

    onPaint: {
      var ctx = getContext("2d")
      ctx.clearRect(0, 0, width, height)
      if (!imageReady) return
      var phase = ((root.frame % 4) + 4) % 4
      var pose = ((root.idlePose % 4) + 4) % 4
      var st = root.petState
      var ch = root.character

      ctx.save()
      ctx.scale(width / 192, height / 192)
      ctx.save()
      ctx.translate(highResSprite.x, highResSprite.y)

      // Desenho íntegro do quadro 192x192 (sem recortes nem rotações sobre o sprite)
      ctx.drawImage(highResSprite, 0, 0, 192, 192)

      // Olhar sutil para os lados no idle (poses 1 e 3) quando os olhos estão abertos na pose base
      if (root.artVariant === "" && st === "idle" && root.mood !== "cansado") {
        var lookDx = [0, -2, 0, 2][pose]
        if (lookDx) {
          var eyeMap = {
            computer: [[69, 80, 9, 9], [122, 80, 9, 9]],
            cat:      [[73, 100, 10, 9], [118, 100, 10, 9]],
            robot:    [[70, 80, 9, 9], [121, 80, 9, 9]],
            dog:      [[70, 79, 9, 9], [121, 79, 9, 9]],
            axolotl:  [[68, 81, 9, 9], [123, 81, 9, 9]],
            owl:      [[69, 71, 11, 11], [122, 71, 11, 11]],
            dragon:   [[71, 73, 10, 10], [118, 73, 10, 10]]
          }[ch]
          if (eyeMap) {
            drawEyeShift(ctx, eyeMap[0][0], eyeMap[0][1], eyeMap[0][2], eyeMap[0][3], lookDx)
            drawEyeShift(ctx, eyeMap[1][0], eyeMap[1][1], eyeMap[1][2], eyeMap[1][3], lookDx)
          }
        }
      }

      // Detalhes internos da tela/LED do computador (área plana dentro da tela)
      if (ch === "computer") {
        if (st === "working") {
          ctx.fillStyle = "#c8f3e8"
          ctx.fillRect(52 + phase * 20, 109, 16, 4)
          ctx.fillStyle = "#ffffff"
          ctx.fillRect(66 + phase * 20, 109, 3, 4)
        } else if (st === "focus") {
          for (var bar = 0; bar < 4; bar++) {
            var bh = [4, 9, 6, 11][(bar + phase) % 4]
            ctx.fillStyle = "#5aa8b0"
            ctx.fillRect(68 + bar * 15, 114 - bh, 7, bh)
            ctx.fillStyle = "#e8ffff"
            ctx.fillRect(68 + bar * 15, 114 - bh, 7, 2)
          }
        } else if (st === "sleep") {
          ctx.fillStyle = "#e8ffff"
          ctx.fillRect(62 + phase * 18, 109, 6, 4)
          ctx.fillStyle = ["#79bdc5", "#e8ffff", "#477880", "#79bdc5"][phase]
          ctx.fillRect(117, 133, 12, 4)
        } else if (st === "idle" && (pose === 1 || pose === 3)) {
          ctx.fillStyle = "#e8ffff"
          ctx.fillRect(126, 108, 6, 5)
        } else if (st === "attention" || st === "limit") {
          ctx.fillStyle = phase % 2 === 0 ? "#e06a59" : "#ffe548"
          ctx.fillRect(117, 133, 12, 4)
          if (st === "limit") {
            ctx.fillStyle = phase % 2 === 0 ? "#e06a59" : "#ff9b85"
            ctx.fillRect(58, 109, 76, 4)
          }
        }
      } else if (ch === "robot" && (st === "limit" || st === "attention")) {
        ctx.fillStyle = phase % 2 === 0 ? "#e06a59" : "#ffe548"
        ctx.fillRect(88, 22, 16, 6)
      }

      // Fones no modo foco e sobrancelhas inclinadas no limite/emburrado
      if (st === "focus") {
        if (ch === "cat") drawHeadphones(ctx, 41, 142, 90, 26, "#181428", "#9c70c8", "#ffe548")
        else if (ch === "owl") drawHeadphones(ctx, 32, 151, 58, 28, "#144143", "#2a726c", "#ffdd45")
        else if (ch === "dragon") drawHeadphones(ctx, 48, 135, 58, 24, "#0f4448", "#1b7678", "#ffd83e")
      }
      if (st === "limit" || st === "idle" && root.mood === "emburrado") {
        var browCol = st === "limit" ? "#e06a59" : "#5a3248"
        if (ch === "cat") drawAngryBrows(ctx, 64, 113, 86, browCol)
        else if (ch === "owl") drawAngryBrows(ctx, 59, 118, 52, "#57312a")
        else if (ch === "dragon") drawAngryBrows(ctx, 62, 115, 56, "#1a1014")
        else if (ch === "computer" || ch === "robot" || ch === "dog" || ch === "axolotl") drawAngryBrows(ctx, 62, 115, 63, browCol)
      }

      ctx.restore()

      // Efeitos externos posicionados exclusivamente nas áreas livres fora da silhueta do pet
      var bangPat = [".XX.", "XXXX", "XXXX", ".XX.", ".XX.", "....", ".XX.", ".XX."]
      var notePat = ["...AAA", "...A.A", "...A..", ".AAA..", "AAAA..", ".AA..."]
      var zBigPat = ["AAAAA", "...AA", "..AA.", ".AA..", "AAAAA"]
      var zSmallPat = ["AAA", "..A", ".A.", "AAA"]

      if (st === "petted") {
        if (ch === "computer") {
          var bolts = ["..II.", ".II..", "..I..", ".II..", "II..."]
          var bLeft = 72 + (phase % 2) * 3
          var bRight = 105 - (phase % 2) * 3
          stamp(ctx, bLeft, 3 + (phase >= 2 ? 2 : 0), 3, bolts, { I: "#ffe548" })
          stamp(ctx, bRight, 4 + (phase % 2) * 2, 3, bolts, { I: "#ffe548" })
          ctx.fillStyle = "#fff8d6"
          ctx.fillRect(bLeft + 6, 3 + (phase >= 2 ? 2 : 0), 3, 3)
          ctx.fillRect(bRight + 6, 4 + (phase % 2) * 2, 3, 3)
        } else if (ch === "dog") {
          var dogHeart = ["..AA..AA..", ".AAAAAAAA.", "AAAAAAAAAA", ".AAAAAAAA.", "....AA...."]
          var hTop = 4 + (phase === 1 || phase === 3 ? 1 : 0)
          stamp(ctx, 81, hTop, 3, dogHeart, { A: "#d98e77" })
          if (phase > 0) {
            ctx.fillStyle = "#fff8e8"
            ctx.fillRect(87, hTop + 3, 3, 3)
            if (phase === 1 || phase === 3) {
              ctx.fillRect(75, hTop + 3, 3, 3)
              ctx.fillRect(114, hTop + 3, 3, 3)
            }
          }
        } else if (ch === "axolotl") {
          var dropPat = [".Q.", "QQQ", "QGQ", ".Q."]
          var drops = [[[70, 12], [112, 14]], [[64, 14], [92, 12], [118, 14]],
            [[74, 14], [110, 12]], [[66, 12], [92, 14], [116, 12]]][phase]
          for (var di = 0; di < drops.length; di++) stamp(ctx, drops[di][0], drops[di][1], 3, dropPat, { Q: "#68c9e8", G: "#d8f6ff" })
        } else if (ch === "owl") {
          var owlHeart = [".AA.AA.", "AAAAAAA", "AGAAAAA", ".AAAAA.", "..AAA..", "...A..."]
          stamp(ctx, 86, 12 + (phase % 2) * 2, 3, owlHeart, { A: "#cb6046", G: "#ffdd45" })
        } else if (ch === "cat") {
          var magic = [[24, 34, 164, 26], [30, 24, 156, 36], [20, 30, 168, 22], [28, 20, 160, 34]][phase]
          drawSparkle(ctx, magic[0], magic[1], "#edc43b", "#fff8e0", true)
          drawSparkle(ctx, magic[2], magic[3], "#bca7d0", "#fff8e0", true)
        } else if (ch === "dragon") {
          drawFlameIcon(ctx, 18 + (phase % 2) * 3, 14, phase % 2 === 1)
          drawFlameIcon(ctx, 158 - (phase % 2) * 3, 14, phase % 2 === 0)
        } else {
          drawSparkle(ctx, 20 + (phase % 2) * 4, 24, "#84c8ce", "#ffffff", phase % 2 === 0)
          drawSparkle(ctx, 168 - (phase % 2) * 4, 24, "#ffe548", "#ffffff", phase % 2 === 1)
        }
      } else if (st === "working") {
        if (ch === "axolotl") {
          var bubPat = [".Q.", "QGQ", ".Q."]
          var bubs = [[6, 14, 176, 12], [8, 10, 174, 16], [5, 12, 177, 14], [7, 11, 175, 18]][phase]
          stamp(ctx, bubs[0], bubs[1], 3, bubPat, { Q: "#68c9e8", G: "#ffffff" })
          stamp(ctx, bubs[2], bubs[3], 3, bubPat, { Q: "#68c9e8", G: "#ffffff" })
        } else if (ch === "dragon") {
          drawFlameIcon(ctx, 16 + (phase % 2) * 4, 14, phase % 2 === 0)
          drawFlameIcon(ctx, 160 - (phase % 2) * 4, 14, phase % 2 === 1)
        } else if (ch === "owl") {
          drawSparkle(ctx, 14 + (phase % 2) * 4, 18, "#ffdd45", "#ffffff", phase % 2 === 0)
          drawSparkle(ctx, 176 - (phase % 2) * 4, 18, "#a5ce96", "#ffffff", phase % 2 === 1)
        } else {
          var wp = [[18, 22, 172, 20], [22, 16, 168, 26], [16, 20, 174, 18], [20, 26, 170, 22]][phase]
          var c1 = ch === "cat" ? "#edc43b" : "#84c8ce"
          var c2 = ch === "cat" ? "#bca7d0" : "#ffe548"
          drawSparkle(ctx, wp[0], wp[1], c1, "#ffffff", phase % 2 === 0)
          drawSparkle(ctx, wp[2], wp[3], c2, "#ffffff", phase % 2 === 1)
        }
      } else if (st === "celebrate") {
        if (ch === "dragon") {
          drawFlameIcon(ctx, 16 + (phase % 2) * 4, 14, phase % 2 === 0)
          drawFlameIcon(ctx, 160 - (phase % 2) * 4, 14, phase % 2 === 1)
          drawFlameIcon(ctx, 88, 12 + (phase % 2) * 2, phase % 2 === 0)
        } else {
          var cp = [[16, 18, 174, 18], [22, 14, 168, 22], [14, 22, 176, 16], [20, 16, 170, 24]][phase]
          drawSparkle(ctx, cp[0], cp[1], "#ffe548", "#ffffff", true)
          drawSparkle(ctx, cp[2], cp[3], ch === "cat" ? "#bca7d0" : "#e06a59", "#ffe548", true)
          if (ch !== "cat" && ch !== "robot" && ch !== "computer")
            drawSparkle(ctx, 96 + (phase % 2 ? 6 : -6), 14, "#79bdc5", "#ffffff", false)
        }
      } else if (st === "done") {
        if (ch === "dragon") {
          drawFlameIcon(ctx, 160, 14 + (phase % 2) * 2, phase % 2 === 1)
        } else {
          drawSparkle(ctx, 170 + (phase % 2) * 2, 18, "#ffe548", "#ffffff", phase % 2 === 0)
          drawSparkle(ctx, 20 + (phase % 2) * 2, 22, "#79bdc5", "#ffffff", phase % 2 === 1)
        }
      } else if (st === "attention") {
        stamp(ctx, 170, [10, 7, 10, 6][phase], 3, bangPat, { X: "#e06a59" })
        if (ch === "dragon") drawFlameIcon(ctx, 10 + (phase % 2) * 2, 10, phase % 2 === 1)
        else drawSparkle(ctx, 16, 16 - (phase % 2) * 3, "#e06a59", "#ffffff", phase === 1 || phase === 3)
      } else if (st === "limit") {
        var bangY = [7, 10, 7, 10][phase]
        var bangCol = phase % 2 === 0 ? "#e06a59" : "#ff8a73"
        if (phase % 2 === 0) {
          stamp(ctx, 170, bangY, 3, bangPat, { X: bangCol })
          drawSparkle(ctx, 16, 16, "#e06a59", "#ffe548", true)
        } else {
          stamp(ctx, 10, bangY, 3, bangPat, { X: bangCol })
          drawSparkle(ctx, 176, 16, "#e06a59", "#ffe548", true)
        }
      } else if (st === "focus") {
        stamp(ctx, 162 - (phase % 2) * 3, 20 - phase * 2, 3, notePat, { A: ch === "owl" || ch === "dragon" ? "#a5ce96" : "#84c8ce" })
        if (ch === "dragon") drawFlameIcon(ctx, 16, 18 - (phase % 2) * 2, phase % 2 === 0)
        else drawSparkle(ctx, 20 + phase * 2, 22 - (phase % 2) * 2, "#bca7d0", "#ffffff", false)
      } else if (st === "sleep") {
        stamp(ctx, 158 + (phase % 2) * 3, 22 - phase * 3, 3, zBigPat, { A: "#bca7d0" })
        stamp(ctx, 142, 38 - phase * 2, 3, zSmallPat, { A: "#ffffff" })
      } else if (st === "idle" && root.mood && root.mood !== "normal") {
        if (root.mood === "animado") {
          if (ch === "dragon") drawFlameIcon(ctx, 88, 14, pose % 2 === 0)
          else drawSparkle(ctx, 20, 20, "#ffe548", "#ffffff", true)
        } else if (root.mood === "cansado") {
          stamp(ctx, 154 + (pose % 2) * 3, 22 - pose * 3, 3, zBigPat, { A: "#bca7d0" })
          stamp(ctx, 140, 38 - pose * 2, 3, zSmallPat, { A: "#ffffff" })
        } else if (root.mood === "emburrado") {
          ctx.fillStyle = "#e06a59"
          ctx.fillRect(164, 18, 9, 9)
        }
      }
      ctx.restore()
    }
  }

  // O Canvas legado atende apenas a barra (16px), miniaturas legadas (<48px) e pets personalizados
  Canvas {
    id: canvas
    objectName: "legacyCanvas"
    anchors.fill: parent
    visible: !root.highResAsset
    smooth: false
    // Sem isso, em escala fracionária (1,25/1,5) a borda de cada pixel mistura com o fundo
    antialiasing: false
    readonly property var paintPalette: [root.paintOutlineColor, root.paintInkColor, root.paintBodyColor, root.paintFaceColor, root.paintAccentColor, root.warningColor]
    onPaintPaletteChanged: if (!root.highResAsset) requestPaint()
    onWidthChanged: if (!root.highResAsset) requestPaint()
    onHeightChanged: if (!root.highResAsset) requestPaint()
    onPaint: {
      if (root.highResAsset) return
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
      if (root.petState === "petted" && size >= 64 && (root.character === "computer" || root.character === "dog")) {
        var unit = Math.max(1, Math.round(drawWidth / 64))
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
          var heartTop = Math.max(3, Math.round(inset / 4)) + (phase === 1 || phase === 3 ? 1 : 0)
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

  onRowsChanged: if (!root.highResAsset) canvas.requestPaint()
}
