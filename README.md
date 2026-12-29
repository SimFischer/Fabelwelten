# Stand 19 – vollständige Figurenkonturen

Alle zwölf Ausdrücke von Eule, Löwe und Wolf aus dem intakten Originalbogen neu exportiert. Sicherheitsrand und Einzelmotivgrenzen verhindern abgeschnittene Köpfe und Ohren. Bereits gespeicherte Projekte erhalten beim Öffnen die korrigierten Bibliotheksbilder, sofern die alten Bilder unverändert sind. Der KI-Prompt fordert vollständige Kopfkonturen, Ohren und Mähnen mit einer Prüfung jeder einzelnen Variante.

# Stand 18 – Mitmach-Tutorial ohne Videos

Die direkte Schrittführung ersetzt die Videos. Einheitliche Schauplatznamen, normale Feldanordnung mit Hinweisen oberhalb, sichtbarer Erzählertext und ausführliche Regiehilfe erklären die Bedienung. Die zweite Szene übernimmt zunächst den bisherigen Hintergrund; erst die eigene Auswahl „Auf dem Stallhof“ schließt den Schritt ab. Am Ende des Players führt ein beschrifteter Button zum Tutorial, Editor oder zur Fabelbühne zurück.

# Stand 17 – scharfe Tutorial-Aufnahmen

Alle zehn Clips und Vorschaubilder neu in 1920 × 1200 Pixeln erstellt. Die Aufnahmeansicht lässt Regie-Pfeilen und Feldern eigene Innenabstände, blendet temporäre Hinweise aus und bewahrt das Seitenverhältnis der Editoraufnahme.

# Fabelwelten

## Stand 16 · visuell geführtes Mitmach-Tutorial

Jeder der zehn Schritte enthält eine kurze stumme MP4-Demonstration mit bewegtem Zeiger und Tippmarkierungen. Die Clips zeigen die tatsächlichen Bedienelemente und Zustandswechsel des Editors. Sie können wiederholt, pausiert oder zugunsten des direkten Ausprobierens geschlossen werden. Danach führt die Ansicht zum automatisch hervorgehobenen Bedienelement.

Die Markierung reagiert auf die Eingaben. Im Regieschritt wandert sie vom Öffnen über die Figurenwahl und Ausdrucksänderung zur Bestätigung. Erfolgreich ausgeführte Aktionen erhalten direkt an der Stelle eine Rückmeldung mit einer Weiter-Schaltfläche. Die Übung bleibt eine Arbeit am echten Projekt; die Videos führen keine Aktionen am Schülerprojekt aus.

Die Hinweise stehen im normalen Seitenfluss. Die Bühnenvorschau wird dadurch nicht wieder fixiert. Bei reduzierter Bewegung werden die Clips nicht automatisch gestartet und die Markierungen bleiben statisch. Die Videos sind Website-Ressourcen und werden nicht in die Projektdateien eingebettet.

## Stand 15 · Rückmeldungen vom iPad

- Die Bühnenvorschau scrollt auf allen Bildschirmgrößen mit der Seite und bleibt nicht über den Eingabefeldern stehen.
- Die MB-Anzeige wurde entfernt. Mitgelieferte Figuren und die früher aus einem Bildbogen zusammengesetzten Hintergründe liegen nun als vorbereitete Einzeldateien vor. Beim Öffnen werden sie nicht mehr browserabhängig neu kodiert. Das Projektformat bleibt eine eigenständige JSON-Datei mit eingebetteten Bildern; dieselbe Figur wird in mehreren Szenen über ihre Kennung wiederverwendet.
- Ein Mitmach-Tutorial baut „Das Füllen“ in zehn Schritten auf, vom Schauplatz über Figur, Spiegelung und Regie bis zur Konfliktszene mit Zaum. Es erstellt eine eigene Übungskopie. Pause, Fortsetzen und ein Blick auf das vollständige Beispiel sind möglich.
- Wärmere Eingabefelder und einheitliche aktive Zustände; native blaue iPad-Schaltflächentexte werden durch die vorhandenen Braun-/Ockertöne ersetzt.
- Projektdateien speichern jetzt zusätzlich den Arbeitsbereich, die ausgewählte Szene/Dialogzeile/Figur, die Bildprompt-Eingaben und den Tutorial-Fortschritt. Beim Import oder Öffnen eines gespeicherten Werkes wird dieser Zustand wiederhergestellt. Ältere Dateien ohne diese Angaben bleiben lesbar.

