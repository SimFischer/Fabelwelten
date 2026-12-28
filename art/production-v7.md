# Bildnotizen zur überarbeiteten Esel-Inszenierung

Erstellt mit dem integrierten OpenAI-Bildwerkzeug (kein CLI-Fallback), 28. Dezember 2026. Die erzeugten PNG-Originale bleiben im lokalen Bildbestand erhalten; die Website verwendet WebP und JPEG.

## Dateien im Projekt

- `work/fabelwelten/art/sprites-zeus-v2.webp`: vier vollständig freigestellte Zeus-Posen, Blick nach links.
- `work/fabelwelten/art/sprites-driver-v2.webp`: vier vollständig freigestellte Treiber-Posen, Blick nach links; eine Pose in Schlagbewegung.
- `work/fabelwelten/art/road-v2.jpg`: trockener, breiter Weg ohne Figuren und ohne Wasser.
- `work/fabelwelten/art/olympus-v2.jpg`: freie Marmorterrasse mit leerem Thron im hinteren rechten Bereich.

## Verwendeter Prompt-Satz

Gemeinsamer Stil: detaillierte Gouache und feine Tusche, natürliche Anatomie, warme Ocker-, Elfenbein- und Salbeitöne, literarische Illustration für ältere Schülerinnen und Schüler. Kein Text, keine Bildunterschriften, kein Wasserzeichen.

**Zeus:** Production-ready transparent sprite sheet, exactly four separate full-body depictions of the same Zeus, precise 2 by 2 grid. White curly hair and beard, ivory draped robe with gold edge, sandals. Every pose in clear three-quarter view facing left, addressing donkeys on his left. Top left calmly listening; top right thoughtfully concerned; bottom left kindly explaining with left-facing open palm; bottom right firmly declaring and pointing left. Complete crown of hair, head, hands and feet; generous transparent gutters in each cell; same identity, proportions, clothes and light. Actual alpha transparency, no throne, animals, scenery, floor, labels or overlapping midlines.

**Treiber:** Production-ready transparent sprite sheet, exactly four separate full-body poses of the same ancient donkey driver, precise 2 by 2 grid. Weathered adult man, dark hair and beard, plain brown tunic, leather belt, sandals. In all poses eyes, body and feet clearly face left. Top left neutral, driving switch lowered; top right angry and cruel, lunging left with a thin driving switch in the moment of striking a burdened donkey; bottom left doubtful, switch lowered; bottom right relaxed, looking left. Show only the driver, no donkey, impact or injuries. Entire body and switch fit within each cell, transparent gutters, actual alpha transparency, no background or text.

**Landstraße:** A single empty 16:9 literary visual novel background, detailed gouache and fine ink. Dry broad rural dirt road with flat dusty ground across the entire lower 60 percent of the frame. The horizontal strip around 85 percent image height must be continuous dry ground for separately placed actors. Distant fields, low hills, a few trees and low stone walls at upper edges. Eye-level view, morning light. No people, animals, river, water, bridge, ditch, foreground fence, obstacles, frame or text.

**Olymp:** A single empty 16:9 Olympus throne terrace background, eye-level view, gouache and fine ink, ivory marble and pale sky. Broad continuous level marble floor across the lower 60 percent of the image. Columns only at outer edges, balustrade and mountains behind. A small empty classical gold and ivory throne at the far back right; clear right foreground for Zeus facing left and clear left foreground for donkeys. No steps or pit in foreground, no water, nested buildings, people, god, animals, statues, frame or text.

## Einbindung

Die Figurenblätter werden in vier Zellen getrennt. Der sichtbare Ausschnitt wird vollständig mit transparentem Rand in einen 600 × 720 Pixel großen Rahmen gesetzt, mit gleicher Fußlinie. Bühnenbild und Figuren bleiben getrennte Ebenen; sie werden nicht zu fertigen Szenenbildern zusammengebacken.
