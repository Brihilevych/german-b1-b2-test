"use strict";

const q = (text, options, answer, reading = "") => ({ text, options, answer, reading });

const b1 = [
  // 1–10 Lexik Alltag
  q("Welches Wort passt: Ich nehme zum Frühstück gern ___.", ["die Marmelade", "den Verkehr", "das Konto", "die Rechnung"], 0),
  q("„sich verspäten“ bedeutet:", ["zu früh kommen", "zu spät kommen", "umziehen", "wiederholen"], 1),
  q("Im Hotel möchten Sie ...", ["ein Zimmer reservieren", "eine Rechnung zahlen", "eine Straße überqueren", "eine Prüfung bestehen"], 0),
  q("Was sagt man in einem Restaurant?", ["Ich hätte gern die Speisekarte.", "Ich habe einen Termin.", "Ich suche eine Wohnung.", "Ich nehme Urlaub."], 0),
  q("Das Gegenteil von „laut“ ist:", ["leise", "hell", "breit", "neu"], 0),
  q("„Der Fahrstuhl ist defekt.“ bedeutet:", ["Der Fahrstuhl funktioniert nicht.", "Der Fahrstuhl ist frei.", "Der Fahrstuhl fährt schnell.", "Der Fahrstuhl ist neu."], 0),
  q("Welche Aussage passt zu „ausgebucht“?", ["Keine Plätze sind verfügbar.", "Alles ist billig.", "Der Laden ist geöffnet.", "Das Essen ist fertig."], 0),
  q("Eine „Kündigung“ betrifft:", ["das Ende eines Vertrags", "den Beginn eines Urlaubs", "eine Einladung", "eine Hausaufgabe"], 0),
  q("„Ich habe mich erkältet“ bedeutet:", ["Ich bin krank.", "Ich bin müde.", "Ich habe mich verlaufen.", "Ich habe gegessen."], 0),
  q("Was braucht man für eine Reise mit dem Zug?", ["eine Fahrkarte", "eine Visitenkarte", "eine Akte", "eine Pauschale"], 0),

  // 11–20 Beruf
  q("Im Vorstellungsgespräch wird man nach der __ gefragt.", ["Berufserfahrung", "Essenszeit", "Reisezeit", "Hausnummer"], 0),
  q("„Überstunden machen“ bedeutet:", ["länger arbeiten", "früher gehen", "Urlaub nehmen", "krank sein"], 0),
  q("Was gehört zu einer Bewerbung?", ["Lebenslauf", "Kontoauszug", "Fahrplan", "Stundenplan"], 0),
  q("Der Kollege ist für die Kunden zuständig. Er arbeitet in:", ["der Kundenbetreuung", "der Forschung", "der Reinigung", "dem Lager"], 0),
  q("„eine Stelle antreten“ bedeutet:", ["eine neue Arbeit beginnen", "eine Arbeit beenden", "eine Pause machen", "eine Bewerbung schreiben"], 0),
  q("Welche Person entscheidet über Einstellungen?", ["Personalabteilung", "Verkehrsbüro", "Hausverwaltung", "Redaktion"], 0),
  q("Ein Arbeitsvertrag regelt:", ["Rechte und Pflichten", "Urlaubsziele", "Speisepläne", "Wohnungsgröße"], 0),
  q("„Das Projekt hat Vorrang“ bedeutet:", ["Es ist besonders wichtig.", "Es ist beendet.", "Es ist privat.", "Es ist zu teuer."], 0),
  q("Bei einer Videokonferenz müssen Teilnehmer:", ["eingeschaltet sein", "zum Bahnhof fahren", "das Büro verlassen", "im Labor arbeiten"], 0),
  q("„die Deadline einhalten“ bedeutet:", ["den Termin erfüllen", "den Vertrag kündigen", "die Rechnung drucken", "die Pause verlängern"], 0),

  // 21–30 Deutsch ↔ Ukrainisch
  q("„die Verantwortung“ heißt auf Ukrainisch:", ["відповідальність", "можливість", "запізнення", "порада"], 0),
  q("„zunehmen“ heißt auf Ukrainisch:", ["набрати вагу", "схуднути", "працювати", "дихати"], 0),
  q("„надійний“ heißt auf Deutsch:", ["zuverlässig", "umständlich", "eilig", "bunt"], 0),
  q("„die Umgebung“ heißt auf Ukrainisch:", ["довкілля", "підлога", "вікно", "радість"], 0),
  q("„довгостроковий“ heißt auf Deutsch:", ["langfristig", "vorübergehend", "heutig", "monatlich"], 0),
  q("„die Entwicklung“ heißt auf Ukrainisch:", ["розвиток", "розклад", "напрям", "проблема"], 0),
  q("„уникати“ heißt auf Deutsch:", ["vermeiden", "bestätigen", "beantragen", "begegnen"], 0),
  q("„die Erfahrung“ heißt auf Ukrainisch:", ["досвід", "враження", "участь", "полегшення"], 0),
  q("„sich erholen“ heißt auf Ukrainisch:", ["відпочити", "повторити", "відмовити", "розповісти"], 0),
  q("„рішуче“ heißt auf Deutsch:", ["entschlossen", "vorsichtig", "zufällig", "verspätet"], 0),

  // 31–40 Perfekt
  q("Gestern habe ich meiner Freundin eine Nachricht ___.", ["geschrieben", "schreiben", "geschrieben habe", "schrieb"], 0),
  q("Wir ___ am Wochenende nach Berlin gefahren.", ["haben", "sind", "werden", "waren"], 1),
  q("Hast du den Schlüssel gefunden? — Ja, ich ___ ihn ___.", ["habe … gefunden", "bin … gefunden", "hatte … finden", "werde … gefunden"], 0),
  q("Der Zug ___ pünktlich angekommen.", ["hat", "ist", "war", "wird"], 1),
  q("Sie hat den Kuchen selbst ___.", ["gebacken", "backte", "backen", "gebacken habe"], 0),
  q("„Ich ___ gestern zu Hause geblieben.“", ["bin", "habe", "werde", "hatte"], 0),
  q("Welche Form ist korrekt?", ["Wir haben viel gelacht.", "Wir sind viel gelacht.", "Wir lachen viel.", "Wir lachten viel."], 0),
  q("Er ___ den ganzen Tag gearbeitet.", ["hat", "ist", "wird", "war"], 0),
  q("Was ist Perfekt?", ["Ich habe das Fenster geöffnet.", "Ich öffnete das Fenster.", "Ich werde öffnen.", "Ich hatte geöffnet."], 0),
  q("Die Kinder ___ im Garten gespielt.", ["haben", "sind", "werden", "waren"], 0),

  // 41–50 Präteritum und Plusquamperfekt
  q("Als Kind ___ ich jeden Sommer bei Oma.", ["war", "bin", "hatte", "habe"], 0),
  q("Die Vorstellung ___ um acht Uhr.", ["begann", "hat begonnen", "beginnen", "begonnen"], 0),
  q("Als wir ankamen, ___ der Zug schon abgefahren.", ["hatte", "hat", "ist", "wird"], 0),
  q("Nach dem Regen ___ die Straße nass.", ["war", "ist", "hat", "wird"], 0),
  q("Sie ___ früher jeden Morgen joggen.", ["ging", "ist gegangen", "hat gegangen", "geht"], 0),
  q("Er ___ die Prüfung nicht bestanden, weil er nicht gelernt ___.", ["hatte … hatte", "hat … hatte", "hatte … hat", "ist … gewesen"], 0),
  q("Damals ___ es keine Smartphones.", ["gab", "hat gegeben", "gab es", "ist gegeben"], 0),
  q("Bevor sie abreiste, ___ sie ihre Tasche gepackt.", ["hatte", "hat", "ist", "wird"], 0),
  q("Ich ___ lange gewartet.", ["hatte", "habe", "bin", "werde"], 1),
  q("Welche Satzfolge ist Plusquamperfekt?", ["Nachdem er gegessen hatte, ging er schlafen.", "Nachdem er gegessen hat, geht er.", "Wenn er gegessen hätte, …", "Er wird gegessen haben."], 0),

  // 51–60 Futur
  q("Nächste Woche ___ wir nach Wien fahren.", ["werden", "haben", "sind", "waren"], 0),
  q("Bis morgen ___ ich den Bericht fertiggeschrieben haben.", ["werde", "hatte", "bin", "hat"], 0),
  q("Welche Aussage ist Futur II?", ["Bis Freitag wird sie den Kurs beendet haben.", "Sie beendet den Kurs.", "Sie hat den Kurs beendet.", "Sie wird den Kurs."], 0),
  q("Im nächsten Jahr ___ unsere Firma mehr Mitarbeiter einstellen.", ["wird", "hat", "ist", "war"], 0),
  q("„Du wirst dich an die Regeln gewöhnen.“ beschreibt:", ["eine Zukunftsabsicht", "eine Gegenwart", "eine abgeschlossene Handlung", "eine Bedingung"], 0),
  q("Bis 2030 ___ viele Prozesse digitalisiert sein.", ["werden", "waren", "haben", "sind"], 0),
  q("Futur I wird mit „werden“ und ... gebildet.", ["Infinitiv", "Partizip II", "Präteritum", "Konjunktiv"], 0),
  q("In zehn Jahren ___ wir dieses Problem gelöst haben.", ["werden", "haben", "waren", "sind"], 0),
  q("Sie ___ morgen nicht kommen können.", ["wird", "hat", "ist", "war"], 0),
  q("Bis du anrufst, ___ ich fertig gekocht haben.", ["werde", "hatte", "bin", "wäre"], 0),

  // 61–70 Lesen
  q("Text: „Die Bibliothek öffnet am Samstag um zehn Uhr und schließt um vierzehn Uhr.“ Wann öffnet sie?", ["Um 10 Uhr", "Um 14 Uhr", "Um 12 Uhr", "Um 8 Uhr"], 0,
    "Die Bibliothek öffnet am Samstag um zehn Uhr und schließt um vierzehn Uhr."),
  q("Text: „Der Zug fällt heute aus, deshalb fahren alle Busse in die Innenstadt.“ Warum fährt man heute Bus?", ["Der Zug fällt aus.", "Es gibt keinen Bus.", "Der Zug fährt zu schnell.", "Die Straßen sind gesperrt."], 0,
    "Der Zug fällt heute aus, deshalb fahren alle Busse in die Innenstadt."),
  q("Text: „Mara sucht eine ruhige Wohnung in der Nähe der Universität.“ Was ist ihr wichtig?", ["Ruhe und Nähe zur Universität", "Ein großer Balkon", "Ein Haus mit Garten", "Direkt am Bahnhof"], 0,
    "Mara sucht eine ruhige Wohnung in der Nähe der Universität."),
  q("Text: „Das Museum bietet für Gruppen ab zehn Personen eine Führung an.“ Für wen gilt das Angebot?", ["Für Gruppen ab zehn Personen", "Nur für Einzelbesucher", "Nur für Kinder", "Nur am Montag"], 0,
    "Das Museum bietet für Gruppen ab zehn Personen eine Führung an."),
  q("Text: „Bitte nehmen Sie die Nummer. Der Arzt ist heute leider außer Haus.“ Was soll man tun?", ["Eine Nummer ziehen", "Nach Hause gehen", "Sofort operiert werden", "Keine Therapie buchen"], 0,
    "Bitte nehmen Sie die Nummer. Der Arzt ist heute leider außer Haus."),
  q("Text: „Der Kurs beginnt erst, wenn mindestens fünf Teilnehmende angemeldet sind.“ Wann beginnt er?", ["Nach Anmeldung von fünf Personen", "Immer am Montag", "Nie", "Nach einem Monat"], 0,
    "Der Kurs beginnt erst, wenn mindestens fünf Teilnehmende angemeldet sind."),
  q("Text: „Das Paket wurde gestern zugestellt; eine Unterschrift war erforderlich.“ Was war nötig?", ["Eine Unterschrift", "Ein Auslandspass", "Eine Arztrechnung", "Eine Reservierung"], 0,
    "Das Paket wurde gestern zugestellt; eine Unterschrift war erforderlich."),
  q("Text: „Durch die Sperrung der Straße ist die Buslinie zum Markt umgeleitet.“ Was passiert?", ["Der Bus fährt einen Umweg.", "Der Bus fährt nicht.", "Die Straße ist neu.", "Der Markt ist geschlossen."], 0,
    "Durch die Sperrung der Straße ist die Buslinie zum Markt umgeleitet."),
  q("Text: „Die Teilnahme ist kostenlos, eine Anmeldung ist jedoch bis Freitag nötig.“ Was gilt?", ["Anmeldung bis Freitag", "Nur Barzahlung", "Teilnahme kostet Geld", "Keine Anmeldung"], 0,
    "Die Teilnahme ist kostenlos, eine Anmeldung ist jedoch bis Freitag nötig."),
  q("Text: „Die Ausstellung wurde wegen Umbauarbeiten vorübergehend geschlossen.“ Warum ist sie geschlossen?", ["Wegen Umbauarbeiten", "Wegen Krankheit", "Wegen eines Streiks", "Wegen Überfüllung"], 0,
    "Die Ausstellung wurde wegen Umbauarbeiten vorübergehend geschlossen."),

  // 71–80 Fälle und Präpositionen
  q("Ich habe ___ neuen Kollegen bereits kennengelernt.", ["den", "dem", "der", "des"], 0),
  q("Wir fahren mit ___ Bus zur Arbeit.", ["dem", "den", "der", "des"], 0),
  q("Das Geschenk ___ meiner Schwester liegt dort.", ["für", "mit", "bei", "aus"], 0),
  q("Er wartet ___ den Arzt.", ["auf", "für", "gegen", "ohne"], 0),
  q("Ich interessiere mich ___ moderne Kunst.", ["für", "zu", "nach", "gegen"], 0),
  q("Sie ist gestern ___ dem Zug nach München gefahren.", ["mit", "bei", "zu", "von"], 0),
  q("Das Foto hängt ___ der Wand.", ["an", "auf", "für", "durch"], 0),
  q("Der Termin wurde ___ Montag verschoben.", ["auf", "seit", "bei", "aus"], 0),
  q("Ich bin ___ einer Freundin zum Kaffee eingeladen.", ["von", "mit", "für", "über"], 0),
  q("Trotz ___ schlechten Wetters gingen wir spazieren.", ["des", "dem", "den", "der"], 0),

  // 81–90 Pronomen, Modalverben, Passiv
  q("Kannst du mir ___ Erklärung geben?", ["eine", "einen", "einem", "eines"], 0),
  q("Ich ___ heute früher gehen.", ["muss", "musste", "mußen", "müssen"], 0),
  q("Das Formular ___ vollständig ausgefüllt werden.", ["muss", "musst", "mussten", "mögen"], 0),
  q("Der Brief ___ morgen verschickt.", ["wird", "werden", "ist", "sein"], 0),
  q("Die Fenster ___ jeden Freitag geputzt.", ["werden", "wird", "seid", "war"], 0),
  q("Hast du ___ etwas gekauft?", ["dir", "dich", "du", "deiner"], 0),
  q("Das ist der Mann, ___ ich gestern getroffen habe.", ["den", "dem", "der", "dessen"], 0),
  q("Die Leute, ___ dort wohnen, sind freundlich.", ["die", "den", "der", "dessen"], 0),
  q("Obwohl es regnete, ___ wir weiter.", ["gingen", "gehen", "gehen werden", "ging"], 0),
  q("Wenn ich Zeit ___, komme ich vorbei.", ["habe", "hatte", "haben", "hätte"], 0),

  // 91–100 Vergleich, zusätzliche Infinitivstrukturen und Konjunktiv
  q("Heute ist es ___ als gestern.", ["kälter", "kalt", "am kalt", "kältesten"], 0),
  q("Dieses Problem ist ___ von allen.", ["das wichtigste", "wichtiger", "wichtig", "wichtigen"], 0),
  q("Ich bin so groß ___ mein Bruder.", ["wie", "als", "denn", "wie der"], 0),
  q("Er fährt ___ als früher.", ["langsamer", "langsam", "am langsam", "langsamen"], 0),
  q("Es ist besser, ___ Taxi zu nehmen.", ["ein", "einen", "mit", "dem"], 0),
  q("Ich habe vor, Deutsch ___.", ["zu lernen", "lernen", "gelernt", "lernte"], 0),
  q("Er fährt, ___ er nicht müde ist.", ["weil", "ob", "damit", "trotz"], 0),
  q("Ich wünsche mir, ich ___ mehr Zeit hätte.", ["hätte", "habe", "werde", "hatte"], 0),
  q("Wenn ich genug Geld hätte, ___ ich eine Weltreise machen.", ["würde", "werde", "habe", "hatte"], 0),
  q("Der Arzt empfiehlt, täglich ___ zu gehen.", ["spazieren", "spaziert", "spazieren gegangen", "zu spazieren"], 0)
];