## Stand 12 · vollständiger Arbeits- und Abgabeweg

- **Abgabe prüfen:** offene Planung, fehlende Bilder und Begründungen, leere Texte, widersprüchliche Enden, Erreichbarkeit und Bühnenränder. Hinweise lassen sich direkt im passenden Arbeitsschritt öffnen.
- **Textvergleich:** Manuskript und Bühnenfassung nebeneinander; begründete Bearbeitungen bleiben möglich. Der Bühnentext kann nach Bestätigung als Manuskript übernommen werden.
- **Dateien:** kompakter JSON-Download mit derselben 35-MB-Grenze wie der Import, Größenanzeige, Bereinigung ungenutzter Bilder und bestätigte WebP-Verkleinerung mit erhaltener Transparenz.
- **Regie:** Figuren zusätzlich direkt ziehen und über den Eckgriff skalieren (auch mit Pfeiltasten), kompakte Vorschau, Auftritte/Abgänge, mehrere Figurenänderungen pro Textstelle und einstellbare Bewegungsdauer. Die bisherigen `stageDirection`-Einträge bleiben kompatibel; weitere Änderungen stehen in `stageDirections[]`.
- **Schauplätze:** hinzufügen, benennen, beschreiben, Bild austauschen und entfernen; Bildausschnitt und Einpassung je Szene. Szenengruppen und Farbmarkierungen können bearbeitet werden.
- **Schreiben und Zusammenarbeit:** freiwillige Planungsschritte mit kurzen oder vertieften Fragen, kriterienspezifisches Partnerfeedback und individuelle Gruppenbeiträge. Gemeinsames gleichzeitiges Online-Bearbeiten ist nicht enthalten.
- **Bewertung:** gesonderter Lehrkraftbogen gemäß vorhandenem Fabel-Slam-Raster (4/4/3/4 Punkte), Kriterienbelege und Gesamtrückmeldung. Eine Summe erscheint erst bei vollständiger Bewertung. Der mündliche Vortrag wird gesondert beobachtet. Bewertungen sind editierbare Einträge in der Projektdatei, kein geschütztes Notenverwaltungssystem.
- **Exporte:** Werkbericht mit veränderten Zwischenzuständen, Partnerfeedback und Einzelbeiträgen; gesonderter Bewertungs-PDF-Bericht; spielbare HTML; PPTX als statisches Storyboard sämtlicher Szenen mit lesbar aufgeteilten längeren Texten. Der PDF-Weg verwendet den Druckdialog des Browsers.
- Die drei Beispielprojekte enthalten zusätzlich modellhafte Begründungen. Ihre vollständigen Originaltexte bleiben unverändert. Eigene neue Projekte werden nicht mit fertigen Deutungen ausgefüllt.

`visible` ist bei Bühnenfiguren standardmäßig wahr. Regie kann `visible`, `durationMs` sowie die bisherigen Position-/Ausdrucksfelder verändern. Import, Vorschau, eigenständige HTML, PDF und PPTX verwenden dieselbe Reihenfolge der kumulativen Änderungen. Der ursprüngliche VN-Editor wertet diese Erweiterungen weiterhin nicht aus.

**Fabeln erleben. Moral hinterfragen. Geschichten gestalten.**

