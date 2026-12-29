// Seiten je gängigem Bohrdurchmesser (/kernbohrung-<mm>-mm/). Preise werden NICHT hier gepflegt,
// sondern in der Seite aus preisliste.js berechnet. Anwendungen passen zu durchmesser.js (Richtwerte).
// Keine erfundenen Zahlen: Beispieltiefen sind als Beispiel gekennzeichnet.
export const durchmesserSeiten = [
  {
    mm: 68,
    kurz: 'Dosenbohrung',
    hero: 'werk-wand-125',
    intro: 'Ø 68 mm ist das Standardmaß für Unterputz-, Hohlraum- und Geräteverbindungsdosen. Wir bohren die Dosenlöcher sauber, rund und in der Tiefe, die Ihre Wand braucht.',
    anwendungen: [
      ['Elektro-Unterputzdosen', 'Das Standardmaß für Schalter-, Steckdosen- und Verbindungsdosen in Beton und Mauerwerk.'],
      ['Mehrere Dosen in Serie', 'Bei Sanierungen oder Neubauten bohren wir viele gleiche Löcher nacheinander. Bohrliste oder Plan genügt für das Angebot.'],
      ['Rohre bis ca. 50 mm', 'Kleine Wasser- und Heizungsrohre mit Dämmung passen je nach Aufbau ebenfalls durch Ø 68 mm.'],
    ],
    tipp: 'Bei Dosenbohrungen in Serie lohnt sich ein Gesamtangebot: Anfahrt und Baustelleneinrichtung fallen nur einmal an.',
    faq: [
      ['Welcher Durchmesser ist für eine Unterputzdose üblich?', 'Standard-Dosen haben einen Bohrdurchmesser von 68 mm. Hohlraumdosen und Geräteverbindungsdosen werden ebenfalls mit Ø 68 mm eingesetzt. Prüfen Sie bei Sonderdosen die Angabe des Herstellers.'],
      ['Lohnt sich eine Kernbohrung für eine einzelne Dose?', 'Der Mindestauftragswert beträgt 250 €. Für eine einzelne Dose ist es deshalb sinnvoll, mehrere Arbeiten zu bündeln, etwa weitere Dosen oder Durchführungen im selben Termin.'],
    ],
  },
  {
    mm: 82,
    kurz: 'Klimagerät und Leitungen',
    hero: 'werk-wand-125',
    intro: 'Ø 82 mm passt zu vielen Split-Klimageräten und zu gedämmten Leitungen für Wasser, Heizung und Kondensat. Wir bohren leicht nach außen abfallend, wenn Kondensat abfließen soll.',
    anwendungen: [
      ['Split-Klimagerät', 'Kältemittelleitungen und Kondensatablauf gehen durch eine Bohrung. Je nach Wandhülse sind Ø 60 bis 82 mm üblich.'],
      ['Wasser- und Heizungsrohre', 'Kupfer- oder Verbundrohre mit Dämmung. Dämmung und Schutzrohr bitte mitrechnen.'],
      ['Kabelbündel', 'Mehrere Leitungen können gemeinsam durch eine Bohrung geführt und anschließend abgedichtet werden.'],
    ],
    tipp: 'Messen Sie die Wandhülse Ihres Klimageräts außen und planen Sie 5 bis 15 mm Luft ein. Bei Unsicherheit senden Sie uns ein Foto mit Maßband.',
    faq: [
      ['Welcher Durchmesser ist für ein Klimagerät richtig?', 'Für Split-Klimageräte sind meist Ø 60 bis 82 mm üblich. Entscheidend sind die Maße der Wandhülse und der Leitungen laut Herstellerangabe.'],
      ['Muss die Bohrung nach außen abfallen?', 'Bei Kondensatablauf sollte die Bohrung leicht nach außen abfallen, damit Wasser nicht ins Haus läuft. Sagen Sie uns die Einbausituation, wir bohren entsprechend.'],
    ],
  },
  {
    mm: 100,
    kurz: 'Leitungen und Kabelbündel',
    hero: 'werk-bohrstaender',
    intro: 'Ø 100 mm ist ein häufig angefragtes Maß für Leitungsbündel, Schutzrohre und Durchführungen mittlerer Größe. Der Preis je Zentimeter liegt hier noch in der günstigsten Stufe der Preisliste.',
    anwendungen: [
      ['Leitungsbündel und Schutzrohre', 'Mehrere Kabel oder Leerrohre lassen sich in einer Bohrung bündeln.'],
      ['Wärmepumpe (kleinere Leitungen)', 'Je nach Hersteller und Mauerkasten kann Ø 100 mm genügen. Die Herstellerangabe entscheidet.'],
      ['Lüftungs- und Abluftleitungen', 'Für Rohre DN 100 mit Dämmung wird meist ein größerer Durchmesser (ab 112 mm) benötigt, siehe unsere Richtwerte.'],
    ],
    tipp: 'Wer zwischen 100 und 125 mm schwankt: Beide liegen im Preis nah beieinander. Messen Sie lieber großzügig, denn eine spätere Vergrößerung kostet einen zweiten Einsatz.',
    faq: [
      ['Was kostet eine Kernbohrung mit 100 mm?', 'Die Preise sehen Sie in der Tabelle oben: je cm Bohrtiefe, für Beton, Stahlbeton und Mauerwerk gleich. Dazu kommen Anfahrt und Pilotbohrung. Der Mindestauftragswert beträgt 250 €.'],
      ['Reicht 100 mm für ein Abluftrohr?', 'Ein Rohr mit 100 mm Außendurchmesser braucht mit Luft und Dämmung meist mehr als 100 mm Bohrung. Prüfen Sie den Außendurchmesser samt Dämmung, in der Regel ist ein größerer Durchmesser nötig.'],
    ],
  },
  {
    mm: 110,
    kurz: 'Lüftung DN 100 und Leerrohre',
    hero: 'werk-bohrstaender',
    intro: 'Ø 110 mm passt zu Lüftungsrohren DN 100 ohne dicke Dämmung und zu Bündeln aus Leer- und Kabelrohren. Für ein Rohr mit 110 mm Außendurchmesser (KG- oder HT-Rohr DN 100) ist Ø 110 mm dagegen zu knapp: Dort braucht die Bohrung Luft.',
    anwendungen: [
      ['Lüftung DN 100', 'Rohr-Außendurchmesser rund 100 mm, dazu 5 bis 15 mm Luft. Mit Dämmung wird es mehr, das Maß bitte vom Lüftungsplaner bestätigen lassen.'],
      ['Leerrohre und Kabelbündel', 'Mehrere Leerrohre für Strom, Netzwerk oder PV-Leitungen gemeinsam durch eine Bohrung, anschließend abgedichtet.'],
      ['Rohr mit 110 mm Außen-Ø', 'KG- oder HT-Rohr DN 100 hat einen Außendurchmesser von 110 mm. Dafür sind rund 122 bis 132 mm üblich, siehe <a href="/kernbohrung-125-mm/">Kernbohrung 125 mm</a>. Mit Ringraumdichtung gilt das Bohrmaß des Dichtungsherstellers.'],
    ],
    tipp: 'Verwechseln Sie nicht Rohrmaß und Bohrmaß: Für ein Rohr mit 110 mm Außendurchmesser bohren wir größer. Nennen Sie uns das Rohr oder senden Sie ein Foto mit Maßband.',
    faq: [
      ['Passt ein 110er Rohr durch eine Kernbohrung mit 110 mm?', 'Nein, das ist zu knapp. Ein KG- oder HT-Rohr DN 100 hat 110 mm Außendurchmesser. Üblich sind Bohrungen von rund 122 bis 132 mm, mit Ringraumdichtung nach Angabe des Dichtungsherstellers.'],
      ['Wofür ist Ø 110 mm geeignet?', 'Für Lüftungsrohre DN 100 ohne dicke Dämmung, für Bündel aus Leer- und Kabelrohren und für Leitungen, deren Außenmaß inklusive Dämmung unter rund 100 mm liegt.'],
    ],
  },
  {
    mm: 125,
    kurz: 'Abwasser DN 100 und Lüftung',
    hero: 'werk-wand-125',
    intro: 'Ø 125 mm passt typischerweise zu HT-Abwasserrohr DN 100 (Außen-Ø ca. 110 mm) und zu gedämmten Lüftungsrohren DN 100. Bei Abwasser planen wir das Gefälle nach außen mit ein.',
    anwendungen: [
      ['Abwasser, HT-Rohr DN 100', 'Außendurchmesser ca. 110 mm. Mit Luft ergibt sich ein Bohrdurchmesser von rund 122 bis 132 mm.'],
      ['Lüftung DN 100 mit Dämmung', 'Rohr-Außendurchmesser plus Dämmung bestimmen das Maß. Lassen Sie es vom Lüftungsplaner bestätigen.'],
      ['Kleine Wärmepumpen-Durchführungen', 'Je nach Hersteller kann ein kleinerer Mauerkasten durch Ø 125 mm passen.'],
    ],
    tipp: 'Für Dunstabzugshauben mit Abluftrohr DN 125 ist Ø 125 mm zu knapp. Dort sind Ø 130 bis 135 mm üblich, bei Mauerkasten größer.',
    faq: [
      ['Ist 125 mm das richtige Maß für ein Dunstabzugsrohr DN 125?', 'Nein, das Rohr braucht Luft. Für DN 125 sind in der Regel Ø 130 bis 135 mm üblich, bei Mauerkasten noch größer. Mehr dazu auf unserer Seite zum Wanddurchbruch für die Dunstabzugshaube.'],
      ['Wie wird die Bohrung für ein Abwasserrohr gebohrt?', 'Mit leichtem Gefälle nach außen, damit das Wasser abfließen kann. Sagen Sie uns Rohrtyp und Einbaulage, wir stimmen die Bohrung darauf ab.'],
    ],
  },
  {
    mm: 150,
    kurz: 'Wärmepumpe und Lüftung',
    hero: 'werk-bohrkrone-152',
    intro: 'Ø 150 mm ist ein beliebtes Maß für Lüftung, Abluft und kleinere Wärmepumpen-Durchführungen. Bei der Preisliste lohnt ein genauer Blick: Ø 150 und Ø 152 mm liegen in unterschiedlichen Preisstufen.',
    anwendungen: [
      ['Wärmepumpe', 'Leitungen, Kabel und Dämmung gehen oft durch Ø 100 bis 200 mm. Hersteller und Mauerkasten entscheiden.'],
      ['Lüftung DN 125 bis DN 150', 'Rohr-Außendurchmesser plus Dämmung bestimmen das Maß. Bestätigung durch den Lüftungsplaner einholen.'],
      ['Abluft und Dunstabzug', 'Für Abluftrohr DN 125 sind Ø 130 bis 135 mm üblich, mit Mauerkasten nach Herstellerangabe oft Ø 150 bis 162 mm. Für DN 150 sind Ø 160 bis 165 mm üblich.'],
    ],
    tipp: 'Preisstufe beachten: Bis Ø 151 mm gilt die günstigere Stufe, ab Ø 152 mm die nächste. Passt Ihr Bauteil auch durch 150 mm, spart das Geld. Prüfen Sie das aber mit Maßband und Herstellerangabe, nicht nach Gefühl.',
    faq: [
      ['Warum ist Ø 150 mm günstiger als Ø 152 mm?', 'Unsere Preisliste staffelt nach Durchmesser. Ø 132 bis 151 mm bilden eine Stufe, ab Ø 152 mm beginnt die nächste. Die genauen Preise je cm sehen Sie in der Tabelle auf dieser Seite.'],
      ['Reicht Ø 150 mm für eine Wärmepumpe?', 'Das hängt vom Gerät ab. Je nach Hersteller sind Ø 100 bis 200 mm üblich. Maßgeblich sind die Herstellerangabe und der Mauerkasten. Schicken Sie uns ein Foto, wir beraten.'],
    ],
  },
  {
    mm: 160,
    kurz: 'Lüftung DN 150 und Dunstabzug DN 150',
    hero: 'werk-bohrkrone-152',
    intro: 'Ø 160 mm ist ein typisches Maß für Lüftungs- und Abluftrohre DN 150, etwa bei Wohnraumlüftung oder Dunstabzugshauben mit großem Abluftrohr. Für Rohre mit 160 mm Außendurchmesser (KG-Rohr DN 150) bohren wir größer.',
    anwendungen: [
      ['Abluft und Dunstabzug DN 150', 'Für Abluftrohr DN 150 sind Ø 160 bis 165 mm üblich. Mit Mauerkasten gilt die Herstellerangabe.'],
      ['Wohnraumlüftung DN 150', 'Rohr-Außendurchmesser plus Dämmung bestimmen das Maß, bitte vom Lüftungsplaner bestätigen lassen.'],
      ['Rohr mit 160 mm Außen-Ø', 'KG-Rohr DN 150 hat 160 mm Außendurchmesser. Mit 5 bis 15 mm Luft ergeben sich rund 165 bis 175 mm, mit Ringraumdichtung gilt das Bohrmaß des Dichtungsherstellers.'],
    ],
    tipp: 'Bei Abluft nach außen planen wir ein leichtes Gefälle nach außen ein, damit kein Kondenswasser ins Haus läuft.',
    faq: [
      ['Welche Bohrung brauche ich für eine Dunstabzugshaube mit DN 150?', 'Für Abluftrohr DN 150 sind Ø 160 bis 165 mm üblich. Wird ein Mauerkasten eingesetzt, gilt dessen Herstellerangabe.'],
      ['Passt ein KG-Rohr DN 150 durch eine Bohrung mit 160 mm?', 'Nein. KG-Rohr DN 150 hat 160 mm Außendurchmesser und braucht Luft, üblich sind rund 165 bis 175 mm. Mit Ringraumdichtung gilt das Bohrmaß des Dichtungsherstellers.'],
    ],
  },
  {
    mm: 200,
    kurz: 'große Wärmepumpen-Durchführung',
    hero: 'werk-oeffnung-schiene',
    intro: 'Ø 200 mm kommt bei großen Wärmepumpen-Durchführungen, Lüftungsanlagen und Sonderlösungen zum Einsatz. Bei großen Durchmessern ist die Vorbereitung wichtig: Standsicherheit des Bohrständers, Wasser und Strom.',
    anwendungen: [
      ['Große Wärmepumpen-Durchführung', 'Wenn mehrere Leitungen oder ein Mauerkasten durch die Wand sollen, ist Ø 200 mm ein gängiges Maß.'],
      ['Lüftung DN 160 und größer', 'Rohr-Außendurchmesser plus Dämmung bestimmen das Maß, vom Planer bestätigen lassen.'],
      ['Sonderdurchführungen', 'Für Technikschächte, Lichtkanäle oder Rohrbündel in Beton und Mauerwerk.'],
    ],
    tipp: 'Bei großen Durchmessern sollte vorab geklärt sein, ob Bewehrung getroffen wird und ob das Bauteil tragend ist. Im Zweifel erst Statiker fragen.',
    faq: [
      ['Wie tief kann eine Ø-200-mm-Bohrung gehen?', 'Wir bohren bis zu 2 m tief (bis Ø 250 mm). Bei großen Durchmessern und Tiefen planen wir Wasser, Strom und Ständer vorab mit Ihnen ab.'],
      ['Darf ich in eine tragende Wand mit 200 mm bohren?', 'Bei tragenden Bauteilen ist eine statische Prüfung erforderlich. Das klären Sie bitte vorab mit dem Statiker. Wir sprechen uns gern mit ihm ab.'],
    ],
  },
  {
    mm: 250,
    kurz: 'Große Lüftungs- und Abluftleitungen',
    hero: 'werk-oeffnung-schiene',
    intro: 'Ø 250 mm nutzen Haustechnik und Gewerbe für große Lüftungs- und Abluftleitungen und für Bündel aus vielen Leer- und Kabelrohren. Bis Ø 250 mm bohren wir bis 2 m tief.',
    anwendungen: [
      ['Lüftung DN 200 mit Dämmung', 'Rohr-Außendurchmesser rund 200 mm plus Dämmung. Das genaue Maß bitte vom Lüftungsplaner bestätigen lassen.'],
      ['Leerrohr- und Kabelbündel', 'Viele Leitungen gemeinsam durch eine Wand oder Decke, etwa bei Ladeinfrastruktur oder Technikräumen.'],
      ['Dicke Bauteile', 'Bis Ø 250 mm bohren wir bis 2 m tief, zum Beispiel durch Fundamente oder massive Außenwände.'],
    ],
    tipp: 'Große Bohrungen in Decken und tragenden Wänden vorab mit Statiker oder Bauleitung abstimmen. Bei Serien lohnt eine Bohrliste: ein Angebot, ein Termin.',
    faq: [
      ['Wie tief kann eine Bohrung mit Ø 250 mm sein?', 'Bis Ø 250 mm bohren wir bis 2 m tief. Bei großen Tiefen planen wir Wasser, Strom und Standplatz für den Bohrständer vorab mit Ihnen.'],
      ['Brauche ich für eine Bohrung mit 250 mm einen Statiker?', 'Bei tragenden Wänden und Decken sollte die Öffnung vorab mit Statiker oder Bauleitung abgestimmt werden. Bei nichttragenden Bauteilen ist das meist nicht nötig. Im Zweifel fragen Sie uns, wir sagen Ihnen, welche Angaben wir brauchen.'],
    ],
  },
  {
    mm: 300,
    kurz: 'Große Durchführungen für Lüftung und Rohre',
    hero: 'werk-oeffnung-schiene',
    intro: 'Ø 300 mm ist eine große Kernbohrung für Lüftungsleitungen, Rohre und Leitungsbündel in Gewerbe, Technikräumen und Bestandsgebäuden. Bohrtiefe und Ablauf stimmen wir bei diesem Durchmesser vorab mit Ihnen ab.',
    anwendungen: [
      ['Lüftung und Abluft DN 250', 'Rohr-Außendurchmesser rund 250 mm plus Dämmung oder Luft. Das Maß bitte vom Lüftungsplaner bestätigen lassen.'],
      ['Große Rohre', 'Für Rohre mit großem Außendurchmesser gilt: Außen-Ø plus Luft oder das Bohrmaß des Dichtungsherstellers.'],
      ['Leitungsbündel', 'Viele Kabel- und Leerrohre gemeinsam durch eine Öffnung, etwa in Technikräumen oder bei Ladeinfrastruktur.'],
    ],
    tipp: 'Bei Ø 300 mm sind Statik, Standplatz für den Bohrständer und Wasserführung wichtig. Senden Sie uns Plan oder Fotos, wir klären die Ausführung vor dem Termin.',
    faq: [
      ['Wie tief kann eine Bohrung mit Ø 300 mm sein?', 'Bis Ø 250 mm bohren wir bis 2 m tief. Bei Ø 300 mm stimmen wir die mögliche Tiefe vorab mit Ihnen ab, abhängig von Bauteil und Zugang.'],
      ['Kann man Ø 300 mm auch über Kopf in eine Decke bohren?', 'Ja, Überkopfbohrungen sind möglich, mit Zuschlag laut Preisliste. Bei Decken klären wir Statik, Absicherung darunter und Wasserführung vorab.'],
    ],
  },
];