const b2 = [
  // 1–10 Nuancierter Alltag
  q("Welches Wort passt am besten: Die Vereinbarung sollte ___ sein.", ["bindend", "bunt", "laut", "eilig"], 0),
  q("„jemandem etwas unterstellen“ bedeutet:", ["eine bestimmte Absicht vermuten", "jemanden einstellen", "etwas bestellen", "eine Rechnung begleichen"], 0),
  q("„auf unbestimmte Zeit“ heißt:", ["für eine unbekannte Dauer", "für einen Tag", "bis morgen", "jeden Monat"], 0),
  q("„etwas in Kauf nehmen“ bedeutet:", ["eine negative Folge akzeptieren", "etwas kaufen", "etwas verweigern", "etwas vorbereiten"], 0),
  q("„die Angelegenheit vertagen“ bedeutet:", ["die Angelegenheit verschieben", "die Angelegenheit beenden", "die Angelegenheit bezahlen", "die Angelegenheit veröffentlichen"], 0),
  q("„vorbehaltlich“ bedeutet hier:", ["unter einer bestimmten Voraussetzung", "ohne jede Ausnahme", "endgültig", "heimlich"], 0),
  q("„einer Sache nachgehen“ bedeutet:", ["eine Angelegenheit verfolgen", "eine Straße überqueren", "etwas verkaufen", "eine Meinung ablehnen"], 0),
  q("Eine „Auskünftei“ ist:", ["eine Stelle für Informationen", "eine Behörde für Reisen", "ein Restaurant", "eine Werkstatt"], 0),
  q("„inwiefern“ fragt nach:", ["Umfang oder Zusammenhang", "Uhrzeit", "Ort", "Alter"], 0),
  q("„das Missverständnis ausräumen“ bedeutet:", ["Unklarheit beseitigen", "einen Streit vermeiden", "eine Pause machen", "eine Regel ändern"], 0),

  // 11–20 Beruf und Gesellschaft
  q("„die Zielgruppe ansprechen“ bedeutet:", ["bestimmte Kundengruppen erreichen", "alle Angestellten entlassen", "einen Vertrag kündigen", "ein Büro suchen"], 0),
  q("„eine Maßnahme evaluieren“ bedeutet:", ["die Wirkung prüfen", "die Maßnahme verschieben", "die Kosten erhöhen", "die Verantwortung übernehmen"], 0),
  q("Der Begriff „KPI“ bezeichnet:", ["eine Kennzahl", "eine Urlaubsregel", "eine Pausenhalle", "eine Visitenkarte"], 0),
  q("„einschlägig“ Erfahrung ist:", ["direkt relevante Erfahrung", "alte Erfahrung", "private Erfahrung", "negative Erfahrung"], 0),
  q("„die Ressourcen bündeln“ bedeutet:", ["Mittel gemeinsam nutzen", "Mitarbeitende entlassen", "Aufgaben ignorieren", "Termine verschieben"], 0),
  q("Eine „Stakeholder“-Analyse betrachtet:", ["alle Beteiligten und Betroffenen", "nur Kunden", "nur Führungskräfte", "nur Lieferanten"], 0),
  q("„priorisieren“ heißt:", ["Wichtiges zuerst bearbeiten", "alles gleichzeitig tun", "Aufgaben streichen", "Urlaub planen"], 0),
  q("„eine Ausschreibung“ veröffentlicht:", ["ein Auftraggeber zur Auftragsvergabe", "ein Mitarbeiter zur Kündigung", "ein Arzt zur Untersuchung", "ein Verlag zur Lesung"], 0),
  q("„die Qualifizierung“ verbessert:", ["Fachkenntnisse", "öffentliche Verkehrsmittel", "Wohnungspreise", "Urlaubsziele"], 0),
  q("„der Mehrwert“ bezeichnet:", ["den zusätzlichen Nutzen", "den Grundpreis", "den Verlust", "die Verantwortung"], 0),

  // 21–30 Übersetzungen
  q("„запровадити“ heißt auf Deutsch:", ["einführen", "verlassen", "verweigern", "verzögern"], 0),
  q("„обґрунтувати“ heißt auf Deutsch:", ["begründen", "beteiligen", "beantragen", "beruhigen"], 0),
  q("„die Voraussetzung“ heißt auf Ukrainisch:", ["умова", "наслідок", "оцінка", "подорож"], 0),
  q("„довести“ heißt auf Deutsch:", ["nachweisen", "zweifeln", "schweigen", "treffen"], 0),
  q("„die Auswirkung“ heißt auf Ukrainisch:", ["вплив", "витрата", "відмінність", "умова"], 0),
  q("„неодмінно“ heißt auf Deutsch:", ["unbedingt", "ungefähr", "unbesorgt", "unlesbar"], 0),
  q("„die Behauptung“ heißt auf Ukrainisch:", ["твердження", "пояснення", "рекомендація", "відповідальність"], 0),
  q("„allerdings“ heißt in diesem Satz: „Allerdings ist das Gesetz umstritten.“", ["jedoch", "deshalb", "damit", "zuerst"], 0),
  q("„гідний“ heißt auf Deutsch:", ["würdig", "würdig sein", "bedenklich", "fraglich"], 0),
  q("„die Verhandlung“ heißt auf Ukrainisch:", ["переговори", "розповідь", "похвала", "угода в минулому"], 0),

  // 31–40 Zeiten anspruchsvoll
  q("Nachdem das Unternehmen den Vertrag ___ hatte, ___ es die neuen Stellen.", ["unterzeichnet / schuf", "hat unterzeichnet / schafft", "unterzeichnen / schafft", "unterzeichnet / geschaffen"], 0),
  q("Wenn ich die Nachricht früher erhalten hätte, ___ ich anders gehandelt.", ["hätte", "habe", "würde", "werde"], 0),
  q("Bis der Bericht genehmigt ___, ___ die Abteilung weitergearbeitet.", ["wird / wird", "war / hat", "ist / hatte", "wird / hatte"], 0),
  q("Bevor sie in die neue Wohnung zog, ___ sie bereits die Renovierung beendet.", ["hatte", "hat", "würde", "ist"], 0),
  q("Der Autor ___ das Manuskript überarbeiten, bevor es erschien.", ["musste", "muss", "hatte müssen", "müsste"], 0),
  q("Bis Ende des Jahres ___ das Gebäude saniert worden sein.", ["wird", "war", "ist", "hat"], 0),
  q("„Ich werde ihn gefragt haben“ ist:", ["Futur II", "Präteritum", "Konjunktiv I", "Passiv Präsens"], 0),
  q("Welche Satzform ist Plusquamperfekt Passiv?", ["Nachdem das Formular geprüft worden war, …", "Das Formular wird geprüft.", "Das Formular werde geprüft.", "Das Formular sei geprüft."], 0),
  q("Als die Sitzung ___, ___ alle Teilnehmer bereits gegangen.", ["begann / waren", "beginnt / sind", "begann / sind", "beginnen / waren"], 0),
  q("Er ___ am Morgen den Zug verpasst haben.", ["muss", "musste", "hatte", "wird"], 0),

  // 41–50 Futur II und Konjunktiv
  q("Bis nächste Woche ___ der Vertrag wahrscheinlich unterzeichnet worden sein.", ["wird", "wäre", "sei", "war"], 0),
  q("„Sie werde morgen krank sein“ ist:", ["Konjunktiv I", "Futur I", "Konjunktiv II", "Präteritum"], 0),
  q("Der Bericht, ___ er erstellt haben soll, enthält keine Daten.", ["den", "dem", "dessen", "die"], 0),
  q("Wenn ich ihn kennen würde, ___ ich ihn grüßen.", ["würde", "werde", "hätte", "bin"], 0),
  q("Der Manager behauptet, die Zahlen ___ stimmen.", ["würden", "werden", "wurden", "worden"], 0),
  q("Man sagte, das Projekt ___ termingerecht abgeschlossen.", ["sei", "ist", "war", "werde"], 0),
  q("„An Ihrer Stelle würde ich nachfragen“ ist:", ["Konjunktiv II-Ratschlag", "Konjunktiv I-Behauptung", "Futur I", "Passiv"], 0),
  q("Bis zum Termin ___ alle Unterlagen geprüft sein.", ["werden", "wären", "waren", "haben"], 0),
  q("Der Arzt empfiehlt, die Patientin ___.", ["zu untersuchen", "untersucht", "untersuchte", "hat untersucht"], 0),
  q("Es wäre besser, wenn wir früher ___.", ["abfahren würden", "abfahren", "abgefahren haben", "abfahren werden"], 0),

  // 51–60 Lesen komplex
  q("Text: „Die Studie gilt als Hinweis, nicht als endgültiger Nachweis.“ Wie ist die Aussage zu verstehen?", ["Sie deutet auf einen Zusammenhang hin.", "Sie beweist alles.", "Sie ist widerlegt.", "Sie betrifft nur eine Person."], 0,
    "Die Studie gilt als Hinweis, nicht als endgültiger Nachweis."),
  q("Text: „Obwohl die Nachfrage steigt, plant das Unternehmen vorerst keine Erweiterung.“ Was ist geplant?", ["Keine sofortige Erweiterung", "Eine sofortige Erweiterung", "Die Schließung", "Mehr Werbung"], 0,
    "Obwohl die Nachfrage steigt, plant das Unternehmen vorerst keine Erweiterung."),
  q("Text: „Die Regelung wird rückwirkend zum Monatsbeginn angewendet.“ Seit wann gilt sie?", ["Seit Monatsbeginn", "Ab nächstem Jahr", "Ab heute", "Erst nach einem Jahr"], 0,
    "Die Regelung wird rückwirkend zum Monatsbeginn angewendet."),
  q("Text: „Die Ergebnisse sind mehrdeutig und bedürfen weiterer Untersuchung.“ Was folgt?", ["Weitere Untersuchungen sind nötig.", "Die Ergebnisse sind falsch.", "Das Thema ist abgeschlossen.", "Die Daten sind gelöscht."], 0,
    "Die Ergebnisse sind mehrdeutig und bedürfen weiterer Untersuchung."),
  q("Text: „Der Antrag kann nur gestellt werden, sofern alle Unterlagen vorliegen.“ Wann ist er möglich?", ["Mit vollständigen Unterlagen", "Ohne Unterlagen", "Nur mündlich", "Nur am Wochenende"], 0,
    "Der Antrag kann nur gestellt werden, sofern alle Unterlagen vorliegen."),
  q("Text: „Die Maßnahme soll einerseits Kosten senken, andererseits die Qualität sichern.“ Was ist das Ziel?", ["Kosten senken und Qualität sichern", "Kosten erhöhen", "Qualität senken", "Die Maßnahme beenden"], 0,
    "Die Maßnahme soll einerseits Kosten senken, andererseits die Qualität sichern."),
  q("Text: „Nicht die Kosten, sondern die Termintreue war ausschlaggebend.“ Worauf wurde Wert gelegt?", ["Termintreue", "Niedrige Kosten", "Hoher Umsatz", "Kurze Sitzung"], 0,
    "Nicht die Kosten, sondern die Termintreue war ausschlaggebend."),
  q("Text: „Die Befragten gaben überwiegend positive, vereinzelt negative Rückmeldungen.“ Wie fiel die Mehrheit aus?", ["Überwiegend positiv", "Einheitlich negativ", "Gänzlich neutral", "Keine Antwort"], 0,
    "Die Befragten gaben überwiegend positive, vereinzelt negative Rückmeldungen."),
  q("Text: „Die Nutzung ist gestattet, unbefugte Weitergabe jedoch untersagt.“ Was ist verboten?", ["Unbefugte Weitergabe", "Jegliche Nutzung", "Der private Gebrauch", "Das Lesen"], 0,
    "Die Nutzung ist gestattet, unbefugte Weitergabe jedoch untersagt."),
  q("Text: „Das Ergebnis lässt sich nicht pauschal auf alle Regionen übertragen.“ Was bedeutet das?", ["Es gilt nur eingeschränkt.", "Es gilt weltweit.", "Es ist falsch.", "Es gibt keine Daten."], 0,
    "Das Ergebnis lässt sich nicht pauschal auf alle Regionen übertragen."),

  // 61–70 Fälle und Präpositionen
  q("Die Entscheidung hängt ___ der Verfügbarkeit der Ressourcen ab.", ["von", "für", "gegen", "nach"], 0),
  q("Trotz ___ umfassenden Prüfungen gab es Fehler.", ["der", "den", "dem", "des"], 0),
  q("Die Befunde liegen ___ bisherigen Annahmen entgegen.", ["den", "der", "des", "dem"], 0),
  q("Sie wurden ___ ihrer Zuständigkeit entbunden.", ["ihrer", "ihre", "ihrem", "ihren"], 0),
  q("Das Thema ist ___ der Öffentlichkeit diskutiert worden.", ["in", "bei", "auf", "durch"], 0),
  q("Während ___ Änderungsklausel wurde intensiv beraten.", ["der", "den", "dem", "des"], 0),
  q("Die Abwicklung erfolgt ___ die zuständige Behörde.", ["über", "für", "gegen", "unter"], 0),
  q("Die Investition lohnt sich, ___ man langfristig plant.", ["wenn", "obwohl", "damit", "anstatt"], 0),
  q("___ des starken Wachstums bleibt die Lage unsicher.", ["Angesichts", "Wegen", "Dank", "Trotz"], 0),
  q("Der Vertrag gilt ___ Widerruf.", ["bis zum", "von dem", "durch den", "für ein"], 0),

  // 71–80 Pronomen und Relativsätze
  q("Die Expertin, ___ Bericht veröffentlicht wurde, trat zurück.", ["deren", "der", "die", "denen"], 0),
  q("Das Unternehmen, ___ Sitz in Berlin ist, expandiert.", ["dessen", "dessenem", "deren", "dem"], 0),
  q("Die Unterlagen, ___ wir benötigen, liegen noch nicht vor.", ["die", "den", "der", "deren"], 0),
  q("Es gibt vieles, ___ man nicht vorhersehen kann.", ["das", "der", "den", "diesem"], 0),
  q("Einige der Teilnehmenden, ___ nicht erschienen waren, wurden informiert.", ["die", "der", "den", "dem"], 0),
  q("„Welcher“ ist hier korrekt: ___ Lösung halten Sie für richtig?", ["Welche", "Welchen", "Welchem", "Welches"], 0),
  q("Niemand wusste, ___ das Missverständnis entstanden war.", ["wie", "wann", "wo", "wer"], 0),
  q("Die Zeugin ___ Aussage entscheidend war, ist zurückgetreten.", ["deren", "die", "der", "denen"], 0),
  q("Es hängt davon ab, ___ die Mittel genehmigt werden.", ["ob", "weil", "damit", "trotz"], 0),
  q("Der Vertreter, ___ wir beauftragt hatten, meldete sich.", ["den", "dem", "dessen", "der"], 0),

  // 81–90 Passiv, Infinitiv und Nominalisierung
  q("Der Beschluss ___ einstimmig gefasst.", ["wurde", "wird werden", "ist werdend", "war werden"], 0),
  q("Es muss damit gerechnet werden, dass ___.", ["der Termin verschoben wird", "verschoben wird werden", "man verschiebt", "der Termin verschiebt"], 0),
  q("Statt ___ zu protokollieren, wurde mündlich berichtet.", ["alles", "allem", "allen", "alles zu"], 0),
  q("Das Projekt ist ___ gefährdet.", ["ernsthaft", "ernste", "ernsthaften", "ernstes"], 0),
  q("„Es ist zu bezweifeln, ob“ bedeutet:", ["Es ist fraglich, ob.", "Es ist sicher, dass.", "Es wird beschlossen, dass.", "Es wurde bewiesen."], 0),
  q("Die Lieferung blieb trotz mehrfacher Aufforderung ___.", ["ausstehend", "ausstehen", "ausstand", "ausgestanden"], 0),
  q("Aufgrund ___ Verzögerung wurde der Termin abgesagt.", ["der", "den", "dem", "des"], 0),
  q("Die Entscheidung, ___, wurde vertagt.", ["weiter zu prüfen", "weiter prüfend", "weiter geprüft", "weiter prüft"], 0),
  q("„ohne dass“ verwendet man für:", ["Nebensatz mit eigenem Subjekt", "Infinitiv", "Akkusativobjekt", "Passiv"], 0),
  q("Es ist wichtig, ___ Informationen rechtzeitig einzuholen.", ["sich", "sich die", "sie", "ihnen"], 0),

  // 91–100 Vergleich und B2-Nuancen
  q("Je früher die Daten vorliegen, ___ können wir entscheiden.", ["desto fundierter", "so fundiert", "am fundiert", "fundierteste"], 0),
  q("Sie ist die ___ qualifizierte Kandidatin.", ["am besten", "bessere", "gut", "bestens"], 0),
  q("Je mehr Informationen verfügbar sind, ___ wird die Analyse.", ["desto genauer", "genaueste", "genau", "am genaue"], 0),
  q("„kaum“ bedeutet hier: „Kaum hatte er gesprochen, reagierten alle.“", ["sobald", "wenig", "selten", "beinahe"], 0),
  q("Welche Variante ist am formellsten?", ["Ich möchte um Stellungnahme bitten.", "Sag mir Bescheid.", "Schreib schnell.", "Bitte melden."], 0),
  q("„hinaus“ in „Das geht über das hinaus, was vereinbart wurde“ bedeutet:", ["mehr als", "vor", "nach", "wegen"], 0),
  q("„gleichwohl“ entspricht:", ["dennoch", "deshalb", "damit", "zudem"], 0),
  q("„insoweit“ bedeutet:", ["in diesem Umfang", "überhaupt nicht", "immer", "später"], 0),
  q("„nicht zuletzt“ betont:", ["auch einen weiteren wichtigen Grund", "nur einen Grund", "keinen Grund", "eine Ausnahme"], 0),
  q("„vor dem Hintergrund“ bedeutet:", ["angesichts bestimmter Umstände", "vor einem Gebäude", "nach einer Pause", "während eines Streits"], 0)
];

