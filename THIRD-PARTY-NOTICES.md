# Third-party notices

`dsh-reader-obsidian-vaults` is a combined and modified derivative work. It
includes code from the two upstream DSH plugins listed below and bundles or
loads the third-party libraries listed afterwards. Each component remains
under its own license; full license texts are shipped in `licenses/`.

## Upstream DSH plugins (MIT)

| Component | Version | Copyright | License | Full text | Upstream |
|---|---|---|---|---|---|
| `dsh-document-reader` | 2.5.0 | Copyright (c) 2026 wangjianghu | MIT | `licenses/dsh-document-reader-LICENSE.txt` | https://www.npmjs.com/package/dsh-document-reader |
| `dsh-obsidian` | 1.0.0 | Copyright (c) 2026 MingZeng | MIT | `licenses/dsh-obsidian-LICENSE.txt` | https://www.npmjs.com/package/dsh-obsidian |

Modifications in this distribution: reader-side Obsidian vault switcher and
folder tree, combined host entry, bundle patch, and simplified sidebar
registration.

## Bundled / loaded third-party libraries

| Library | Where used | License | Copyright | Full text | Upstream |
|---|---|---|---|---|---|
| `markdown-it` | `client.vendor.js` | MIT | Copyright (c) 2014 Vitaly Puzrin, Alex Kocharin | `licenses/markdown-it-LICENSE.txt` | https://github.com/markdown-it/markdown-it |
| `linkify-it` (markdown-it dependency) | `client.vendor.js` | MIT | Copyright (c) 2015 Vitaly Puzrin | `licenses/linkify-it-LICENSE.txt` | https://github.com/markdown-it/linkify-it |
| `mdurl` (markdown-it dependency) | `client.vendor.js` | MIT | Copyright (c) 2015 Vitaly Puzrin, Alex Kocharin | `licenses/mdurl-LICENSE.txt` | https://github.com/markdown-it/mdurl |
| `uc.micro` (markdown-it dependency) | `client.vendor.js` | MIT | Copyright Mathias Bynens | `licenses/uc.micro-LICENSE.txt` | https://github.com/mathiasbynens/uc.micro |
| `entities` | `client.vendor.js`, `client.pdfjs.js` | BSD-2-Clause | Copyright (c) Felix Böhm | `licenses/entities-LICENSE.txt` | https://github.com/fb55/entities |
| `pako` (JSZip dependency) | `client.vendor.js` | MIT | Copyright (C) 2014-2017 Vitaly Puzrin and Andrei Tuputcyn | `licenses/pako-LICENSE.txt` | https://github.com/nodeca/pako |
| `JSZip` 3.10.1 | `client.vendor.js` | MIT OR GPL-3.0-or-later (distributed under the MIT option) | Copyright (c) 2009-2016 Stuart Knightley, David Duponchel, Franz Buchinger, António Afonso | `licenses/jszip-LICENSE.txt` | https://github.com/Stuk/jszip |
| `docx-preview` | `client.vendor.js` | Apache-2.0 | Copyright (c) 2016-2023 Volodymyr Baydalka | `licenses/docx-preview-LICENSE.txt` | https://github.com/VolodymyrBaydalka/docxjs |
| `pdfjs-dist` 4.10.38 | `client.pdfjs.js` loader / npm dependency | Apache-2.0 | Copyright Mozilla and contributors | `licenses/pdfjs-dist-LICENSE.txt` | https://github.com/mozilla/pdf.js |
| `KaTeX` 0.19.1 | `client.katex.js` (JS + stylesheet) | MIT | Copyright (c) 2013-2020 Khan Academy and other contributors | `licenses/katex-LICENSE.txt` | https://github.com/KaTeX/KaTeX |
| KaTeX fonts (referenced by the stylesheet; font binaries are not bundled here) | `client.katex.js` CSS `url(fonts/KaTeX_*.woff2)` | SIL OFL 1.1 | Copyright (c) 2009-2010, Design Science, Inc. (<www.mathjax.org>); Copyright (c) 2014-2018 Khan Academy (<www.khanacademy.org>), with Reserved Font Name KaTeX_Main | `licenses/katex-fonts-OFL-1.1.txt` | https://github.com/KaTeX/KaTeX |
| `punycode.js` | license retained for completeness; not confirmed present in the compiled bundle | MIT | Copyright Mathias Bynens | `licenses/punycode.js-LICENSE.txt` | https://github.com/mathiasbynens/punycode.js |

Note: the upstream `dsh-document-reader` notice describes `docx-preview` as
MIT, but the packaged `docx-preview` distribution carries the Apache-2.0
license; this notice follows the upstream library's own license file.

Office conversion uses the LibreOffice engine shipped with DSH at runtime;
no LibreOffice binaries are bundled in this package.
