#!/usr/bin/env bash
# Makes the PDFs that the website offers. Needs XeLaTeX and the font Liberation Sans Narrow
set -euo pipefail
cd "$(dirname "$0")"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

make_pdf() {
  xelatex -interaction=nonstopmode -halt-on-error -output-directory "$work" "$1.tex" > "$work/log" ||
    { tail -30 "$work/log"; exit 1; }
  pages=$(pdfinfo "$work/$1.pdf" | awk '/^Pages/ {print $2}')
  [ "$pages" = 1 ] || { echo "$1 has $pages pages, and it has to fit in one"; exit 1; }
  cp "$work/$1.pdf" "../public/$2.pdf"
}

make_pdf en Ariel_Menezes_Resume
make_pdf pt-BR Ariel_Menezes_Curriculo_PT
make_pdf es Ariel_Menezes_Curriculo_ES
