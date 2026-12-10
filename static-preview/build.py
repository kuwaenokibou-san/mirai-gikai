# 公開用の静的ページ（index.html）を作るスクリプト
# 使い方: python static-preview/build.py <data.json のパス>
#   data.json は web/src の council-data.ts から書き出したもの
#   （Next.js 版と同じデータ・同じ見た目の1枚ページを作る）
import json
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
REPO = "https://github.com/kuwaenokibou-san/mirai-gikai"

# トップ画像（web/src/config/hero-image.ts の CURRENT_HERO_IMAGE と合わせる）
HERO = {
    "file": "abiko-hero-ai.jpg",
    "alt": "朝の手賀沼と、水辺の葦、遠くの我孫子のまちなみを描いたイメージ画像",
    "caption": "手賀沼の朝をイメージした画像です（実在の風景そのものではありません）",
    "credit": "AIが生成した画像です（Claude が作成）",
    "ai": True,
}

data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
html = (HERE / "template.html").read_text(encoding="utf-8")
# JSON を <script> に安全に埋め込む（</script> で閉じられないように）
payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
html = (
    html.replace("__DATA__", payload)
    .replace("__REPO__", REPO)
    .replace("__HERO_SRC__", HERO["file"])
    .replace("__HERO_ALT__", HERO["alt"])
    .replace("__HERO_CAPTION__", HERO["caption"])
    .replace("__HERO_CREDIT__", HERO["credit"])
    .replace(
        "__AI_BADGE__",
        '<span class="ai">AIが生成した画像です</span>' if HERO["ai"] else "",
    )
)
out = HERE / "dist"
out.mkdir(exist_ok=True)
(out / "index.html").write_text(html, encoding="utf-8", newline="\n")
shutil.copy(ROOT / "web/public/img" / HERO["file"], out / HERO["file"])
print("built", out / "index.html")
