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
    id:'tanzbaer',title:'Der Tanzbär',author:'Christian Fürchtegott Gellert',year:'1759',genre:'Versfabel',
    tag:'Können & Gruppendruck',time:'10–15 Min.',animals:['baer','baer'],setting:'wald',
    intro:'Erst bewundert. Dann beneidet. Wie viel Unterschied verträgt die Gruppe?',
    source:'Textfassung aus dem Unterrichtsmaterial „7M_Der_Tanzbaer“. Gemeint ist Gellerts Fabel, nicht Lessings gleichnamiger Text.',
    text:[`Ein Bär, der lange Zeit sein Brot ertanzen müssen,
Entrann und wählte sich den ersten Aufenthalt.
Die Bären grüßten ihn mit brüderlichen Küssen,
Und brummten freudig durch den Wald.
Und wo ein Bär den andern sah:
So hieß es: Petz ist wieder da!`,
`Der Bär erzählte drauf, was er in fremden Landen
Für Abenteuer ausgestanden,
Was er gesehn, gehört, getan!
Und fing, da er vom Tanzen redte,
Als ging er noch an seiner Kette,
Auf polnisch schön zu tanzen an.
Die Brüder, die ihn tanzen sahn,
Bewunderten die Wendung seiner Glieder,
Und gleich versuchten es die Brüder;
Allein anstatt, wie er, zu gehn:
So konnten sie kaum aufrecht stehn,
Und mancher fiel die Länge lang danieder.`,
`Um desto mehr ließ sich der Tänzer sehn;
Doch seine Kunst verdross den ganzen Haufen.
Fort, schrieen alle, fort mit dir!
Du Narr willst klüger sein, als wir?
Man zwang den Petz, davonzulaufen.`,
`Sei nicht geschickt, man wird dich wenig hassen,
Weil dir dann jeder ähnlich ist;
Doch je geschickter du vor vielen andern bist;
Je mehr nimm dich in Acht, dich prahlend sehn zu lassen.
Wahr ist’s, man wird auf kurze Zeit
Von deinen Künsten rühmlich sprechen;
Doch traue nicht, bald folgt der Neid,
Und macht aus der Geschicklichkeit
Ein unvergebliches Verbrechen.`],
    glossary:'Petz: volkstümlicher Name für den Bären · auf polnisch: laut Unterrichtsvorlage Hinweis auf die Abrichtung von Tanzbären · Haufen: Schar · unvergeblich: unverzeihlich',
    scenes:[
      {name:'Die Rückkehr',setting:'wald',cast:['baer'],speaker:null,expression:'happy',text:'Die Bären grüßten ihn mit brüderlichen Küssen, / Und brummten freudig durch den Wald.',prompt:'Welche Erwartung weckt diese Begrüßung?'},
      {name:'Die Vorführung',setting:'wald',cast:['baer','baer'],speaker:null,text:'Die Brüder, die ihn tanzen sahn, / Bewunderten die Wendung seiner Glieder.',prompt:'Welche Rolle spielt die Erinnerung an die Kette für deine Deutung?'},
      {name:'Der Vergleich',setting:'wald',cast:['baer','baer'],speaker:null,text:'So konnten sie kaum aufrecht stehn, / Und mancher fiel die Länge lang danieder.',prompt:'Was verändert sich, sobald die anderen ihr eigenes Können vergleichen?'},
      {name:'Der Ausschluss',setting:'nacht',cast:['baer','baer'],speaker:'baer',speakerIndex:1,expression:'angry',text:'Fort, schrieen alle, fort mit dir! / Du Narr willst klüger sein, als wir?',prompt:'Warum wird Können als Überheblichkeit angegriffen?'},
      {name:'Die Warnung',setting:'nacht',cast:['baer'],speaker:null,expression:'sad',text:'Doch traue nicht, bald folgt der Neid, / Und macht aus der Geschicklichkeit / Ein unvergebliches Verbrechen.',prompt:'Wie verteilt der Schluss die Verantwortung zwischen Gruppe und Tänzer?'}
    ],
    question:'Wovor warnt Gellerts Fabel?',
    readings:[
      {title:'Vor dem Neid der Gruppe.',explain:'Bewunderung schlägt nach dem misslungenen Nachahmen in Ausschluss um. Belege den Wendepunkt und prüfe den Begriff „Verbrechen“.',quote:2},
      {title:'Vor prahlerischer Selbstdarstellung.',explain:'Der Schluss warnt ausdrücklich vor dem Prahlen. Untersuche, ob die Warnung die Gruppe entlastet oder deren Verhalten umso schärfer sichtbar macht.',quote:3},
      {title:'Vor erzwungener Gleichförmigkeit.',explain:'„Du Narr willst klüger sein, als wir?“ macht den Unterschied zum Vorwurf. Prüfe, wie aus sozialer Zugehörigkeit ein Anpassungsdruck wird.',quote:2}
    ],
    variants:[
      {title:'Die Bären lernen gemeinsam',text:'Als die anderen hinfielen, hielt Petz inne. „Beginnen wir mit einem Schritt“, sagte er. Sie versuchten es erneut und halfen einander auf.',effect:'Erfundene Variante: Kooperation ersetzt den Vergleich. Die Gruppe bearbeitet den Unterschied, statt ihn durch Ausschluss zu beseitigen.'},
      {title:'Petz verbirgt sein Können',text:'Petz sah die fallenden Bären und stolperte absichtlich. „Ich kann es auch nicht“, sagte er. Zufrieden nahmen sie ihn wieder in ihre Mitte.',effect:'Erfundene Variante: Zugehörigkeit wird durch Selbstverkleinerung erkauft. Formuliere, welche neue Kritik daraus entsteht.'}
    ],
    bridge:'Aufklärung: Selbstständigkeit und gesellschaftliche Anpassung ins Verhältnis setzen. Gegenwartsbezug: Umgang mit Leistung, Anerkennung und Ausgrenzung in Gruppen.'
  }
];
export const criteria = [
  ['rollen','Meine Tiere verkörpern erkennbare Eigenschaften oder gesellschaftliche Rollen.'],
  ['aufbau','Ausgangssituation, Konflikt, Rede/Gegenrede und Pointe greifen ineinander.'],
  ['wirklichkeit','Ich erzähle ein bestimmtes Geschehen als geschehen, nicht bloß eine Möglichkeit.'],
  ['lehre','Meine allgemeine Lehre lässt sich aus der Handlung erkennen.'],
  ['sprache','Mein Text ist knapp und pointiert; jeder Satz trägt zur Wirkung bei.'],
  ['bezug','Ein aktueller Bezug ist erkennbar, ohne ihn ausführlich zu erklären.']
];
export const getFable = id => fables.find(f=>f.id===id) || fables[0];
