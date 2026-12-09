import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


# Cada função QML roda num processo próprio: juntas, uma herda o estado do painel da outra
def run_qml(test, function, config_home):
    env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
               QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"), XDG_CONFIG_HOME=config_home)
    result = subprocess.run([
        "/usr/lib/qt6/bin/qmltestrunner", "-input", str(ROOT / "testes" / "painel" / "tst_personalidade.qml"),
        "-o", "-,txt", "PersonalidadeDoPet::" + function],
        env=env, cwd=ROOT, text=True, capture_output=True)
    test.assertEqual(result.returncode, 0, result.stdout + result.stderr)


class PainelPersonagemTests(unittest.TestCase):
    def test_home_has_no_message_balloon(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_home_has_no_message_balloon", temp)

    def test_c3_real_json(self):
        with tempfile.TemporaryDirectory() as temp:
            characters = Path(temp) / "agent-pet" / "characters"
            characters.mkdir(parents=True)
            character = json.loads((ROOT / "characters" / "cat.json").read_text(encoding="utf-8"))
            character["id"] = "custom"
            character["name"] = {"pt": "Meu pet", "en": "My pet"}
            (characters / "custom.json").write_text(json.dumps(character), encoding="utf-8")
            run_qml(self, "test_choosing_user_character", temp)

    def test_screenshot_overlay_dismisses_live_panel(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_screenshot_overlay_dismisses_live_panel", temp)

    def test_cat_blinks_while_awake(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_cat_blinks_while_awake", temp)

    def test_idle_cat_blinks_in_home_panel(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_idle_cat_blinks_in_home_panel", temp)

    def test_all_pets_blink_and_idle_look_respects_animate(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_all_pets_blink_and_idle_look_respects_animate", temp)

    def test_detailed_home_pets_move_with_their_animation_frames(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_detailed_home_pets_move_with_their_animation_frames", temp)

    def test_detailed_art_waits_without_showing_legacy_pixels(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_detailed_art_waits_without_showing_legacy_pixels", temp)

    def test_all_detailed_pets_advance_working_frames(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_all_detailed_pets_advance_working_frames", temp)

    def test_tired_idle_pet_keeps_breathing_animation(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_tired_idle_pet_keeps_breathing_animation", temp)

    def test_petting_gesture(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_petting_gesture", temp)

    def test_picker_draws_characters(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_picker_draws_characters", temp)

    def test_limit_follows_selected_agent(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_limit_follows_selected_agent", temp)

    def test_opening_refreshes_usage_and_limits(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_opening_refreshes_usage_and_limits", temp)

    def test_usage_refreshes_every_five_minutes(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_usage_refreshes_every_five_minutes", temp)

    def test_multiple_monitors_share_single_usage_collector(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_multiple_monitors_share_single_usage_collector", temp)

    def test_stale_working_session_keeps_bar_icon_idle(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_stale_working_session_keeps_bar_icon_idle", temp)

    def test_pet_draws_without_item_per_pixel(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_pet_draws_without_item_per_pixel", temp)

    def test_hidden_pets_stay_still(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_hidden_pets_stay_still", temp)

    def test_daily_summary_is_not_reloaded_without_change(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_daily_summary_is_not_reloaded_without_change", temp)

    def test_panel_texts_use_plain_text(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_panel_texts_use_plain_text", temp)


def read_ppm(path):
    # P6 do Qt: cabeçalho "P6\n<largura> <altura>\n255\n" e RGB
    magic, width, height, maxval, pixels = path.read_bytes().split(maxsplit=4)
    width, height = int(width), int(height)
    pixels = pixels[:width * height * 3]
    return width, height, {tuple(pixels[i:i + 3]) for i in range(0, len(pixels), 3)}


class PetEscalaTests(unittest.TestCase):
    def test_idle_poses_move_appendages_in_detailed_art(self):
        with tempfile.TemporaryDirectory() as temp:
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            rendered = []
            for name in ("idle0", "idle2"):
                output = Path(temp) / f"pets-{name}.ppm"
                result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pets-192.qml"), "--", str(output)],
                                        env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                rendered.append(output.read_bytes().split(maxsplit=4)[4])
            regions = {
                "cat": (150, 125, 191, 181),
                "robot": (75, 9, 120, 48),
                "dog": (140, 118, 190, 180),
                "axolotl": (17, 101, 75, 159),
                "owl": (13, 98, 67, 163),
                "dragon": (8, 52, 61, 126),
            }
            for index, character in enumerate(("computer", "cat", "robot", "dog", "axolotl", "owl", "dragon")):
                if character not in regions:
                    continue
                left, top, right, bottom = regions[character]
                changed = sum(rendered[0][(y * 1344 + index * 192 + x) * 3:(y * 1344 + index * 192 + x) * 3 + 3] !=
                              rendered[1][(y * 1344 + index * 192 + x) * 3:(y * 1344 + index * 192 + x) * 3 + 3]
                              for y in range(top, bottom) for x in range(left, right))
                self.assertGreater(changed, 30, f"{character} não move a parte animada na arte de 192 px")

    def test_working_frames_animate_without_losing_detailed_art(self):
        with tempfile.TemporaryDirectory() as temp:
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            rendered = []
            for name in ("working0", "working1"):
                output = Path(temp) / f"pets-{name}.ppm"
                result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pets-192.qml"), "--", str(output)],
                                        env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                rendered.append(output.read_bytes().split(maxsplit=4)[4])
            regions = ((45, 103, 145, 121), (145, 123, 191, 182), (20, 85, 75, 149),
                       (140, 116, 190, 181), (18, 100, 76, 160), (12, 94, 69, 169),
                       (7, 48, 76, 133))
            for index, character in enumerate(("computer", "cat", "robot", "dog", "axolotl", "owl", "dragon")):
                left, top, right, bottom = regions[index]
                changed = sum(rendered[0][(y * 1344 + index * 192 + x) * 3:(y * 1344 + index * 192 + x) * 3 + 3] !=
                              rendered[1][((y - 4) * 1344 + index * 192 + x + 1) * 3:
                                          ((y - 4) * 1344 + index * 192 + x + 1) * 3 + 3]
                              for y in range(top, bottom) for x in range(left, right))
                self.assertGreater(changed, 30, f"{character} não anima detalhes no trabalho")
                colors = {rendered[1][(y * 1344 + index * 192 + x) * 3:
                                      (y * 1344 + index * 192 + x) * 3 + 3]
                          for y in range(192) for x in range(192)}
                self.assertGreater(len(colors), 100, f"{character} voltou ao desenho ampliado durante o trabalho")

    def test_all_home_pets_use_detailed_192_art(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "pets.ppm"
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pets-192.qml"), "--", str(output)],
                                    env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            magic, width, height, maxval, pixels = output.read_bytes().split(maxsplit=4)
            self.assertEqual((magic, int(width), int(height), maxval), (b"P6", 1344, 192, b"255"))
            for index, character in enumerate(("computer", "cat", "robot", "dog", "axolotl", "owl", "dragon")):
                colors = {pixels[(y * 1344 + x) * 3:(y * 1344 + x) * 3 + 3]
                          for y in range(192) for x in range(index * 192, (index + 1) * 192)}
                self.assertGreater(len(colors), 100, f"{character} ainda usa arte ampliada de 64 pixels")
            def pixel(index, x, y):
                offset = (y * 1344 + index * 192 + x) * 3
                return tuple(pixels[offset:offset + 3])
            computer = pixel(0, 96, 50)
            cat = pixel(1, 96, 50)
            robot = pixel(2, 96, 100)
            dog = pixel(3, 96, 140)
            axolotl = pixel(4, 96, 50)
            owl = pixel(5, 96, 50)
            dragon = pixel(6, 96, 80)
            self.assertTrue(computer[2] > computer[0] and computer[1] > computer[0], "Tela do computador perdeu o ciano")
            self.assertTrue(cat[2] > cat[1] and cat[0] > cat[1], "Chapéu do gato perdeu o roxo")
            self.assertTrue(robot[1] > robot[0] and robot[2] > robot[0], "Rosto do robô perdeu o turquesa")
            self.assertTrue(dog[0] > dog[2] and dog[1] > dog[2], "Cachorro perdeu a pelagem marrom")
            self.assertTrue(axolotl[0] > axolotl[1] and axolotl[1] > 180, "Axolote perdeu o rosa")
            self.assertTrue(owl[0] > owl[2] and owl[1] > owl[2], "Coruja perdeu as penas âmbar")
            self.assertTrue(dragon[0] > dragon[1] * 2, "Dragão perdeu o vermelho")

    def test_all_home_pets_blink_with_detailed_art(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "pets-blink.ppm"
            open_output = Path(temp) / "pets-open.ppm"
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            for target in (output, open_output):
                result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pets-192.qml"), "--", str(target)],
                                        env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            magic, width, height, maxval, pixels = output.read_bytes().split(maxsplit=4)
            open_pixels = open_output.read_bytes().split(maxsplit=4)[4]
            self.assertEqual((magic, int(width), int(height), maxval), (b"P6", 1344, 192, b"255"))
            for index, character in enumerate(("computer", "cat", "robot", "dog", "axolotl", "owl", "dragon")):
                colors = {pixels[(y * 1344 + x) * 3:(y * 1344 + x) * 3 + 3]
                          for y in range(192) for x in range(index * 192, (index + 1) * 192)}
                self.assertGreater(len(colors), 100, f"{character} não mostrou arte detalhada ao piscar")
                changed = sum(pixels[(y * 1344 + x) * 3:(y * 1344 + x) * 3 + 3] !=
                              open_pixels[(y * 1344 + x) * 3:(y * 1344 + x) * 3 + 3]
                              for y in range(55, 115) for x in range(index * 192 + 35, index * 192 + 157))
                self.assertGreater(changed, 100, f"{character} não fechou os olhos")

    def test_axolotl_has_fine_details_at_192_pixels(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "axolotl.ppm"
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pet-detalhes.qml"), "--", str(output)],
                                    env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            magic, width, height, maxval, pixels = output.read_bytes().split(maxsplit=4)
            self.assertEqual((magic, int(width), int(height), maxval), (b"P6", 192, 192, b"255"))
            def pixel(x, y):
                offset = (y * 192 + x) * 3
                return tuple(pixels[offset:offset + 3])
            self.assertEqual(pixel(0, 0), (7, 11, 28), "Arte perdeu a margem transparente")
            self.assertLess(max(pixel(68, 80)), 80, "Olho esquerdo não foi desenhado")
            self.assertLess(max(pixel(121, 80)), 80, "Olho direito não foi desenhado")
            self.assertGreater(min(pixel(96, 135)), 150, "Barriga perdeu a cor clara")

    def test_pet_large_sprite_has_no_blended_edges(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "pet.ppm"
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pet-nitidez.qml"), "--", str(output)],
                                    env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            width, height, colors = read_ppm(output)
            self.assertEqual((width, height), (260, 260))
            self.assertIn((255, 0, 0), colors, "Sprite não foi pintado")
            self.assertEqual(colors - {(255, 0, 0), (0, 255, 0)}, set(), "Borda do sprite está borrada")

    def test_pets_have_top_padding_for_above_head_animation(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "pets.ppm"
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pet-top-margin.qml"), "--", str(output)],
                                    env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            magic, width, height, maxval, pixels = output.read_bytes().split(maxsplit=4)
            self.assertEqual((magic, int(width), int(height), maxval), (b"P6", 1344, 192, b"255"))
            background = bytes((7, 11, 28))
            for x_start in (0, 192, 384, 576, 768, 960, 1152):
                self.assertTrue(all(pixels[(y * 1344 + x) * 3:(y * 1344 + x) * 3 + 3] == background
                                    for y in range(2 if x_start == 0 else 3 if x_start == 768 else 10) for x in range(x_start, x_start + 192)),
                                f"Pet em x={x_start} encosta na borda superior")
                self.assertTrue(any(pixels[(y * 1344 + x) * 3:(y * 1344 + x) * 3 + 3] != background
                                    for y in range(30, 160) for x in range(x_start, x_start + 192)),
                                f"Pet em x={x_start} não apareceu")
            def pixel(x, y):
                offset = (y * 1344 + x) * 3
                return pixels[offset:offset + 3]
            lightning = bytes((255, 229, 72))
            water = bytes((104, 201, 232))
            self.assertGreater(sum(pixel(x, y) == lightning for y in range(3, 20) for x in range(65, 125)), 15,
                               "Computador sem raios acima da cabeça")
            self.assertGreater(sum(pixel(x, y) == water for y in range(12, 31) for x in range(384 + 55, 384 + 137)), 15,
                               "Axolote sem gotas de água")
            self.assertEqual(pixel(768 + 87, 4), bytes((217, 142, 119)), "Cachorro perdeu o coração")
            self.assertEqual(pixel(768 + 96, 20), background, "Coração do cachorro encosta na cabeça")
            owl_heart = bytes((203, 96, 70))
            self.assertGreater(sum(pixel(x, y) == owl_heart for y in range(12, 32) for x in range(960 + 75, 960 + 115)), 10,
                               "Coruja sem coração acima da cabeça no carinho")
            dragon_fire = bytes((255, 124, 28))
            self.assertGreater(sum(pixel(x, y) == dragon_fire for y in range(12, 32) for x in range(1152 + 12, 1152 + 40)), 6,
                               "Dragão sem foguinho lateral no carinho")

    def test_idle_look_dragon_fire_and_intact_robot_face(self):
        with tempfile.TemporaryDirectory() as temp:
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            renders = {}
            for name in ("idle0", "idle1", "working2", "petted1"):
                output = Path(temp) / f"pets-{name}.ppm"
                result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pets-192.qml"), "--", str(output)],
                                        env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                renders[name] = output.read_bytes().split(maxsplit=4)[4]
            bg = bytes((7, 11, 28))
            for index, character in enumerate(("computer", "cat", "robot", "dog", "axolotl", "owl", "dragon")):
                eye_changed = sum(
                    renders["idle0"][(y * 1344 + index * 192 + x) * 3:(y * 1344 + index * 192 + x) * 3 + 3] !=
                    renders["idle1"][((y - 2) * 1344 + index * 192 + x + 1) * 3:
                                     ((y - 2) * 1344 + index * 192 + x + 1) * 3 + 3]
                    for y in range(55, 115) for x in range(50, 145))
                self.assertGreater(eye_changed, 150, f"{character} não move o olhar em idle")
            robot_face_holes = sum(
                renders["working2"][(y * 1344 + 2 * 192 + x) * 3:(y * 1344 + 2 * 192 + x) * 3 + 3] == bg
                for y in range(60, 105) for x in range(42, 150))
            self.assertEqual(robot_face_holes, 0, "Rosto do robô abriu buracos no trabalho")
            owl_shoulder_holes = sum(
                renders["working2"][(y * 1344 + 5 * 192 + x) * 3:(y * 1344 + 5 * 192 + x) * 3 + 3] == bg
                for y in range(105, 128) for x in range(45, 147))
            self.assertEqual(owl_shoulder_holes, 0, "Ombros da coruja descolaram ao bater asas")
            fire_pixels = sum(
                1 for y in range(74, 108) for x in range(25, 78)
                for rgb in (renders["petted1"][(y * 1344 + 6 * 192 + x) * 3:(y * 1344 + 6 * 192 + x) * 3 + 3],)
                if rgb[0] > 210 and rgb[1] > 90 and rgb[2] < 80)
            self.assertGreater(fire_pixels, 120, "Dragão não cospe fogo no carinho")

    def test_all_seven_pets_have_all_four_192px_sprite_frames(self):
        assets_dir = ROOT / "assets" / "192"
        for character in ("computer", "cat", "robot", "dog", "axolotl", "owl", "dragon"):
            for suffix in ("", "-blink", "-active", "-petted"):
                path = assets_dir / f"{character}{suffix}.png"
                self.assertTrue(path.is_file(), f"Sprite ausente: {path.name}")
                header = path.read_bytes()[:24]
                self.assertEqual(header[:8], b"\x89PNG\r\n\x1a\n", f"PNG inválido: {path.name}")
                width = int.from_bytes(header[16:20], "big")
                height = int.from_bytes(header[20:24], "big")
                self.assertEqual((width, height), (192, 192), f"Dimensão inesperada em {path.name}")

    def test_limit_state_animates_alert_and_shake_on_all_pets(self):
        with tempfile.TemporaryDirectory() as temp:
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            renders = {}
            for name in ("limit0", "limit1"):
                output = Path(temp) / f"pets-{name}.ppm"
                result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pets-192.qml"), "--", str(output)],
                                        env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                renders[name] = output.read_bytes().split(maxsplit=4)[4]
            for index, character in enumerate(("computer", "cat", "robot", "dog", "axolotl", "owl", "dragon")):
                right_alert = sum(
                    1 for y in range(6, 32) for x in range(168, 188)
                    for rgb in (renders["limit0"][(y * 1344 + index * 192 + x) * 3:(y * 1344 + index * 192 + x) * 3 + 3],)
                    if rgb[0] > 200 and rgb[1] < 140)
                left_alert = sum(
                    1 for y in range(6, 32) for x in range(8, 28)
                    for rgb in (renders["limit1"][(y * 1344 + index * 192 + x) * 3:(y * 1344 + index * 192 + x) * 3 + 3],)
                    if rgb[0] > 200 and rgb[1] < 160)
                self.assertGreater(right_alert, 30, f"{character} sem alerta de limite no quadro 0")
                self.assertGreater(left_alert, 30, f"{character} sem alerta alternado de limite no quadro 1")

    def test_petted_animation_frames_keep_clear_edges(self):
        with tempfile.TemporaryDirectory() as temp:
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            for frame in range(1, 4):
                output = Path(temp) / f"pets-{frame}.ppm"
                result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pet-top-margin.qml"),
                                         "--", str(frame), str(output)],
                                        env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                magic, width, height, maxval, pixels = output.read_bytes().split(maxsplit=4)
                self.assertEqual((magic, int(width), int(height), maxval), (b"P6", 1344, 192, b"255"))
                background = bytes((7, 11, 28))
                for x_start, top in ((0, 2), (192, 10), (384, 10), (576, 10), (768, 3), (960, 10), (1152, 10)):
                    for y in list(range(top)) + list(range(182, 192)):
                        self.assertTrue(all(pixels[(y * 1344 + x) * 3:(y * 1344 + x) * 3 + 3] == background
                                            for x in range(x_start, x_start + 192)),
                                        f"Quadro {frame}: pet em x={x_start} toca a borda y={y}")

    # Regressão: em escala fracionária (1,25/1,5) o Canvas misturava a borda do pixel com o fundo
    def test_pet_crisp_on_scaled_screen(self):
        for scale in ("1", "1.25", "1.5", "2"):
            with self.subTest(scale=scale), tempfile.TemporaryDirectory() as temp:
                output = Path(temp) / "pet.ppm"
                env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QT_SCALE_FACTOR=scale,
                           QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
                result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pet-escala.qml"), "--", str(output)],
                                        env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                width, height, colors = read_ppm(output)
                self.assertEqual(width, round(24 * float(scale)))
                self.assertIn((255, 0, 0), colors, "Pet não foi pintado")
                self.assertEqual(colors - {(255, 0, 0), (0, 255, 0)}, set(), "Borda borrada")
