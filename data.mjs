export const fables = [
  {
    id:'esel',title:'Die Esel',author:'Gotthold Ephraim Lessing',year:'1759',genre:'Prosafabel',
    tag:'Macht & Gerechtigkeit',time:'8–12 Min.',animals:['esel','zeus'],setting:'olymp',
    intro:'Die Last bleibt. Die Haut wird dicker. Ist das schon Gerechtigkeit?',
    source:'Textfassung aus dem Unterrichtsmaterial „5M_Die_Esel“. Orthografie wie in der Vorlage; Absätze für die Webansicht gegliedert.',
    text:[
      'Die Esel beklagten sich bei dem Zeus, dass die Menschen mit ihnen zu grausam umgingen.',
      '„Unser starker Rücken“, sagten sie, „trägt ihre Lasten, unter welchen sie und jedes schwächere Tier erliegen müssten. Und doch wollen sie uns, durch unbarmherzige Schläge, zu einer Geschwindigkeit nötigen, die uns durch die Last unmöglich gemacht würde, wenn sie uns auch die Natur nicht versagt hätte. Verbiete ihnen, Zeus, so unbillig zu sein, wenn sich die Menschen anders etwas Böses verbieten lassen. Wir wollen ihnen dienen, weil es scheinet, dass du uns dazu erschaffen hast; allein geschlagen wollen wir ohne Ursache nicht sein.“',
      '„Mein Geschöpf“, antwortete Zeus ihrem Sprecher, „die Bitte ist nicht ungerecht; aber ich sehe keine Möglichkeit, die Menschen zu überzeugen, dass eure natürliche Langsamkeit keine Faulheit sei. Und solange sie dieses glauben, werdet ihr geschlagen werden. – Doch ich sinne, euer Schicksal zu erleichtern. – Die Unempfindlichkeit soll von nun an euer Teil sein; eure Haut soll sich gegen die Schläge verhärten und den Arm des Treibers ermüden.“',
      '„Zeus“, schrien die Esel, „du bist allezeit weise und gnädig!“ – Sie gingen erfreut von seinem Throne als dem Throne der allgemeinen Liebe.'
    ],
    glossary:'unbillig: ungerecht · Zeus: oberster Gott der griechischen Mythologie · Treiber: jemand, der Lasttiere antreibt',
    scenes:[
      {name:'Die Klage',setting:'wald',cast:['esel'],speaker:null,text:'Die Esel beklagten sich bei dem Zeus, dass die Menschen mit ihnen zu grausam umgingen.',prompt:'Was genau verlangen die Esel: Freiheit, Schonung oder Anerkennung?'},
      {name:'Rede',setting:'olymp',cast:['esel','zeus'],speaker:'esel',text:'Wir wollen ihnen dienen, weil es scheinet, dass du uns dazu erschaffen hast; allein geschlagen wollen wir ohne Ursache nicht sein.',prompt:'Welche Ordnung stellen die Esel infrage – und welche akzeptieren sie?'},
      {name:'Gegenrede',setting:'olymp',cast:['esel','zeus'],speaker:'zeus',text:'Die Bitte ist nicht ungerecht; aber ich sehe keine Möglichkeit, die Menschen zu überzeugen, dass eure natürliche Langsamkeit keine Faulheit sei.',prompt:'Welche Verantwortung übernimmt Zeus? Welche schiebt er von sich?'},
      {name:'Die Lösung',setting:'olymp',cast:['esel','zeus'],speaker:'zeus',text:'Die Unempfindlichkeit soll von nun an euer Teil sein; eure Haut soll sich gegen die Schläge verhärten und den Arm des Treibers ermüden.',prompt:'Wer oder was soll sich hier verändern?'},
      {name:'Die Pointe',setting:'wald',cast:['esel'],speaker:'esel',expression:'happy',text:'Zeus, du bist allezeit weise und gnädig!',after:'Sie gingen erfreut von seinem Throne als dem Throne der allgemeinen Liebe.',prompt:'Wie beurteilst du den Dank? Begründe, ob du den Erzählschluss ironisch liest.'}
    ],
    question:'Löst Zeus das Problem der Esel?',
    readings:[
      {title:'Er lindert das Leiden.',explain:'Die Haut schützt die Esel. Für diese Lesart spricht die zugesagte Erleichterung. Zu prüfen bleibt: Warum werden die Ursachen der Gewalt nicht verändert?',quote:2},
      {title:'Er stabilisiert das Unrecht.',explain:'Die Menschen dürfen weiter schlagen; verändert werden die Betroffenen. Der überschwängliche Dank kann als Ironie gelesen werden. Belege das am Gegensatz zwischen Lösung und Schluss.',quote:3},
      {title:'Er zeigt die Grenzen seiner Macht.',explain:'Zeus behauptet, die Menschen nicht überzeugen zu können. Frage kritisch, ob dies eine tatsächliche Grenze oder eine Rechtfertigung für sein Handeln ist.',quote:2}
    ],
    variants:[
      {title:'Die Esel widersprechen',text:'„Unsere Haut ist nicht das Unrecht“, erwiderten die Esel. „Warum sollen wir uns ändern, solange die Treiber weiter schlagen?“',effect:'Erfundene Variante: Der Dank wird zum Widerspruch. Die Betroffenen erkennen die Grenze der angebotenen Hilfe und fordern eine Änderung der Verhältnisse.'},
      {title:'Zeus verbietet die Schläge',text:'Zeus ließ die Treiber vor seinen Thron treten. „Nicht eure Lasttiere“, sprach er, „sondern eure Forderungen sind unvernünftig.“ Er verbot die Schläge.',effect:'Erfundene Variante: Die Autorität greift gegen die Gewalt ein. Untersuche, wie dadurch die mögliche Kritik an scheinbar gnädiger Herrschaft verloren geht oder verändert wird.'}
    ],
    bridge:'Aufklärung: Prüfe Autorität und vermeintliche Wohltätigkeit mit eigenem Urteil. Sachebene heute: etwa der Umgang mit Überlastung, wenn nur die Belastbarkeit der Betroffenen erhöht wird.'
  },
  {
    id:'fuellen',title:'Das Füllen',author:'Christian Fürchtegott Gellert',year:'1746',genre:'Versfabel',
    tag:'Ansehen & Abhängigkeit',time:'10–15 Min.',animals:['pferd','esel'],setting:'wiese',
    intro:'Ein glänzender Zaum. Eine große Sehnsucht. Und der Preis des Aufstiegs.',
    source:'Textfassung aus dem Unterrichtsmaterial „4M_Das_Fuellen“. Verszählung fortlaufend wie in der Vorlage.',
    text:[`Ein Füllen, das die schwere Bürde
Des stolzen Reuters nie gefühlt,
Den blanken Zaum für eine Würde
Der zugerittnen Pferde hielt;
Dies Füllen lief nach allen Pferden,
Worauf es einen Mann erblickt,
Und wünschte, bald ein Ross zu werden,
Das Sattel, Zaum und Reuter schmückt.`,
`Wie selten kennt die Ehrbegierde
Das Glück, das sie zu wünschen pflegt!
Das Reutzeug, die gewünschte Zierde,
Wird diesem Füllen aufgelegt.
Man führt es streichelnd hin und wieder,
Dass es den Zwang gewohnen soll;
Stolz geht das Füllen auf und nieder,
Und stolz gefällt sich’s selber wohl.`,
`Es kam mit prächtigen Gebärden
Zurück in den verlassnen Stand,
Und machte wiehernd allen Pferden
Sein neu erhaltnes Glück bekannt.
Ach! sprach es zu dem nächsten Gaule,
Mich lobten alle, die mich sahn;
Ein roter Zaum lief aus dem Maule
Die schwarzen Mähnen stolz hinan.
Allein wie ging’s am andern Tage?
Das Füllen kam betrübt zurück,
Und schwitzend sprach es: Welche Plage
Ist nicht mein eingebildet Glück!
Zwar dient der Zaum, mich auszuputzen;
Doch darum ward er nicht gemacht.
Er ist zu meines Reuters Nutzen
Und meiner Sklaverei erdacht.`,
`Was wünscht man sich bei jungen Tagen?
Ein Glück, das in die Augen fällt;
Das Glück, ein prächtig Amt zu tragen,
Das keiner doch zu spät erhält.
Man eilt vergnügt, es zu erreichen;
Und, seiner Freiheit ungetreu,
Eilt man nach stolzen Ehrenzeichen,
Und desto tiefrer Sklaverei.`],
    glossary:'Füllen: Fohlen · Reuter: Reiter · Zaum: Kopfgeschirr mit Zügel · Reutzeug: Sattel und Zaumzeug · Gaul: Pferd',
    scenes:[
      {name:'Der Wunsch',setting:'wiese',cast:['pferd'],speaker:null,text:'Ein Füllen […] hielt den blanken Zaum für eine Würde der zugerittnen Pferde.',prompt:'Woran erkennt das Füllen vermeintliches Ansehen? Was weiß es noch nicht?'},
      {name:'Die Zierde',setting:'wiese',cast:['pferd'],speaker:null,expression:'happy',text:'Stolz geht das Füllen auf und nieder, / Und stolz gefällt sich’s selber wohl.',prompt:'Ist der Zaum Schmuck oder Werkzeug? Unterscheide die Perspektiven.'},
      {name:'Die Ernüchterung',setting:'nacht',cast:['pferd','esel'],speaker:'pferd',expression:'sad',text:'Welche Plage / Ist nicht mein eingebildet Glück!',prompt:'Welche Erfahrung widerlegt die ursprüngliche Deutung?'},
      {name:'Die Erkenntnis',setting:'nacht',cast:['pferd','esel'],speaker:'pferd',text:'Er ist zu meines Reuters Nutzen / Und meiner Sklaverei erdacht.',prompt:'Wer profitiert vom begehrten Status? Übertrage das Verhältnis auf die Sachebene.'},
      {name:'Der allgemeine Satz',setting:'wiese',cast:['pferd'],speaker:null,text:'Eilt man nach stolzen Ehrenzeichen, / Und desto tiefrer Sklaverei.',prompt:'Vergleiche die ausdrücklich formulierte Lehre mit Lessings Forderung nach anschaulicher Erkenntnis.'}
    ],
    question:'Worin liegt der Irrtum des Füllens?',
    readings:[
      {title:'Es verwechselt Ansehen mit Freiheit.',explain:'Der begehrte Zaum verleiht sichtbaren Status und dient zugleich der Kontrolle. Belege den Umschlag vom Stolz zur Erkenntnis.',quote:2},
      {title:'Es beurteilt das Amt nach seinem Glanz.',explain:'Der Schluss überträgt das Geschehen ausdrücklich auf das Streben nach Ämtern. Prüfe, wie der Reiter und der Zaum auf der Sachebene zu verstehen sind.',quote:3},
      {title:'Es lernt erst durch eigene Erfahrung.',explain:'Die Unkenntnis der Bürde steht am Anfang. Untersuche, ob die Fabel vor Ehrgeiz allgemein oder vor unreflektiertem Ehrgeiz warnt.',quote:0}
    ],
    variants:[
      {title:'Ein Pferd warnt rechtzeitig',text:'„Du siehst den Glanz“, sagte ein altes Pferd, „ich spüre den Zug der Zügel.“ Das Füllen fragte nach, bevor es sich den Zaum anlegen ließ.',effect:'Erfundene Variante: Aus der schmerzhaften Erfahrung wird eine Entscheidung nach kritischer Prüfung. Wie verändert sich die Funktion des Schlusses?'},
      {title:'Das Füllen verteidigt den Zaum',text:'„Die Last mag schwer sein“, sprach das Füllen, „doch alle sehen meinen roten Zaum.“ Es reckte stolz den Kopf und schwieg über die Schmerzen.',effect:'Erfundene Variante: Der Erkenntnismoment fehlt. Die Außenwirkung bleibt wichtiger als die Freiheit; die Kritik richtet sich stärker auf Selbsttäuschung.'}
    ],
    bridge:'Aufklärung: Erscheinung und tatsächlichen Nutzen unterscheiden. Gegenwartsbezug: Statussymbole oder begehrte Positionen, deren Abhängigkeiten erst bei näherer Prüfung sichtbar werden.'
  },
  {
  "id": "tanzbaer",
  "title": "Der Tanzbär",
  "author": "Gotthold Ephraim Lessing",
  "year": "1753",
  "genre": "Versfabel",
  "tag": "Kunst & Unfreiheit",
  "time": "10–15 Min.",
  "animals": [
    "baer",
    "baer"
  ],
  "setting": "wald",
  "intro": "Der Kette entkommen. Doch ist der Tanz schon ein Zeichen von Freiheit?",
  "source": "Von der Lehrkraft bereitgestellte Textfassung: Gotthold Ephraim Lessing, Der Tanzbär (1753). Fußnotenziffern aus dem Fließtext entfernt; Verse fortlaufend gezählt.",
  "text": [
    "Ein Tanzbär war der Kett’ entrissen,\nKam wieder in den Wald zurück,\nUnd tanzte seiner Schar ein Meisterstück\nAuf den gewohnten Hinterfüßen.\n„Seht“, schrie er, „das ist Kunst; das lernt man in der Welt.\nTut mir es nach, wenn’s euch gefällt,\nUnd wenn ihr könnt!“ „Geh“, brummt ein alter Bär,\n„Dergleichen Kunst, sie sei so schwer,\nSie sei so rar sie sei!\nZeigt deinen niedern Geist und deine Sklaverei.“",
    "Ein großer Hofmann sein,\nEin Mann, dem Schmeichelei und List\nStatt Witz und Tugend ist;\nDer durch Kabalen steigt, des Fürsten Gunst erstiehlt,\nMit Wort und Schwur als Komplimenten spielt,\nEin solcher Mann, ein großer Hofmann sein,\nSchließt das Lob oder Tadel ein?"
  ],
  "glossary": "Schar: Artgenossen · rar: selten, besonders · Hofmann: Angehöriger des adeligen Hofes · Kabalen: geheime Intrigen · Gunst: Wohlwollen oder Unterstützung · Tadel: Kritik oder Vorwurf",
  "scenes": [
    {
      "name": "Die Rückkehr",
      "setting": "wald",
      "cast": [
        "baer",
        "baer"
      ],
      "speaker": null,
      "text": "Ein Tanzbär war der Kett’ entrissen, / Kam wieder in den Wald zurück.",
      "prompt": "Welche Freiheit hat der Bär gewonnen? Was könnte dennoch von seiner Gefangenschaft bleiben?"
    },
    {
      "name": "Das Meisterstück",
      "setting": "wald",
      "cast": [
        "baer",
        "baer"
      ],
      "speaker": null,
      "text": "Und tanzte seiner Schar ein Meisterstück / Auf den gewohnten Hinterfüßen.",
      "prompt": "Welche Bedeutung trägt das Wort „gewohnten“?"
    },
    {
      "name": "Die Herausforderung",
      "setting": "wald",
      "cast": [
        "baer",
        "baer"
      ],
      "speaker": "baer",
      "expression": "happy",
      "text": "Seht, das ist Kunst; das lernt man in der Welt. Tut mir es nach, wenn’s euch gefällt, und wenn ihr könnt!",
      "prompt": "Welchen Maßstab verwendet der Tanzbär? Wie setzt er Welt und Wald zueinander ins Verhältnis?"
    },
    {
      "name": "Die Gegenrede",
      "setting": "wald",
      "cast": [
        "baer",
        "baer"
      ],
      "speaker": "baer",
      "speakerIndex": 1,
      "expression": "angry",
      "text": "Dergleichen Kunst, sie sei so schwer, sie sei so rar sie sei! Zeigt deinen niedern Geist und deine Sklaverei.",
      "prompt": "Warum wertet der alte Bär dieselbe Fähigkeit anders? Belege seine Kritik."
    },
    {
      "name": "Der Blick auf den Hof",
      "setting": "wald",
      "cast": [
        "baer",
        "baer"
      ],
      "speaker": null,
      "text": "Ein solcher Mann, ein großer Hofmann sein, / Schließt das Lob oder Tadel ein?",
      "after": "Ein Mann, dem Schmeichelei und List statt Witz und Tugend ist: Welcher Zusammenhang besteht zwischen dem Tanzbären und dem Hofmann?",
      "prompt": "Wie lenkt die rhetorische Frage das Urteil? Verbinde Bild- und Sachebene."
    }
  ],
  "question": "Was macht die Kunst des Tanzbären für den alten Bären fragwürdig?",
  "readings": [
    {
      "title": "Sie zeigt eingeübte Unterordnung.",
      "explain": "Die Kette ist fort, die erlernte Bewegung bleibt. Untersuche das Verhältnis von äußerer Befreiung und fortwirkender Anpassung – besonders „gewohnten“ und „Sklaverei“.",
      "quote": 0
    },
    {
      "title": "Ihr Erfolg beruht auf falschen Maßstäben.",
      "explain": "Die Übertragung auf den Hofmann stellt Schmeichelei und List dem Witz und der Tugend gegenüber. Untersuche, wodurch gesellschaftliches Ansehen zustande kommt und ob es Anerkennung verdient.",
      "quote": 1
    },
    {
      "title": "Sie stellt den Gegensatz von Wald und Welt zur Debatte.",
      "explain": "Der Tanzbär behauptet die Überlegenheit dessen, was er „in der Welt“ gelernt hat. Prüfe, wie die Gegenrede diesen Maßstab umkehrt. Der Raumvergleich braucht konkrete Textbelege.",
      "quote": 0
    }
  ],
  "variants": [
    {
      "title": "Der Tanzbär prüft sein Können",
      "text": "„Ich kann die Bewegung“, sagte der Tanzbär, „aber ich will wissen, wem sie diente.“ Er hielt inne, statt die anderen herauszufordern.",
      "effect": "Erfundenes Gegenmodell: Der Protagonist hinterfragt seine Prägung selbst. Wie verändert sich dadurch die Funktion der Gegenrede?"
    },
    {
      "title": "Der alte Bär bewundert nur die Schwierigkeit",
      "text": "„So schwer und so selten!“, rief der alte Bär. „Dann muss diese Kunst wertvoll sein.“ Er fragte nicht nach ihrer Herkunft.",
      "effect": "Erfundenes Gegenmodell: Schwierigkeit und Seltenheit gelten als hinreichende Wertmaßstäbe. Prüfe, welche Kritik des Originals dadurch verloren geht."
    }
  ],
  "bridge": "Wald und Welt: Untersuche, ob der Wald als Raum möglicher Freiheit und die Welt als Raum gesellschaftlicher Dressur erscheinen. Beziehe die Hofkritik ein und prüfe die Grenzen dieser Gegenüberstellung. Gegenwartsbezug: Fähigkeiten, die Anerkennung bringen, aber Anpassung oder Abhängigkeit verlangen."
}
];
fables[1].scenes[1].name='Der Zaum wird angelegt';
fables[1].scenes[2].name='Das vermeintliche Glück';fables[1].scenes[2].prompt='Wie zeigt sich der Stolz des Füllens? Was weiß es über die Funktion des Zaums noch nicht?';
fables[1].scenes[3].name='Die Erkenntnis';fables[1].scenes[3].prompt='Welche Erfahrung widerlegt die ursprüngliche Deutung? Wer profitiert vom begehrten Status?';
export const criteria = [
  ['rollen','Meine Tiere verkörpern erkennbare Eigenschaften oder gesellschaftliche Rollen.'],
  ['aufbau','Ausgangssituation, Konflikt, Rede/Gegenrede und Pointe greifen ineinander.'],
  ['wirklichkeit','Ich erzähle ein bestimmtes Geschehen als geschehen, nicht bloß eine Möglichkeit.'],
  ['lehre','Meine allgemeine Lehre lässt sich aus der Handlung erkennen.'],
  ['sprache','Mein Text ist knapp und pointiert; jeder Satz trägt zur Wirkung bei.'],
  ['bezug','Ein aktueller Bezug ist erkennbar, ohne ihn ausführlich zu erklären.']
];
export const getFable = id => fables.find(f=>f.id===id) || fables[0];
