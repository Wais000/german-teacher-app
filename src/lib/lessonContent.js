// Core reference content per topic. Kept in code (not DB) so lessons always
// load instantly even with no AI key configured. The "Ask for more examples"
// button on each lesson page calls the AI to extend this dynamically.

export const LESSON_CONTENT = {
  "nominativ-akkusativ-dativ-genitiv": {
    rule_de:
      "Der Kasus (die Fälle) zeigt, welche Rolle ein Nomen im Satz spielt: Nominativ = wer/was handelt (Subjekt), Akkusativ = wen/was direkt betroffen ist (direktes Objekt), Dativ = wem etwas gegeben/getan wird (indirektes Objekt), Genitiv = wessen (Besitz/Zugehörigkeit). Das Verb bestimmt oft, welchen Kasus ein Objekt bekommt.",
    rule_dari:
      "کیس (حالت دستوری) نشان می‌دهد که یک اسم در جمله چه نقشی دارد: نومیناتیف = فاعل (چه کسی/چه چیزی عمل می‌کند)، آکوزاتیف = مفعول مستقیم، داتیف = مفعول غیرمستقیم (به چه کسی چیزی داده می‌شود)، جنیتیف = مالکیت. در زبان دری این نقش‌ها معمولاً با ترتیب کلمات و کلمات کمکی مثل «را» و «به» نشان داده می‌شوند، نه با تغییر شکل کلمه.",
    comparison_de:
      "Dari markiert Objekte oft nur mit Wortstellung und Hilfswörtern (را für Akkusativ-ähnliche Funktion, به für Dativ-ähnliche Funktion), nicht durch veränderte Artikel. Deutsch dagegen verändert den Artikel selbst (der → den → dem → des). Das ist der Kern deiner Schwierigkeit: dein Sprachgefühl sagt dir die Wortstellung korrekt, aber der Artikel muss zusätzlich 'mitgehen'.",
    comparison_dari:
      "زبان دری مفعول را بیشتر با ترتیب کلمات و کلمات کمکی مانند «را» و «به» نشان می‌دهد، نه با تغییر شکل خود کلمه. اما در آلمانی خودِ آرتیکل تغییر می‌کند (der → den → dem → des). این تفاوت اصلی است که باید روی آن کار کنیم.",
    examples: [
      { de: "Der Mann gibt dem Kind den Ball.", dari: "مرد توپ را به کودک می‌دهد.", note_de: "Der Mann = Nominativ, dem Kind = Dativ, den Ball = Akkusativ", note_dari: "مرد = فاعل، کودک = مفعول غیرمستقیم، توپ = مفعول مستقیم" },
      { de: "Ich sehe den Mann.", dari: "من مرد را می‌بینم.", note_de: "sehen verlangt Akkusativ → den Mann", note_dari: "فعل «دیدن» آکوزاتیف می‌گیرد" },
      { de: "Das Auto meines Vaters ist neu.", dari: "موتر پدرم نو است.", note_de: "meines Vaters = Genitiv (Besitz)", note_dari: "meines Vaters = حالت ملکی" },
    ],
    exercise: {
      question: "Ich helfe ___ Frau.",
      options: ["die", "der", "den", "dem"],
      answerIndex: 1,
      explanation_de: "helfen verlangt Dativ. Feminin Dativ Singular = der.",
      explanation_dari: "فعل helfen داتیف می‌گیرد. حالت داتیف مؤنث مفرد = der.",
    },
  },

  "artikel-system": {
    rule_de:
      "Die Artikel verändern sich systematisch nach Kasus und Geschlecht. Lerne sie nicht einzeln, sondern als Muster: bestimmter Artikel (der/die/das/den/dem/des), unbestimmter Artikel (ein/eine/einen/einem/einer/eines), Negativartikel (kein/keine/keinen/keinem/keiner/keines) folgen fast identischen Endungsmustern.",
    rule_dari:
      "آرتیکل‌ها به شکل سیستماتیک بر اساس کیس و جنسیت تغییر می‌کنند. بهتر است آن‌ها را نه تک‌تک، بلکه به عنوان یک الگو یاد بگیری: آرتیکل معین، آرتیکل نامعین و آرتیکل منفی تقریباً از یک الگوی پایانه پیروی می‌کنند.",
    comparison_de:
      "Dari hat keine Artikel, die sich nach Kasus richten — Bestimmtheit wird oft durch Kontext oder اضافه (ezafe) ausgedrückt. Das bedeutet: du musst dieses Muster explizit auswendig automatisieren, weil dein Sprachgefühl dir hier nicht hilft.",
    comparison_dari:
      "زبان دری آرتیکل مشخصی که بر اساس کیس تغییر کند، ندارد. بنابراین این الگو باید آگاهانه و با تمرین تکراری در ذهن خودکار شود.",
    examples: [
      { de: "Der Lehrer / den Lehrer / dem Lehrer / des Lehrers", dari: "معلم (در چهار حالت)", note_de: "Maskulin Singular durch alle vier Kasus", note_dari: "مذکر مفرد در هر چهار کیس" },
      { de: "Ein Buch / kein Buch / einem Buch", dari: "یک کتاب / هیچ کتابی / به یک کتاب", note_de: "Neutrum Nominativ/Akkusativ gleich, Dativ ändert sich", note_dari: "خنثی در نومیناتیف و آکوزاتیف یکسان است، در داتیف تغییر می‌کند" },
    ],
    exercise: {
      question: "Er hat ___ Auto (kein-).",
      options: ["kein", "keinen", "keine", "keinem"],
      answerIndex: 0,
      explanation_de: "Auto ist Neutrum, Akkusativ Neutrum = kein (gleich wie Nominativ).",
      explanation_dari: "Auto خنثی است، در آکوزاتیف خنثی شکل آن با نومیناتیف یکسان می‌ماند: kein.",
    },
  },

  "verben-mit-akkusativ-dativ": {
    rule_de:
      "Manche Verben verlangen immer Akkusativ (sehen, kaufen, brauchen), manche immer Dativ (helfen, danken, gefallen), manche beide gleichzeitig (geben, zeigen, erklären: Dativ = Person, Akkusativ = Sache). Das musst du pro Verb lernen, nicht per Regel ableiten.",
    rule_dari:
      "برخی افعال همیشه آکوزاتیف می‌گیرند (sehen، kaufen، brauchen)، برخی همیشه داتیف (helfen، danken، gefallen)، و برخی هر دو را همزمان (geben، zeigen، erklären: داتیف = شخص، آکوزاتیف = چیز). این را باید برای هر فعل جداگانه حفظ کرد.",
    comparison_de:
      "Im Dari gibt es diese feste Verb-Kasus-Bindung nicht auf dieselbe Weise; die Bedeutung ergibt sich aus Präpositionen wie 'به'. Deshalb hilft dir Übersetzen hier wenig — du musst die deutsche Verbliste automatisieren.",
    comparison_dari:
      "در دری این پیوند ثابتِ فعل با کیس به همین شکل وجود ندارد؛ معنا بیشتر از طریق حروف اضافه مانند «به» ساخته می‌شود. بنابراین ترجمه کردن کمک زیادی نمی‌کند و باید فهرست افعال آلمانی را حفظ و خودکار کرد.",
    examples: [
      { de: "Ich helfe meinem Freund.", dari: "من به دوستم کمک می‌کنم.", note_de: "helfen + Dativ (nicht Akkusativ!)", note_dari: "helfen همیشه با داتیف می‌آید" },
      { de: "Ich zeige dem Kind das Bild.", dari: "من عکس را به کودک نشان می‌دهم.", note_de: "zeigen: Dativ (Person) + Akkusativ (Sache)", note_dari: "zeigen: داتیف برای شخص، آکوزاتیف برای چیز" },
      { de: "Kannst du mir antworten?", dari: "می‌توانی به من جواب بدهی؟", note_de: "antworten + Dativ", note_dari: "antworten با داتیف می‌آید" },
    ],
    exercise: {
      question: "Er dankt ___ Lehrer.",
      options: ["den", "dem", "der", "des"],
      answerIndex: 1,
      explanation_de: "danken verlangt Dativ. Maskulin Dativ Singular = dem.",
      explanation_dari: "danken داتیف می‌گیرد. حالت داتیف مذکر مفرد = dem.",
    },
  },

  praepositionen: {
    rule_de:
      "Manche Präpositionen verlangen immer Akkusativ (durch, für, gegen, ohne, um), manche immer Dativ (aus, bei, mit, nach, seit, von, zu), und die Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) hängen von der Frage ab: WO? → Dativ (Ort/Zustand), WOHIN? → Akkusativ (Richtung/Bewegung).",
    rule_dari:
      "برخی حروف اضافه همیشه آکوزاتیف می‌گیرند، برخی همیشه داتیف، و حروف اضافه دوجهته بستگی به سؤال دارند: کجا؟ (WO) → داتیف (مکان ثابت)، به کجا؟ (WOHIN) → آکوزاتیف (حرکت به سمتی).",
    comparison_de:
      "Dari unterscheidet Ort und Richtung meist nicht durch eine Kasusänderung des Nomens, sondern eher durch das Verb oder Kontext. Deutsch dagegen kodiert genau diesen Unterschied im Artikel — das ist der Kern der Wechselpräpositionen.",
    comparison_dari:
      "زبان دری معمولاً تفاوت مکان و جهت را با تغییر کیس اسم نشان نمی‌دهد، بلکه بیشتر از طریق فعل یا بافت جمله مشخص می‌شود. اما آلمانی دقیقاً همین تفاوت را در آرتیکل کدگذاری می‌کند — این هسته اصلی حروف اضافه دوجهته است.",
    examples: [
      { de: "Ich bin in der Schule.", dari: "من در مکتب هستم.", note_de: "WO? → Dativ: in der Schule", note_dari: "کجا؟ → داتیف" },
      { de: "Ich gehe in die Schule.", dari: "من به مکتب می‌روم.", note_de: "WOHIN? → Akkusativ: in die Schule", note_dari: "به کجا؟ → آکوزاتیف" },
      { de: "Das Geschenk ist für dich.", dari: "این تحفه برای توست.", note_de: "für + immer Akkusativ", note_dari: "für همیشه آکوزاتیف می‌گیرد" },
    ],
    exercise: {
      question: "Das Buch liegt auf ___ Tisch. (Ort, keine Bewegung)",
      options: ["den", "dem", "der", "des"],
      answerIndex: 1,
      explanation_de: "WO? (Zustand, keine Bewegung) → Dativ. Maskulin Dativ = dem.",
      explanation_dari: "این سؤال «کجا» است نه «به کجا»، پس داتیف لازم است: dem.",
    },
  },

  genitiv: {
    rule_de:
      "Der Genitiv drückt Besitz/Zugehörigkeit aus und ist typisch für formelles/geschriebenes Deutsch. In der gesprochenen Sprache wird er oft durch 'von + Dativ' ersetzt. Für TELC B2 solltest du beide Formen kennen und wissen, wann welche natürlich klingt.",
    rule_dari:
      "جنیتیف مالکیت را نشان می‌دهد و بیشتر در آلمانی رسمی و نوشتاری استفاده می‌شود. در زبان گفتاری اغلب با «von + داتیف» جایگزین می‌شود. برای TELC B2 باید هر دو شکل را بدانی و بدانی کجا کدام طبیعی‌تر است.",
    comparison_de:
      "Dari drückt Besitz meist durch die Ezafe-Konstruktion aus (Auto-e Vater = 'Auto des Vaters'), was strukturell dem deutschen 'von + Dativ' näher ist als dem formellen Genitiv mit verändertem Artikel.",
    comparison_dari:
      "زبان دری مالکیت را معمولاً با ساختار اضافه نشان می‌دهد (موترِ پدر)، که از نظر ساختاری به «von + داتیف» آلمانی نزدیک‌تر است تا به جنیتیف رسمی با آرتیکل تغییر‌یافته.",
    examples: [
      { de: "Das Auto meines Vaters ist neu.", dari: "موتر پدرم نو است.", note_de: "formell/schriftlich: Genitiv", note_dari: "رسمی/نوشتاری: جنیتیف" },
      { de: "Das Auto von meinem Vater ist neu.", dari: "موتر پدرم نو است.", note_de: "gesprochen, gleich natürlich", note_dari: "گفتاری، به همان اندازه طبیعی" },
      { de: "Trotz des Regens gingen wir spazieren.", dari: "با وجود باران، ما به پیاده‌روی رفتیم.", note_de: "trotz + Genitiv (feste Präposition)", note_dari: "trotz حرف اضافه‌ای است که جنیتیف می‌گیرد" },
    ],
    exercise: {
      question: "Das Haus ___ Frau ist groß. (formell, Genitiv)",
      options: ["die", "der", "des", "dem"],
      answerIndex: 1,
      explanation_de: "Feminin Genitiv Singular = der (Ausnahme: bleibt gleich wie Dativ).",
      explanation_dari: "جنیتیف مؤنث مفرد = der (استثناً مثل داتیف باقی می‌ماند).",
    },
  },

  adjektivdeklination: {
    rule_de:
      "Die Adjektivendung hängt davon ab, ob schon ein Artikel die Information über Kasus/Geschlecht trägt. Nach bestimmtem Artikel reicht meist -e/-en (schwache Deklination). Ohne Artikel muss das Adjektiv selbst die volle Information tragen (starke Deklination, wie ein Artikel-Ersatz).",
    rule_dari:
      "پایانه صفت بستگی دارد به این‌که آیا آرتیکل قبلاً اطلاعات کیس/جنسیت را حمل می‌کند یا نه. بعد از آرتیکل معین معمولاً -e/-en کافی است. بدون آرتیکل، خودِ صفت باید تمام اطلاعات را حمل کند، انگار خودش جای آرتیکل را می‌گیرد.",
    comparison_de:
      "Dari verändert Adjektive nicht nach Kasus oder Geschlecht — sie bleiben unverändert. Das ist ein Bereich, wo Deutsch grammatische Information verteilt, die Dari gar nicht markiert. Das braucht bewusste Automatisierung.",
    comparison_dari:
      "در دری صفت بر اساس کیس یا جنسیت تغییر نمی‌کند و ثابت می‌ماند. این یکی از جاهایی است که آلمانی اطلاعاتی را نشان می‌دهد که دری اصلاً نشان نمی‌دهد، پس نیاز به تمرین آگاهانه دارد.",
    examples: [
      { de: "der große Mann (nach bestimmtem Artikel: -e)", dari: "مرد بلندقد (بعد از آرتیکل معین)", note_de: "schwache Deklination", note_dari: "صرف ضعیف" },
      { de: "ein großer Mann (kein Artikelsignal: Adjektiv trägt -er)", dari: "یک مرد بلندقد", note_de: "starke Deklination, Adjektiv = Artikel-Ersatz", note_dari: "صرف قوی، صفت جای آرتیکل را می‌گیرد" },
      { de: "mit kaltem Wasser (ohne Artikel, Dativ Neutrum)", dari: "با آب سرد", note_de: "starke Endung -em zeigt den Dativ", note_dari: "پایانه قوی -em داتیف را نشان می‌دهد" },
    ],
    exercise: {
      question: "Ich trinke gern___ Kaffee (ohne Artikel, Akkusativ maskulin).",
      options: ["-e", "-en", "-em", "-es"],
      answerIndex: 1,
      explanation_de: "Ohne Artikel + Akkusativ Maskulin → starke Endung -en.",
      explanation_dari: "بدون آرتیکل + آکوزاتیف مذکر → پایانه قوی -en.",
    },
  },

  wortstellung: {
    rule_de:
      "Im Hauptsatz steht das konjugierte Verb immer an Position 2 — unabhängig davon, was davor steht. Im Nebensatz (nach weil, dass, obwohl, wenn...) wandert das konjugierte Verb ans Satzende.",
    rule_dari:
      "در جمله اصلی، فعل صرف‌شده همیشه در جایگاه دوم قرار می‌گیرد — فرقی نمی‌کند قبل از آن چه چیزی باشد. در جمله پیرو (بعد از weil، dass، obwohl، wenn...) فعل صرف‌شده به انتهای جمله می‌رود.",
    comparison_de:
      "Im Dari steht das Verb meist am Satzende, unabhängig vom Satztyp — das deutsche 'Verb-Zweit'-Prinzip im Hauptsatz existiert im Dari nicht. Deshalb ist 'Heute gehe ich...' (Verb an Position 2, Subjekt danach) für dich ungewohnt, obwohl es sich falsch anfühlen kann.",
    comparison_dari:
      "در دری فعل معمولاً در انتهای جمله می‌آید، فرقی نمی‌کند نوع جمله چه باشد — قانون «فعل در جایگاه دوم» در جمله اصلی آلمانی در دری وجود ندارد. به همین دلیل جمله «Heute gehe ich...» (فعل در جایگاه دوم، فاعل بعد از آن) برایت غیرعادی به نظر می‌رسد، هرچند ممکن است اشتباه احساس شود.",
    examples: [
      { de: "Heute gehe ich zur Arbeit.", dari: "امروز من به کار می‌روم.", note_de: "Verb bleibt Position 2, Subjekt rutscht nach hinten", note_dari: "فعل در جایگاه دوم می‌ماند، فاعل بعد از آن می‌آید" },
      { de: "Ich gehe zur Arbeit, weil ich Geld verdienen muss.", dari: "من به کار می‌روم، زیرا باید پول به دست بیاورم.", note_de: "Nebensatz: konjugiertes Verb (muss) am Ende", note_dari: "جمله پیرو: فعل صرف‌شده در پایان" },
      { de: "Obwohl es regnet, gehen wir spazieren.", dari: "با وجود اینکه باران می‌بارد، ما پیاده‌روی می‌رویم.", note_de: "Nebensatz zuerst → Verb im Hauptsatz direkt danach (Position 2 im Gesamtsatz)", note_dari: "جمله پیرو اول → فعل جمله اصلی بلافاصله بعد از آن" },
    ],
    exercise: {
      question: "Welche Reihenfolge ist korrekt?",
      options: ["Heute ich gehe zur Arbeit.", "Heute gehe ich zur Arbeit.", "Ich heute gehe zur Arbeit.", "Gehe ich heute zur Arbeit."],
      answerIndex: 1,
      explanation_de: "Das konjugierte Verb (gehe) muss an Position 2 stehen.",
      explanation_dari: "فعل صرف‌شده (gehe) باید در جایگاه دوم بیاید.",
    },
  },

  "konjunktiv-2": {
    rule_de:
      "Konjunktiv II drückt Irreales, Höfliches und Hypothetisches aus: würde + Infinitiv (für die meisten Verben), hätte/wäre/könnte/sollte/müsste/dürfte für häufige Verben direkt. Typisch: Wunsch, höfliche Bitte, unrealer Bedingungssatz.",
    rule_dari:
      "کنژنکتیف دوم چیزهای غیرواقعی، مؤدبانه و فرضی را بیان می‌کند: würde + مصدر (برای اکثر افعال)، و hätte/wäre/könnte/sollte/müsste/dürfte برای افعال پرکاربرد به‌طور مستقیم. کاربرد معمول: آرزو، درخواست مؤدبانه، جمله شرطی غیرواقعی.",
    comparison_de:
      "Dari hat eine eigene Konjunktiv-/Wunschform, aber die deutsche Struktur mit 'wenn...hätte...würde' (zwei Verbformen im selben Satz) ist spezifisch deutsch. Am besten denkst du in Mustern: 'Wenn ich X hätte, würde ich Y machen.'",
    comparison_dari:
      "دری شکل خاص خودش برای آرزو/فرض دارد، اما ساختار آلمانیِ «wenn...hätte...würde» (دو شکل فعلی در یک جمله) مخصوص آلمانی است. بهتر است این را به عنوان یک الگو حفظ کنی: «Wenn ich X hätte, würde ich Y machen.»",
    examples: [
      { de: "Wenn ich mehr Zeit hätte, würde ich mehr Deutsch lernen.", dari: "اگر وقت بیشتری می‌داشتم، آلمانی بیشتر یاد می‌گرفتم.", note_de: "unreale Bedingung: hätte + würde", note_dari: "شرط غیرواقعی" },
      { de: "Könnten Sie mir bitte helfen?", dari: "می‌شود لطفاً به من کمک کنید؟", note_de: "höfliche Bitte mit könnte", note_dari: "درخواست مؤدبانه" },
      { de: "Ich wünschte, ich hätte mehr Vokabeln gelernt.", dari: "کاش لغات بیشتری یاد گرفته بودم.", note_de: "Wunsch, unerfüllt", note_dari: "آرزوی برآورده‌نشده" },
    ],
    exercise: {
      question: "Wenn ich Zeit ___, würde ich dich besuchen.",
      options: ["habe", "hätte", "hatte", "haben"],
      answerIndex: 1,
      explanation_de: "Unreale Bedingung im Konjunktiv II: hätte.",
      explanation_dari: "شرط غیرواقعی در کنژنکتیف دوم: hätte.",
    },
  },

  passiv: {
    rule_de:
      "Vorgangspassiv (werden + Partizip II) beschreibt einen Vorgang/Prozess: Das Auto wird repariert (es passiert gerade/allgemein). Zustandspassiv (sein + Partizip II) beschreibt ein Ergebnis/einen Zustand: Das Auto ist repariert (fertig).",
    rule_dari:
      "مجهول فرآیندی (werden + صفت مفعولی) یک رویداد/فرآیند را توصیف می‌کند: موتر تعمیر می‌شود (در حال انجام است). مجهول حالتی (sein + صفت مفعولی) یک نتیجه/حالت را توصیف می‌کند: موتر تعمیر شده است (تمام شده).",
    comparison_de:
      "Dari drückt Passiv oft anders aus (z.B. mit 'شدن'), und der Unterschied zwischen Prozess und Ergebnis-Zustand ist im Deutschen viel strikter grammatikalisiert (werden vs. sein) als im Dari.",
    comparison_dari:
      "دری مجهول را معمولاً به شکل دیگری بیان می‌کند (مثلاً با «شدن»)، و تفاوت میان فرآیند و نتیجه در آلمانی بسیار دقیق‌تر از نظر دستوری مشخص شده (werden در برابر sein) تا در دری.",
    examples: [
      { de: "Das Auto wird gerade repariert.", dari: "موتر همین حالا در حال تعمیر شدن است.", note_de: "Vorgangspassiv: Prozess läuft", note_dari: "مجهول فرآیندی" },
      { de: "Das Auto ist schon repariert.", dari: "موتر قبلاً تعمیر شده است.", note_de: "Zustandspassiv: Ergebnis/Zustand", note_dari: "مجهول حالتی" },
      { de: "In Deutschland wird viel Bürokratie erledigt.", dari: "در آلمان بروکراسی زیادی انجام می‌شود.", note_de: "typisch für formelle/schriftliche Sprache", note_dari: "معمولاً در زبان رسمی/نوشتاری" },
    ],
    exercise: {
      question: "Die Tür ___ schon repariert. (Zustand, fertig)",
      options: ["wird", "ist", "war", "hat"],
      answerIndex: 1,
      explanation_de: "Zustandspassiv = sein + Partizip II.",
      explanation_dari: "مجهول حالتی = sein + صفت مفعولی.",
    },
  },

  relativsaetze: {
    rule_de:
      "Das Relativpronomen (der/die/das/den/dem/dessen/deren/denen) richtet sich NICHT nach dem Bezugswort im Hauptsatz, sondern nach seiner eigenen Rolle (Kasus) im Relativsatz.",
    rule_dari:
      "ضمیر موصولی (der/die/das/den/dem/dessen/deren/denen) بر اساس نقش خودش (کیس) در جمله موصولی تعیین می‌شود، نه بر اساس نقش کلمه مرجع در جمله اصلی.",
    comparison_de:
      "Dari nutzt oft 'که' als universellen Relativsatz-Marker ohne Kasusänderung. Deutsch dagegen kodiert die genaue grammatische Rolle im Pronomen selbst — deshalb musst du bei jedem Relativsatz neu fragen: welche Rolle spielt das Bezugswort INNERHALB des Nebensatzes?",
    comparison_dari:
      "دری اغلب از «که» به‌عنوان نشانه موصولی جهانی بدون تغییر کیس استفاده می‌کند. اما آلمانی نقش دقیق دستوری را در خودِ ضمیر کدگذاری می‌کند — به همین دلیل باید در هر جمله موصولی دوباره بپرسی: کلمه مرجع درون جمله پیرو چه نقشی دارد؟",
    examples: [
      { de: "Der Mann, der dort steht, ist mein Nachbar.", dari: "مردی که آنجا ایستاده، همسایه من است.", note_de: "der = Nominativ im Relativsatz (er steht)", note_dari: "der = نومیناتیف در جمله پیرو" },
      { de: "Der Mann, dem ich geholfen habe, ist mein Nachbar.", dari: "مردی که به او کمک کردم، همسایه من است.", note_de: "dem = Dativ (helfen + Dativ)", note_dari: "dem = داتیف زیرا helfen داتیف می‌گیرد" },
      { de: "Das Buch, das ich gelesen habe, war spannend.", dari: "کتابی که خواندم، جالب بود.", note_de: "das = Akkusativ (ich habe es gelesen)", note_dari: "das = آکوزاتیف" },
    ],
    exercise: {
      question: "Die Frau, ___ ich geholfen habe, heißt Anna. (helfen + Dativ)",
      options: ["die", "der", "denen", "deren"],
      answerIndex: 1,
      explanation_de: "helfen verlangt Dativ. Feminin Dativ Relativpronomen = der.",
      explanation_dari: "helfen داتیف می‌گیرد. ضمیر موصولی داتیف مؤنث = der.",
    },
  },

  "verb-praeposition": {
    rule_de:
      "Viele Verben verbinden sich fest mit einer bestimmten Präposition + Kasus (warten AUF + Akk., sich freuen ÜBER + Akk., abhängen VON + Dativ). Bei Pronomen-Bezug auf Sachen benutzt man 'da(r)+Präposition' statt eines Personalpronomens: Ich warte darauf (nicht: auf es).",
    rule_dari:
      "بسیاری از افعال به‌طور ثابت با یک حرف اضافه مشخص + کیس ترکیب می‌شوند. وقتی به یک چیز (نه شخص) اشاره می‌شود، از «da(r)+حرف اضافه» به‌جای ضمیر شخصی استفاده می‌شود: Ich warte darauf (نه: auf es).",
    comparison_de:
      "Dari nutzt oft eigene feste Verb-Präposition-Kombinationen, die nicht direkt übersetzbar sind. Wort-für-Wort-Übersetzung funktioniert hier fast nie — du musst jede Kombination als festes Paar lernen.",
    comparison_dari:
      "دری هم ترکیب‌های ثابت فعل-حرف‌اضافه خودش را دارد که مستقیماً قابل ترجمه نیستند. ترجمه کلمه‌به‌کلمه اینجا تقریباً هرگز کار نمی‌کند — باید هر ترکیب را به‌عنوان یک جفت ثابت یاد بگیری.",
    examples: [
      { de: "Ich warte auf den Bus. → Ich warte darauf.", dari: "من منتظر بس هستم. → من منتظر آن هستم.", note_de: "warten auf + Akk.; da(r)+Präp. für Sachen", note_dari: "warten auf + آکوزاتیف؛ برای اشیا از da(r) استفاده می‌شود" },
      { de: "Das hängt von deiner Entscheidung ab.", dari: "این به تصمیم تو بستگی دارد.", note_de: "abhängen von + Dativ", note_dari: "abhängen von + داتیف" },
      { de: "Ich freue mich auf das Wochenende.", dari: "من منتظر آخر هفته هستم (با شوق).", note_de: "sich freuen auf = Vorfreude (Zukunft)", note_dari: "sich freuen auf = اشتیاق برای آینده" },
    ],
    exercise: {
      question: "Ich interessiere mich ___ Musik.",
      options: ["an", "für", "auf", "über"],
      answerIndex: 1,
      explanation_de: "Feste Kombination: sich interessieren für + Akkusativ.",
      explanation_dari: "ترکیب ثابت: sich interessieren für + آکوزاتیف.",
    },
  },

  konnektoren: {
    rule_de:
      "Konnektoren verbinden Sätze und Ideen. Wichtig ist die Wortstellung, die jeder Konnektor auslöst: manche schieben das Verb ans Ende (weil, obwohl), manche stehen auf Position 0 und verändern die Hauptsatzstellung nicht direkt (und, aber, denn), manche zählen als Position 1 und lösen Verb-Position-2 im Hauptsatz aus (deshalb, trotzdem, außerdem).",
    rule_dari:
      "حروف ربط جملات و ایده‌ها را به هم وصل می‌کنند. نکته مهم ترتیب کلماتی است که هر حرف ربط ایجاد می‌کند: برخی فعل را به انتها می‌برند (weil، obwohl)، برخی در جایگاه صفر می‌آیند و ترتیب جمله اصلی را مستقیماً تغییر نمی‌دهند (und، aber، denn)، و برخی به‌عنوان جایگاه یک حساب می‌شوند و باعث می‌شوند فعل در جایگاه دوم بیاید (deshalb، trotzdem، außerdem).",
    comparison_de:
      "Im Dari haben Konnektoren keinen direkten Einfluss auf die Verbposition — das deutsche System, bei dem der Konnektor selbst die Satzstruktur bestimmt, ist ungewohnt und braucht bewusstes Üben pro Konnektor-Typ.",
    comparison_dari:
      "در دری حروف ربط تأثیر مستقیمی بر جایگاه فعل ندارند — سیستم آلمانی که در آن خودِ حرف ربط ساختار جمله را تعیین می‌کند، غیرعادی است و نیاز به تمرین آگاهانه برای هر نوع حرف ربط دارد.",
    examples: [
      { de: "Ich bin müde, deshalb gehe ich früh ins Bett.", dari: "خسته‌ام، به همین دلیل زود به رخت‌خواب می‌روم.", note_de: "deshalb = Position 1 → Verb Position 2", note_dari: "deshalb جایگاه یک → فعل جایگاه دو" },
      { de: "Obwohl ich müde bin, gehe ich noch spazieren.", dari: "با وجود اینکه خسته‌ام، هنوز به پیاده‌روی می‌روم.", note_de: "obwohl = Nebensatz, Verb am Ende", note_dari: "obwohl = جمله پیرو، فعل در انتها" },
      { de: "Einerseits will ich sparen, andererseits möchte ich reisen.", dari: "از یک طرف می‌خواهم پس‌انداز کنم، از طرف دیگر می‌خواهم سفر کنم.", note_de: "Gegenüberstellung zweier Aspekte", note_dari: "مقایسه دو جنبه" },
    ],
    exercise: {
      question: "Ich habe keine Zeit, ___ kann ich nicht kommen.",
      options: ["weil", "deshalb", "obwohl", "dass"],
      answerIndex: 1,
      explanation_de: "deshalb = Position 1, danach Verb Position 2 (kann).",
      explanation_dari: "deshalb جایگاه یک است، بعد از آن فعل در جایگاه دو می‌آید (kann).",
    },
  },
};
