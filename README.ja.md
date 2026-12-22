# Pythonのひな形

[English](README.md)

[Crescode](https://github.com/H0td0gd0g/crescode/blob/main/README.ja.md) のプラグインです。設計図から、空の関数が入ったPythonファイルを作ります。

```python
from __future__ import annotations


def login(email: str) -> bool:
    """Signs a user in."""
    # Calls: find_user (app.py)
    raise NotImplementedError
```

## 入れる

1. [skeleton-python.zip](https://github.com/CrescodePlugins/skeleton-python/releases/latest/download/skeleton-python.zip) をダウンロードする
2. Crescodeの右上の「…」→「プラグイン」→「ファイルから追加」で、ZIPを展開せずに選ぶ

## 開発

```sh
node --test       # Node.js 20以上が必要
python3 pack.py   # distにZIPを作る
```

自分のプラグインを作るときは、[plugin-template](https://github.com/CrescodePlugins/plugin-template/blob/main/README.ja.md) から始めてください。

## ライセンス

[Apache License 2.0](LICENSE)