const testData = { b1, b2 };

const state = {
  testKey: null,
  questions: [],
  current: 0,
  answers: [],
  remaining: 3600,
  timerId: null,
  finished: false
};

const selectionScreen = document.getElementById("selectionScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const numberGrid = document.getElementById("numberGrid");
const questionText = document.getElementById("questionText");
const questionKicker = document.getElementById("questionKicker");
const optionsContainer = document.getElementById("options");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const progressFill = document.getElementById("progressFill");
const timer = document.getElementById("timer");
const timerText = document.getElementById("timerText");

function showScreen(screen) {
  [selectionScreen, quizScreen, resultScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function startTimer() {
  clearInterval(state.timerId);
  timerText.textContent = formatTime(state.remaining);
  timer.classList.remove("warning");
  state.timerId = setInterval(() => {
    state.remaining -= 1;
    timerText.textContent = formatTime(Math.max(0, state.remaining));
    if (state.remaining <= 300) timer.classList.add("warning");
    if (state.remaining <= 0) finishTest();
  }, 1000);
}

function startTest(testKey) {
  state.testKey = testKey;
  state.questions = testData[testKey];
  state.current = 0;
  state.answers = Array(state.questions.length).fill(null);
  state.remaining = 3600;
  state.finished = false;
  document.getElementById("navTestName").textContent = testKey === "b1" ? "B1-Test" : "B1–B2-Test";
  renderNavigation();
  renderQuestion();
  showScreen(quizScreen);
  startTimer();
}

function renderNavigation() {
  numberGrid.innerHTML = "";
  state.questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "number-button";
    button.textContent = String(index + 1);
    button.setAttribute("aria-label", `Frage ${index + 1}`);
    if (index === state.current) button.classList.add("current");
    if (state.answers[index] !== null) {
      button.classList.add(state.answers[index] === state.questions[index].answer ? "correct" : "wrong");
    }
    button.addEventListener("click", () => {
      state.current = index;
      renderNavigation();
      renderQuestion();
    });
    numberGrid.appendChild(button);
  });
  document.getElementById("navProgress").textContent =
    `${state.answers.filter((answer) => answer !== null).length} / ${state.questions.length}`;
}

function renderQuestion() {
  const question = state.questions[state.current];
  const selected = state.answers[state.current];
  questionKicker.textContent = `FRAGE ${state.current + 1} / ${state.questions.length}`;
  questionText.textContent = question.text;

  optionsContainer.innerHTML = "";
  questionArea = optionsContainer.parentElement;
  questionArea.querySelectorAll(".reading-text").forEach((item) => item.remove());

  if (question.reading) {
    const reading = document.createElement("div");
    reading.className = "reading-text";
    reading.textContent = question.reading;
    questionText.insertAdjacentElement("afterend", reading);
  }

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.disabled = selected !== null;

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = option;
    button.append(letter, label);

    if (selected !== null) {
      if (index === question.answer) button.classList.add("correct");
      if (index === selected && selected !== question.answer) button.classList.add("wrong");
    }

    button.addEventListener("click", () => selectAnswer(index));
    optionsContainer.appendChild(button);
  });

  prevButton.disabled = state.current === 0;
  nextButton.textContent = state.current === state.questions.length - 1 ? "Ergebnis anzeigen →" : "Weiter →";
  progressFill.style.width = `${((state.current + 1) / state.questions.length) * 100}%`;
  renderNavigation();
}