Eine eigenständige Website für die Fabeleinheit im Deutschunterricht des E-Jahrgangs. Ohne Anmeldung, KI-Dienst, externe Schriftarten oder Serverdatenbank.

## Die drei Bereiche

- **Fabelbühne:** vollständige Inszenierungen von Lessings „Die Esel“ sowie Gellerts „Das Füllen“ sowie Lessings „Der Tanzbär“ (1753), mit Denkpausen und vollständigem Originaltext.
- **Moralabor:** eigene Lehre formulieren, Textbelege auswählen und erläutern, ausdrücklich erfundene Gegenmodelle vergleichen, Bildebene und Sachebene verbinden. Keine automatische Bewertung freier Antworten.
- **Slam-Atelier:** planen, schreiben, mit der Textlupe überarbeiten und in einer Visual Novel inszenieren. Figuren, Mimik, Blickrichtung durch Spiegeln, Position, Größe, Hintergründe, eigene Bilder, Dialoge und optionale Verzweigungen sind bearbeitbar.

„Meine Werke“ enthält die lokalen Projekte. Die Lehrkraft kann eingesammelte Projektdateien importieren und nacheinander vorführen.

## Starten

Auf GitHub Pages: `https://simfischer.github.io/Fabelwelten/` (nach Aktivierung von Pages).

Lokal mit Node.js ab Version 20:

```sh
npm start
```

Dann `http://127.0.0.1:4173` öffnen. Keine Installation von Paketen erforderlich. Wegen ES-Modulen die Website über einen Webserver öffnen, nicht durch Doppelklick auf `index.html`. Exportierte **Spiel-HTML-Dateien** sind dagegen für den direkten Offline-Aufruf vorgesehen.

## Speichern und Abgeben

1. Das Atelier speichert Projekte automatisch in IndexedDB auf diesem Browser/Gerät.
2. Regelmäßig eine **Projektdatei (.vnproj.json)** herunterladen. Browserdaten können gelöscht werden und sind kein Backup.
3. Die Projektdatei über den vereinbarten schulischen Abgabeweg an die Lehrkraft senden.
4. Die Lehrkraft öffnet sie unter „Meine Werke → Projektdatei öffnen“. Ein Import erzeugt eine neue lokale Kopie und überschreibt keine andere Arbeit.
5. „Spielbare HTML“ exportiert eine eigenständige Datei mit Bildern und Player, ohne externe Abhängigkeiten. Die exportierte HTML enthält die Inszenierung; für die weitere Bearbeitung die Projektdatei aufbewahren. Tablets führen HTML-Dateien in ihrer Dateivorschau nicht immer aus; dafür die Website-Vorschau nutzen.

Es gibt keine zentrale Online-Speicherung, Übermittlung, Konten oder Klassenverwaltung. Auf gemeinsam genutzten Geräten gilt die Speicherung für dasselbe Browserprofil. Für die Abgabe keine unnötigen persönlichen Daten verwenden.

## Kompatibilität zum bestehenden Editor

