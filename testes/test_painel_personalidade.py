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

    def test_pet_draws_without_item_per_pixel(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_pet_draws_without_item_per_pixel", temp)

    def test_hidden_pets_stay_still(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_hidden_pets_stay_still", temp)

    def test_daily_summary_is_not_reloaded_without_change(self):
        with tempfile.TemporaryDirectory() as temp:
            run_qml(self, "test_daily_summary_is_not_reloaded_without_change", temp)


def read_ppm(path):
    # P6 do Qt: cabeçalho "P6\n<largura> <altura>\n255\n" e RGB
    magic, width, height, maxval, pixels = path.read_bytes().split(maxsplit=4)
    width, height = int(width), int(height)
    pixels = pixels[:width * height * 3]
    return width, height, {tuple(pixels[i:i + 3]) for i in range(0, len(pixels), 3)}


class PetEscalaTests(unittest.TestCase):
    def test_computer_and_robot_have_top_padding(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "pets.ppm"
            env = dict(os.environ, QT_QPA_PLATFORM="offscreen", QML_XHR_ALLOW_FILE_READ="1",
                       QML_IMPORT_PATH=str(ROOT / "testes" / "painel" / "imports"))
            result = subprocess.run(["qml6", str(ROOT / "testes" / "painel" / "pet-top-margin.qml"), "--", str(output)],
                                    env=env, cwd=ROOT, text=True, capture_output=True, timeout=30)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            magic, width, height, maxval, pixels = output.read_bytes().split(maxsplit=4)
            self.assertEqual((magic, int(width), int(height), maxval), (b"P6", 384, 192, b"255"))
            background = bytes((7, 11, 28))
            for x_start in (0, 192):
                self.assertTrue(all(pixels[(y * 384 + x) * 3:(y * 384 + x) * 3 + 3] == background
                                    for y in range(10) for x in range(x_start, x_start + 192)),
                                f"Pet em x={x_start} encosta na borda superior")
                self.assertTrue(any(pixels[(y * 384 + x) * 3:(y * 384 + x) * 3 + 3] != background
                                    for y in range(30, 160) for x in range(x_start, x_start + 192)),
                                f"Pet em x={x_start} não apareceu")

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