let questionArea;

function selectAnswer(index) {
  if (state.answers[state.current] !== null) return;
  state.answers[state.current] = index;
  renderNavigation();
  renderQuestion();
}

function finishTest() {
  if (state.finished) return;
  state.finished = true;
  clearInterval(state.timerId);

  const correct = state.answers.reduce((total, answer, index) =>
    total + (answer === state.questions[index].answer ? 1 : 0), 0);
  const wrong = state.questions.length - correct;
  const percent = Math.round((correct / state.questions.length) * 100);

  document.getElementById("scorePercent").textContent = `${percent}%`;
  document.getElementById("scorePoints").textContent = `${correct} / ${state.questions.length}`;
  document.getElementById("correctCount").textContent = String(correct);
  document.getElementById("wrongCount").textContent = String(wrong);
  document.getElementById("scoreRing").style.setProperty("--score", `${percent * 3.6}deg`);
  document.getElementById("reviewCount").textContent = `${state.questions.length} Fragen`;
  document.getElementById("resultTitle").textContent =
    percent >= 85 ? "Ausgezeichnet!" : percent >= 65 ? "Gut gemacht!" : "Weiter üben!";
  document.getElementById("resultEyebrow").textContent =
    state.testKey === "b1" ? "B1-Test · Testergebnis" : "B1–B2-Test · Testergebnis";

  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = "";
  state.questions.forEach((question, index) => {
    const selected = state.answers[index];
    const isCorrect = selected === question.answer;
    const item = document.createElement("article");
    item.className = `review-item ${isCorrect ? "correct" : "wrong"}`;

    const status = document.createElement("div");
    status.className = "review-status";
    status.textContent = isCorrect ? "✓" : "×";

    const content = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${question.text}`;
    content.appendChild(title);

    if (question.reading) {
      const reading = document.createElement("p");
      reading.className = "answer-line";
      reading.textContent = `Text: ${question.reading}`;
      content.appendChild(reading);
    }

    const correctLine = document.createElement("p");
    correctLine.className = "answer-line correct-answer";
    const correctLabel = document.createElement("span");
    correctLabel.textContent = "Richtige Antwort: ";
    const correctBold = document.createElement("b");
    correctBold.textContent = question.options[question.answer];
    correctLine.append(correctLabel, correctBold);
    content.appendChild(correctLine);

    if (selected !== null) {
      const chosenLine = document.createElement("p");
      chosenLine.className = `answer-line ${isCorrect ? "correct-answer" : "wrong-answer"}`;
      chosenLine.append(document.createTextNode(isCorrect ? "Deine Wahl: " : "Deine falsche Wahl: "));
      const chosenBold = document.createElement("b");
      chosenBold.textContent = question.options[selected];
      chosenLine.appendChild(chosenBold);
      content.appendChild(chosenLine);
    } else {
      const chosenLine = document.createElement("p");
      chosenLine.className = "answer-line wrong-answer";
      chosenLine.append(document.createTextNode("Deine Wahl: "));
      const chosenBold = document.createElement("b");
      chosenBold.textContent = "Nicht beantwortet";
      chosenLine.appendChild(chosenBold);
      content.appendChild(chosenLine);
    }

    item.append(status, content);
    reviewList.appendChild(item);
  });

  showScreen(resultScreen);
}

function goHome() {
  clearInterval(state.timerId);
  state.finished = true;
  showScreen(selectionScreen);
}

document.querySelectorAll(".test-card").forEach((button) => {
  button.addEventListener("click", () => startTest(button.dataset.test));
});

prevButton.addEventListener("click", () => {
  if (state.current > 0) {
    state.current -= 1;
    renderNavigation();
    renderQuestion();
  }
});

nextButton.addEventListener("click", () => {
  if (state.current < state.questions.length - 1) {
    state.current += 1;
    renderNavigation();
    renderQuestion();
  } else {
    finishTest();
  }
});

document.getElementById("exitTest").addEventListener("click", goHome);
document.getElementById("homeButton").addEventListener("click", goHome);
document.getElementById("homeBrand").addEventListener("click", goHome);
document.getElementById("retryButton").addEventListener("click", () => startTest(state.testKey));

const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("deutschtrain-theme", theme);
  themeLabel.textContent = theme === "dark" ? "Hell" : "Dunkel";
  themeIcon.textContent = theme === "dark" ? "☀" : "◐";
}

const savedTheme = localStorage.getItem("deutschtrain-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