Das Dateiformat verwendet die Kernstruktur aus [SimFischer/projekt-vn](https://github.com/SimFischer/projekt-vn):

```text
characters[]  id, name, color, sprites
backgrounds[] id, name, imageDataUrl
slides[]      id, name, backgroundId, charactersOnStage, dialogueLines,
              choices?, nextSlideId?, isEnding?
dialogueFontSizePx
```

Fabelwelten ergänzt `fabelwelten` mit Titel, Thema, Tierrollen, Lehre, Pointe, Manuskript, Reflexion und Textlupe. Der vorhandene Editor kann die Kernstruktur laden und abspielen, zeigt die zusätzlichen Planungsfelder jedoch nicht an. Beim Speichern in anderen Editoren können diese Zusatzfelder verloren gehen. Die Originaldatei aus Fabelwelten deshalb behalten.

Bilder sind eingebettet. Beim Import werden Struktur, Referenzen, Größen und Bilddaten geprüft. Externe Bild-URLs und aktive SVG-Inhalte werden abgelehnt. Pro Projekt gelten maximal 150 Szenen, 60 Figuren, 60 Hintergründe; pro Szene höchstens 200 Dialogzeilen, 20 Figuren und 20 Entscheidungen. Importdateien maximal 35 MB. Neue Bilder werden lokal auf maximal 1600 Pixel Kantenlänge verkleinert.

## Veröffentlichung

In **Settings → Pages → Build and deployment → Source** einmal **GitHub Actions** wählen. Der Workflow `.github/workflows/pages.yml` führt Tests aus und veröffentlicht die statischen Dateien. Alternativ ist das Repository auch ohne Build-System per **Deploy from a branch → main / (root)** nutzbar; dann den Actions-Workflow deaktivieren, damit nicht zwei Veröffentlichungswege konkurrieren.

## Prüfen

```sh
npm test
```

Die Tests prüfen Import und Roundtrip, eingebettete Bilder, ungültige Verweise, Dialog-/Entscheidungsabläufe, Szenenenden, das Entfernen von Szenen und das sichere Einbetten von Texten in die exportierte HTML-Datei. Der Entwicklungsserver ist nur an `127.0.0.1` gebunden.

## Inhalte und Herkunft

Literarische Texte aus den bereitgestellten Unterrichtsfassungen der gemeinfreien Originalwerke. „Der Tanzbär“ folgt der von der Lehrkraft nachgereichten Fassung von **Lessing (1753)**. Die Originaltexte stehen zum Nachlesen bereit; erfundene Gegenmodelle sind im Moralabor gekennzeichnet. Die Aufgaben sind für diese Website neu formuliert; sie orientieren sich an der Unterrichtsplanung und Lessings Fabeltheorie. Die Textlupe übernimmt die inhaltlichen Kriterien der Fabel-Slam-Aufgabe, keine automatische Benotung.

Die Farbpalette orientiert sich an der Fabel-Slam-Präsentation. Palatino für Lesetexte und Überschriften sowie Segoe UI für Dialoge und Bedienelemente werden lokal vom Gerät verwendet. Originale Vektorgrafiken werden in `assets.mjs` erzeugt. Projektstruktur und Abspielverhalten sind an den vorhandenen Editor angepasst, dessen Originaldateien unverändert bleiben. Keine fremden Unterrichtskommentare, Präsentationen oder personenbezogenen Angaben sind Teil der Website.

GitHub Pages kann technische Zugriffsdaten verarbeiten. Fabelwelten selbst nutzt kein Tracking und übermittelt keine Eingaben. 


## Getrennte Visual-Novel-Ebenen

Die Fabelvorlagen verwenden figurenfreie Hintergründe und einzelne transparente Figuren. Jede Bibliotheksfigur besitzt mindestens vier Ausdrücke. Beim Esel und Füllen gibt es zusätzlich die Auswahl Geschunden / erschöpft. Figuren können in jeder Szene positioniert und skaliert sowie über ihre Ebene nach hinten oder vorne gelegt werden. Dialogzeilen können optional stageDirection mit characterId, expression, xPct, yPct, sizePct und layer enthalten. Diese Regie gilt ab der jeweiligen Zeile. Der Player hebt die sprechende Figur hervor und interpoliert Positions- und Größenänderungen. Die zusätzlichen Regiefelder werden nur in Fabelwelten ausgewertet; im ursprünglichen Editor bleiben Grundszene und Dialoge nutzbar.

Die vollständigen Szenenbilder der früheren Version werden in der Fabelbühne nicht mehr als Hintergründe verwendet. Alte gespeicherte Kopien werden nicht automatisch verändert; die aktualisierte Vorlage von der Fabelbühne neu öffnen.

## KI-Prompt-Baukasten

Im Atelier unter KI-Prompts, über die Bildwerkstatt-Verknüpfungen oder direkt über #bildwerkstatt erreichbar, auch ohne geöffnetes Projekt. Vorlagen für Figuren und figurenfreie Bühnenbilder. Ausgefüllt werden Motiv, Ausdrucksvarianten, feste Merkmale, Blickrichtung und Bildstil bzw. Schauplatz, Licht und Stimmung. Ausgabe als bearbeitbarer Text mit Kopieren und TXT-Download. Figurenprompts verlangen separate PNG-Dateien mit Alphakanal und konsistenter Identität; Einzelprompts je Gefühl sind auswählbar. Bühnenbildprompts verlangen freie Spielfläche und enthalten keine Figuren. Hier werden ausschließlich Texte lokal vorbereitet, keine Bilder erzeugt oder Daten an einen KI-Anbieter übertragen. Bei verweigertem Clipboard-Zugriff wird der Text zum manuellen Kopieren markiert. Eigene Ergänzungen im fertigen Prompt lassen sich über Aus Angaben neu erstellen auf die Formularvorlage zurücksetzen.


## Figuren und Regie prüfen

Im Atelier unter **Figuren**: eigene Figuren erstellen, benennen, duplizieren und entfernen; eigene Ausdrücke hinzufügen, umbenennen, mit Bildern versehen und entfernen. Umbenennen aktualisiert alle Szenen und Regieanweisungen. Entfernen einer Figur erhält ihre Dialogtexte als Erzählertext. Ein neues Ausdrucksfeld zeigt einen Platzhalter, bis ein Bild hochgeladen wird.

Unter **Inszenieren** zeigt „Auf der Bühne anzeigen“ die Grundaufstellung oder die fertige Aufstellung zu einer Dialogzeile einschließlich aller bis dahin wirksamen Regie. Text-, Sprecher- und Regieänderungen wählen die betroffene Zeile unmittelbar aus. „Diese Szene abspielen“ spielt die aktuelle Szene von vorn, „Ab gewählter Zeile“ beginnt an der Auswahl. Die isolierte Vorschau endet am Szenenende; Entscheidungen und Szenenverknüpfungen werden über „Gesamte Fabel“ geprüft. Das Originalprojekt wird für diese Vorschau nicht verändert.

Die Beispielprojekte zeigen getrennte Bühnenbilder und Figuren: Die Esel mit Treiber und später Zeus, das Füllen zunächst ohne und dann mit Zaumzeug und im Gespräch mit einem anderen Pferd, Lessings Tanzbär mit eigenständig gestaltetem altem Bären. Der literarische Originaltext bleibt daneben vollständig erhalten. Neue Beispielkopien enthalten die Änderungen; bereits gespeicherte Arbeiten werden nicht überschrieben.

Regie je Dialogzeile (`stageDirection`) und Ebenen (`layer`) sind Fabelwelten-Erweiterungen des Projektformats. Der ursprüngliche Projekt-VN-Editor kann die Grundaufstellung und Dialoge lesen, berücksichtigt diese Erweiterungen jedoch nicht vollständig. Für das vollständige Abspielverhalten Fabelwelten oder den eigenständigen HTML-Export verwenden.

## Große Wiedergabe

Beim Öffnen einer Fabel startet die Inszenierung in einer eigenen Ansicht über das gesamte Browserfenster. „Vollbild“ blendet auf unterstützten Geräten auch die Browserleisten aus. Mit den Pfeiltasten wird vor- und zurückgeblättert, F schaltet Vollbild um. Das Schließenkreuz führt zur Fabelseite; dort lässt sich der Originaltext aufklappen. Die gleiche Darstellung wird für Editorvorschauen und den spielbaren HTML-Export verwendet.

Die Esel-Inszenierung nutzt eine breite trockene Landstraße und eine freie Marmorterrasse. Zeus und Treiber wurden mit vollständigen Köpfen und Füßen neu gestaltet und wenden sich nach links zu den Eseln. Figuren werden nach dem Ausschneiden mit Abstand zu allen Rändern und gemeinsamer Fußlinie in einheitliche Bildrahmen gesetzt. Der Player erhält das Seitenverhältnis der Bühne in allen Fenstergrößen.

## Überarbeitung der Beispiele und der Regie

Alle angezeigten Textzeilen der drei Beispielinszenierungen ergeben in ihrer Reihenfolge den vollständigen Unterrichtstext. „Die Esel“ und „Das Füllen“ wurden nochmals mit den bereitgestellten DOCX-Unterrichtsmaterialien abgeglichen. Der Tanzbär verwendet weiterhin ausdrücklich die von der Lehrkraft nachgereichte Lessing-Fassung (1753), nicht die zusätzlich im Materialordner vorhandene Gellert-Fabel. Die Herkunft und Originale bleiben im Quellbestand dokumentiert.

In der Grundaufstellung und in jeder Regieanweisung kann `flipX` die Figur horizontal spiegeln. Ein explizites `false` in der Regie setzt eine vorherige Spiegelung zurück. Das Feld bleibt beim Speichern, Importieren, Duplizieren und im eigenständigen HTML-Export erhalten. Auch beim Zurückgehen im Player wird die Blickrichtung passend zum damaligen Zustand wiederhergestellt. Wie andere Regie-Erweiterungen wird dieses Feld vom ursprünglichen Projekt-VN-Editor möglicherweise nicht berücksichtigt.

Die Regie wird über beschriftete Schieberegler eingestellt. Position, Größe und Ebene können pro Zeile geändert oder auf den vorherigen Zustand zurückgesetzt werden. Die Vorschau bleibt beim Bearbeiten auf ausreichend hohen Bildschirmen sichtbar; beim Abspielen erfolgt eine Positionsänderung als Bewegung zur nächsten Dialogzeile. Prozentzahlen sind keine sichtbaren Bedienelemente mehr.

Die jungen Bären verwenden vier separate hochauflösende Einzeldateien anstelle der alten Rasterausschnitte. Weide und Waldlichtung haben freie Standflächen, der berittene Gaul zeigt tatsächlich einen Reiter im Sattel. Alle Beispiel-Szenen wurden einschließlich ihrer Ausdruckswechsel geprüft. Figuren, Schauplatz und Text bleiben unabhängig bearbeitbar. Gespeicherte ältere Arbeiten werden nicht automatisch durch neue Beispiele ersetzt; frische Vorlagen werden über die Fabelbühne geöffnet.

## Schauplatzwechsel als Beispiel

Der Tanzbär beginnt auf dem Weg vom Stadttor in den Wald, tritt dann in der Waldlichtung auf und endet mit einem bildlichen Epilog am Fürstenhof. Die Bären treten in diesem Epilog nicht als wörtlich an den Hof versetzte Figuren auf. Das Füllen wechselt von der Weide auf den Stallhof, geht dort sichtbar auf und ab und kehrt danach zu einem anderen Pferd in den Stall zurück. Die Esel behalten den begründeten Wechsel von der Landstraße zur Thronterrasse. Alle Hintergründe bleiben unabhängig von den Figuren auswählbar.

## PDF-Werkbericht

Im Atelier öffnet PDF-Bericht eine eigene Druckansicht. Dort Als PDF speichern / Drucken wählen und im Browser Als PDF speichern einstellen. Enthalten sind Planung, Manuskript, verwendete Figuren mit Eigenschaften, menschlicher Bedeutung und Wahlbegründung, sämtliche Szenen mit Anfangs- und Schlussbild, Orts- und Regiebegründungen, Dialoge, Regie, Verzweigungen und Reflexion. Nicht ausgefüllte Begründungen werden ausdrücklich so ausgewiesen. Die Felder bleiben in Projektdateien erhalten; auch die Lehrkraft kann einen importierten Stand als Bericht ausgeben.
