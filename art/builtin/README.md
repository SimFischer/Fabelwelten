# Vorbereitete Bildvarianten

Diese Dateien enthalten dieselben freigestellten Ausdrucksbilder wie die bisher im Browser zugeschnittenen und gerahmten Varianten. Sie wurden aus dem vorhandenen Fabelwelten-Bildmaterial vorbereitet; die Figuren wurden nicht neu gestaltet. WebP-Dateien behalten ihren Alphakanal und ihre bestehenden Sicherheitsränder. Doppelt verwendete Ausdrücke wie „hurt“ und „sad“ verweisen in `builtin-art.mjs` auf dieselbe Datei.

Die beiden JPEG-Dateien ersetzen die früheren SVG-Ausschnitte, die jeweils den vollständigen Hintergrund-Bildbogen eingebettet hatten. Sie enthalten ausschließlich den vorher sichtbaren Bildausschnitt.

Damit hängt die Größe eines neuen Projekts nicht mehr davon ab, ob der Browser selbst WebP kodieren kann. Eine eigene hochgeladene Figur wird weiterhin als eigenes Material erhalten und nicht durch einen Bibliotheksinhalt ersetzt.


Stand 19: Wolf, Eule und Löwe werden aus den vollständigen individuellen Motivgrenzen des ursprünglichen Bildbogens exportiert; keine gleichmäßigen Rasterzeilen. Die Koordinaten stehen in `art/support-slices.json`. Alle zwölf Varianten erhalten einen transparenten Sicherheitsrand. `sprite-repairs.mjs` erkennt alte Bibliotheksdateien anhand ihrer exakten Bytes; nur diese werden beim Öffnen gespeicherter oder importierter Projekte ersetzt. Eigene oder bearbeitete Bilder bleiben erhalten.
