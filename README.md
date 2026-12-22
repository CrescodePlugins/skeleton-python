# Python skeleton

[日本語](README.ja.md)

A plugin for [Crescode](https://github.com/H0td0gd0g/crescode). Creates Python files with empty functions from the design.

```python
from __future__ import annotations


def login(email: str) -> bool:
    """Signs a user in."""
    # Calls: find_user (app.py)
    raise NotImplementedError
```

## Install

1. Download [skeleton-python.zip](https://github.com/CrescodePlugins/skeleton-python/releases/latest/download/skeleton-python.zip)
2. In Crescode, open "…" at the top right, choose Plugins, then Add from file, and pick the ZIP as it is

## Develop

```sh
node --test       # needs Node.js 20 or later
python3 pack.py   # makes the ZIP in dist
```

To write a plugin of your own, start from [plugin-template](https://github.com/CrescodePlugins/plugin-template).

## License

[Apache License 2.0](LICENSE)
