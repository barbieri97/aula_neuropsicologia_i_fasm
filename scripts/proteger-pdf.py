# /// script
# requires-python = ">=3.10"
# dependencies = ["pikepdf"]
# ///
"""Criptografa PDFs com AES-256 e a senha SENHA_DOCS, do .env, no próprio arquivo.

    uv run scripts/proteger-pdf.py referencias/aula-03/artigo.pdf [outro.pdf ...]

Quem já pede senha é pulado. A senha nunca é impressa. Guarde o original antes: aqui ele é
substituído (a regra está em AGENTS.md, "Material com direitos autorais").
"""
import os
import sys
from pathlib import Path

import pikepdf


def senha() -> str:
    env = Path(__file__).resolve().parent.parent / ".env"
    for linha in env.read_text(encoding="utf-8").splitlines():
        nome, sep, valor = linha.partition("=")
        if sep and nome.strip() == "SENHA_DOCS":
            return valor.strip().strip("\"'")
    return ""


def main() -> int:
    chave = senha()
    if not chave:
        print("SENHA_DOCS está vazia no .env")
        return 1
    if not sys.argv[1:]:
        print(__doc__)
        return 1

    falhas = 0
    for nome in sys.argv[1:]:
        alvo = Path(nome)
        temp = alvo.with_suffix(".protegido.tmp")
        try:
            with pikepdf.open(alvo) as pdf:
                pdf.save(temp, encryption=pikepdf.Encryption(user=chave, owner=chave, R=6))
            os.replace(temp, alvo)
            print(f"✓ {nome}")
        except pikepdf.PasswordError:
            print(f"- {nome}: já pede senha")
        except Exception as erro:  # um PDF ruim não impede os outros
            temp.unlink(missing_ok=True)
            print(f"✗ {nome}: {type(erro).__name__}")
            falhas += 1
    return 1 if falhas else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
