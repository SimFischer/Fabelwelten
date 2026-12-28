# Illustrationen für Fabelwelten

Mit dem integrierten OpenAI-Bildwerkzeug erstellte Bildserien, keine extern geladenen Bilder. Die PNG-Originale bleiben im lokalen Arbeitsbestand; Webdateien wurden ohne Änderung der Bildkomposition in JPEG bzw. WebP konvertiert. Transparenz der Figuren bleibt erhalten.

Bildkonzept und Prompts: detaillierte Gouache und feine Tusche, natürliche Tieranatomie, literarische Illustration für die Oberstufe; warme Erdtöne, Salbeigrün, Ocker und Rostrot. Keine Texte im Bild. Jede Serie hat sechs gleich große Felder in drei Spalten und zwei Reihen.

- **esel.jpg:** schwer beladene Esel mit ungeduldigen menschlichen Treibern; Bitte vor Zeus auf einer offenen Marmor-Thronterrasse; zuhörender Zeus; Geste der Verhärtung der Haut; dankende Esel; unveränderte Belastung auf der Landstraße. Gleiche Tiere und gleicher Zeus durch die Folge.
- **fuellen.jpg:** freies junges Pferd bewundert berittene Pferde; Anlegen des roten Zaums; stolzes Vorführen; Erschöpfung unter einem Reiter; Gespräch mit einem älteren Pferd; Blick auf freie Pferde. Gleicher fuchsfarbener Protagonist mit weißem Stirnfleck.
- **tanzbaer.jpg:** Rückkehr aus der Gefangenschaft und Begrüßung; gelernter Tanz vor bewundernder Gruppe; ungeschicktes Nachahmen; Neid und Drohung; Vertreibung; einsamer Bär im Abendwald. Unterscheidbare Bären, vollständige Szenen.
- **backgrounds.jpg:** leere Waldlichtung, offene Thronterrasse, Weide, nächtlicher Wald, kleine Theaterbühne, Landstraße. Keine eingebauten Figuren, für eigene Inszenierungen.
- **characters.webp:** acht freigestellte Figuren in vier Spalten und zwei Reihen: Esel, Zeus, Füllen, Tanzbär, Fuchs, Wolf, Eule, Löwe. Vollständige Körper und transparente Umgebung.

Die älteren vollständigen Szenenbilder dienen ausschließlich als Titelbilder, nicht als Bühnenbilder der Visual Novels. Alle drei Beispielinszenierungen und eigene Projekte kombinieren leere Hintergründe mit einzeln platzierten, freigestellten Figuren. Projektdateien enthalten die Bilder und funktionieren unabhängig vom Webserver. Übergänge, Ausdruckswechsel und Positionsänderungen sind durch die Regie pro Dialogzeile steuerbar; dies sind keine vollständig animierten Figurenfilme.

- **sprites-main.webp:** Esel, Zeus, Pferd und Bär mit je vier Ausdrücken; vier Spalten, vier Reihen.
- **sprites-support.webp:** Fuchs, Wolf, Eule und Löwe mit je vier Ausdrücken; vier Spalten, vier Reihen.
- **sprites-driver.webp:** menschlicher Treiber mit vier Ausdrücken; zwei Spalten, zwei Reihen.
- **sprites-horse.webp:** dasselbe Füllen ohne Zaumzeug und mit rotem Zaumzeug; neutral, traurig, glücklich und wütend; vier Spalten, zwei Reihen. Die erste Reihe wird vor dem Anlegen des Zaums verwendet.
- **sprites-oldbear.webp:** eigenständig gezeichneter älterer Bär mit grauer Schnauze, in vier Haltungen; zwei Spalten, zwei Reihen. Er unterscheidet sich vom Tanzbären.

Alle Figurenserien haben echte Transparenz. Die Zellen werden im Browser als einzelne Bilddaten ausgeschnitten; kleine abgetrennte Randreste benachbarter Zellen werden entfernt.

## Überarbeitung für die große Wiedergabe

Neue leere 16:9-Schauplätze `road-v2.jpg` und `olympus-v2.jpg` ersetzen in „Die Esel“ die quadratischen Atlas-Hintergründe. `sprites-zeus-v2.webp` und `sprites-driver-v2.webp` enthalten je vier Posen im 2×2-Raster mit Blick nach links. Diese ersetzen die Zeus- und Treiberbilder in der Figurenbibliothek. Alle ausgeschnittenen Figuren werden mit transparentem Abstand zu den Rändern in einen einheitlichen Rahmen gesetzt. Details und Prompts: [production-v7.md](production-v7.md).

## Einzelbilder und freie Standflächen

Die vier `bear-*-v3.webp` enthalten den jungen Tanzbären jeweils vollständig in einem eigenen 1024×1536-Pixel-Bild, ohne Rasterausschnitt. Der Browser bettet sie mit transparentem Sicherheitsrand in einen 1000×1200-Pixel-Rahmen ein. `mounted-horse-v3.webp` zeigt ein Pferd mit tatsächlich im Sattel sitzendem Reiter. `forest-v3.jpg` und `pasture-v3.jpg` enthalten keine störenden Objekte im Standbereich der Figuren. Die Blickrichtung kann im Editor über Spiegeln geändert werden. [Dateien und Prompts](production-v8.md).
