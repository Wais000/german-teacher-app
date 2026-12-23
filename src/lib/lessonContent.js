// Core reference content per topic. Kept in code (not DB) so lessons always
// load instantly even with no AI key configured. The "Ask for more examples"
// button on each lesson page calls the AI to extend this dynamically.
// Only the German side lives here; the learner's-language side is in ./content/.

export const LESSON_CONTENT = {
  "nominativ-akkusativ-dativ-genitiv": {
    rule_de:
      "Der Kasus (die Fälle) zeigt, welche Rolle ein Nomen im Satz spielt: Nominativ = wer/was handelt (Subjekt), Akkusativ = wen/was direkt betroffen ist (direktes Objekt), Dativ = wem etwas gegeben/getan wird (indirektes Objekt), Genitiv = wessen (Besitz/Zugehörigkeit). Das Verb bestimmt oft, welchen Kasus ein Objekt bekommt.",
    examples: [
      { de: "Der Mann gibt dem Kind den Ball.", note_de: "Der Mann = Nominativ, dem Kind = Dativ, den Ball = Akkusativ" },
      { de: "Ich sehe den Mann.", note_de: "sehen verlangt Akkusativ → den Mann" },
      { de: "Das Auto meines Vaters ist neu.", note_de: "meines Vaters = Genitiv (Besitz)" },
    ],
    exercise: {
      question: "Ich helfe ___ Frau.",
      options: ["die", "der", "den", "dem"],
      answerIndex: 1,
      explanation_de: "helfen verlangt Dativ. Feminin Dativ Singular = der.",
    },
  },

  "artikel-system": {
    rule_de:
      "Die Artikel verändern sich systematisch nach Kasus und Geschlecht. Lerne sie nicht einzeln, sondern als Muster: bestimmter Artikel (der/die/das/den/dem/des), unbestimmter Artikel (ein/eine/einen/einem/einer/eines), Negativartikel (kein/keine/keinen/keinem/keiner/keines) folgen fast identischen Endungsmustern.",
    examples: [
      { de: "Der Lehrer / den Lehrer / dem Lehrer / des Lehrers", note_de: "Maskulin Singular durch alle vier Kasus" },
      { de: "Ein Buch / kein Buch / einem Buch", note_de: "Neutrum Nominativ/Akkusativ gleich, Dativ ändert sich" },
    ],
    exercise: {
      question: "Er hat ___ Auto (kein-).",
      options: ["kein", "keinen", "keine", "keinem"],
      answerIndex: 0,
      explanation_de: "Auto ist Neutrum, Akkusativ Neutrum = kein (gleich wie Nominativ).",
    },
  },

  "verben-mit-akkusativ-dativ": {
    rule_de:
      "Manche Verben verlangen immer Akkusativ (sehen, kaufen, brauchen), manche immer Dativ (helfen, danken, gefallen), manche beide gleichzeitig (geben, zeigen, erklären: Dativ = Person, Akkusativ = Sache). Das musst du pro Verb lernen, nicht per Regel ableiten.",
    examples: [
      { de: "Ich helfe meinem Freund.", note_de: "helfen + Dativ (nicht Akkusativ!)" },
      { de: "Ich zeige dem Kind das Bild.", note_de: "zeigen: Dativ (Person) + Akkusativ (Sache)" },
      { de: "Kannst du mir antworten?", note_de: "antworten + Dativ" },
    ],
    exercise: {
      question: "Er dankt ___ Lehrer.",
      options: ["den", "dem", "der", "des"],
      answerIndex: 1,
      explanation_de: "danken verlangt Dativ. Maskulin Dativ Singular = dem.",
    },
  },

  praepositionen: {
    rule_de:
      "Manche Präpositionen verlangen immer Akkusativ (durch, für, gegen, ohne, um), manche immer Dativ (aus, bei, mit, nach, seit, von, zu), und die Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) hängen von der Frage ab: WO? → Dativ (Ort/Zustand), WOHIN? → Akkusativ (Richtung/Bewegung).",
    examples: [
      { de: "Ich bin in der Schule.", note_de: "WO? → Dativ: in der Schule" },
      { de: "Ich gehe in die Schule.", note_de: "WOHIN? → Akkusativ: in die Schule" },
      { de: "Das Geschenk ist für dich.", note_de: "für + immer Akkusativ" },
    ],
    exercise: {
      question: "Das Buch liegt auf ___ Tisch. (Ort, keine Bewegung)",
      options: ["den", "dem", "der", "des"],
      answerIndex: 1,
      explanation_de: "WO? (Zustand, keine Bewegung) → Dativ. Maskulin Dativ = dem.",
    },
  },

  genitiv: {
    rule_de:
      "Der Genitiv drückt Besitz/Zugehörigkeit aus und ist typisch für formelles/geschriebenes Deutsch. In der gesprochenen Sprache wird er oft durch 'von + Dativ' ersetzt. Für TELC B2 solltest du beide Formen kennen und wissen, wann welche natürlich klingt.",
    examples: [
      { de: "Das Auto meines Vaters ist neu.", note_de: "formell/schriftlich: Genitiv" },
      { de: "Das Auto von meinem Vater ist neu.", note_de: "gesprochen, gleich natürlich" },
      { de: "Trotz des Regens gingen wir spazieren.", note_de: "trotz + Genitiv (feste Präposition)" },
    ],
    exercise: {
      question: "Das Haus ___ Frau ist groß. (formell, Genitiv)",
      options: ["die", "der", "des", "dem"],
      answerIndex: 1,
      explanation_de: "Feminin Genitiv Singular = der (Ausnahme: bleibt gleich wie Dativ).",
    },
  },

  adjektivdeklination: {
    rule_de:
      "Die Adjektivendung hängt davon ab, ob schon ein Artikel die Information über Kasus/Geschlecht trägt. Nach bestimmtem Artikel reicht meist -e/-en (schwache Deklination). Ohne Artikel muss das Adjektiv selbst die volle Information tragen (starke Deklination, wie ein Artikel-Ersatz).",
    examples: [
      { de: "der große Mann (nach bestimmtem Artikel: -e)", note_de: "schwache Deklination" },
      { de: "ein großer Mann (kein Artikelsignal: Adjektiv trägt -er)", note_de: "starke Deklination, Adjektiv = Artikel-Ersatz" },
      { de: "mit kaltem Wasser (ohne Artikel, Dativ Neutrum)", note_de: "starke Endung -em zeigt den Dativ" },
    ],
    exercise: {
      question: "Ich trinke gern___ Kaffee (ohne Artikel, Akkusativ maskulin).",
      options: ["-e", "-en", "-em", "-es"],
      answerIndex: 1,
      explanation_de: "Ohne Artikel + Akkusativ Maskulin → starke Endung -en.",
    },
  },

  wortstellung: {
    rule_de:
      "Im Hauptsatz steht das konjugierte Verb immer an Position 2 — unabhängig davon, was davor steht. Im Nebensatz (nach weil, dass, obwohl, wenn...) wandert das konjugierte Verb ans Satzende.",
    examples: [
      { de: "Heute gehe ich zur Arbeit.", note_de: "Verb bleibt Position 2, Subjekt rutscht nach hinten" },
      { de: "Ich gehe zur Arbeit, weil ich Geld verdienen muss.", note_de: "Nebensatz: konjugiertes Verb (muss) am Ende" },
      { de: "Obwohl es regnet, gehen wir spazieren.", note_de: "Nebensatz zuerst → Verb im Hauptsatz direkt danach (Position 2 im Gesamtsatz)" },
    ],
    exercise: {
      question: "Welche Reihenfolge ist korrekt?",
      options: ["Heute ich gehe zur Arbeit.", "Heute gehe ich zur Arbeit.", "Ich heute gehe zur Arbeit.", "Gehe ich heute zur Arbeit."],
      answerIndex: 1,
      explanation_de: "Das konjugierte Verb (gehe) muss an Position 2 stehen.",
    },
  },

  "konjunktiv-2": {
    rule_de:
      "Konjunktiv II drückt Irreales, Höfliches und Hypothetisches aus: würde + Infinitiv (für die meisten Verben), hätte/wäre/könnte/sollte/müsste/dürfte für häufige Verben direkt. Typisch: Wunsch, höfliche Bitte, unrealer Bedingungssatz.",
    examples: [
      { de: "Wenn ich mehr Zeit hätte, würde ich mehr Deutsch lernen.", note_de: "unreale Bedingung: hätte + würde" },
      { de: "Könnten Sie mir bitte helfen?", note_de: "höfliche Bitte mit könnte" },
      { de: "Ich wünschte, ich hätte mehr Vokabeln gelernt.", note_de: "Wunsch, unerfüllt" },
    ],
    exercise: {
      question: "Wenn ich Zeit ___, würde ich dich besuchen.",
      options: ["habe", "hätte", "hatte", "haben"],
      answerIndex: 1,
      explanation_de: "Unreale Bedingung im Konjunktiv II: hätte.",
    },
  },

  passiv: {
    rule_de:
      "Vorgangspassiv (werden + Partizip II) beschreibt einen Vorgang/Prozess: Das Auto wird repariert (es passiert gerade/allgemein). Zustandspassiv (sein + Partizip II) beschreibt ein Ergebnis/einen Zustand: Das Auto ist repariert (fertig).",
    examples: [
      { de: "Das Auto wird gerade repariert.", note_de: "Vorgangspassiv: Prozess läuft" },
      { de: "Das Auto ist schon repariert.", note_de: "Zustandspassiv: Ergebnis/Zustand" },
      { de: "In Deutschland wird viel Bürokratie erledigt.", note_de: "typisch für formelle/schriftliche Sprache" },
    ],
    exercise: {
      question: "Die Tür ___ schon repariert. (Zustand, fertig)",
      options: ["wird", "ist", "war", "hat"],
      answerIndex: 1,
      explanation_de: "Zustandspassiv = sein + Partizip II.",
    },
  },

  relativsaetze: {
    rule_de:
      "Das Relativpronomen (der/die/das/den/dem/dessen/deren/denen) richtet sich NICHT nach dem Bezugswort im Hauptsatz, sondern nach seiner eigenen Rolle (Kasus) im Relativsatz.",
    examples: [
      { de: "Der Mann, der dort steht, ist mein Nachbar.", note_de: "der = Nominativ im Relativsatz (er steht)" },
      { de: "Der Mann, dem ich geholfen habe, ist mein Nachbar.", note_de: "dem = Dativ (helfen + Dativ)" },
      { de: "Das Buch, das ich gelesen habe, war spannend.", note_de: "das = Akkusativ (ich habe es gelesen)" },
    ],
    exercise: {
      question: "Die Frau, ___ ich geholfen habe, heißt Anna. (helfen + Dativ)",
      options: ["die", "der", "denen", "deren"],
      answerIndex: 1,
      explanation_de: "helfen verlangt Dativ. Feminin Dativ Relativpronomen = der.",
    },
  },

  "verb-praeposition": {
    rule_de:
      "Viele Verben verbinden sich fest mit einer bestimmten Präposition + Kasus (warten AUF + Akk., sich freuen ÜBER + Akk., abhängen VON + Dativ). Bei Pronomen-Bezug auf Sachen benutzt man 'da(r)+Präposition' statt eines Personalpronomens: Ich warte darauf (nicht: auf es).",
    examples: [
      { de: "Ich warte auf den Bus. → Ich warte darauf.", note_de: "warten auf + Akk.; da(r)+Präp. für Sachen" },
      { de: "Das hängt von deiner Entscheidung ab.", note_de: "abhängen von + Dativ" },
      { de: "Ich freue mich auf das Wochenende.", note_de: "sich freuen auf = Vorfreude (Zukunft)" },
    ],
    exercise: {
      question: "Ich interessiere mich ___ Musik.",
      options: ["an", "für", "auf", "über"],
      answerIndex: 1,
      explanation_de: "Feste Kombination: sich interessieren für + Akkusativ.",
    },
  },

  konnektoren: {
    rule_de:
      "Konnektoren verbinden Sätze und Ideen. Wichtig ist die Wortstellung, die jeder Konnektor auslöst: manche schieben das Verb ans Ende (weil, obwohl), manche stehen auf Position 0 und verändern die Hauptsatzstellung nicht direkt (und, aber, denn), manche zählen als Position 1 und lösen Verb-Position-2 im Hauptsatz aus (deshalb, trotzdem, außerdem).",
    examples: [
      { de: "Ich bin müde, deshalb gehe ich früh ins Bett.", note_de: "deshalb = Position 1 → Verb Position 2" },
      { de: "Obwohl ich müde bin, gehe ich noch spazieren.", note_de: "obwohl = Nebensatz, Verb am Ende" },
      { de: "Einerseits will ich sparen, andererseits möchte ich reisen.", note_de: "Gegenüberstellung zweier Aspekte" },
    ],
    exercise: {
      question: "Ich habe keine Zeit, ___ kann ich nicht kommen.",
      options: ["weil", "deshalb", "obwohl", "dass"],
      answerIndex: 1,
      explanation_de: "deshalb = Position 1, danach Verb Position 2 (kann).",
    },
  },
};
