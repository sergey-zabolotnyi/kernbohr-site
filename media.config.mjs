// Zuordnung: Originaldatei (ohne Endung, im Ordner "originals") -> ID auf der Website.
// Texte wurden anhand der echten Fotos/Videos geschrieben. Danach `npm.cmd run media` erneut ausführen.
// Hinweis: Auf 003/004 sind Mitarbeiter erkennbar, dafür Einwilligung einholen.

export const entries = [
  // ===== Fotos =====
  { id: 'werk-bohrstaender', file: '001', type: 'image',
    alt: 'Hilti-Kernbohrgerät auf Bohrständer beim Nassbohren in einer Betonbodenplatte', caption: 'Kernbohren mit Bohrständer und Wasserkühlung' },
  { id: 'werk-fassade', file: '002', type: 'image',
    alt: 'Fertige, saubere Kernbohrung in einer verputzten Fassade', caption: 'Fertige Bohrung durch die Außenwand' },
  { id: 'werk-ueberkopf-1', file: '003', type: 'image',
    alt: 'Mitarbeiter bohrt von der Leiter mit einem Kernbohrgerät auf Schiene in der Ecke zwischen Wand und Decke', caption: 'Kernbohrung an der Decke' },
  { id: 'werk-ueberkopf-2', file: '004', type: 'image',
    alt: 'Mitarbeiter führt auf der Leiter eine Kernbohrung an der Decke mit Wasserführung aus', caption: 'Überkopfbohrung mit Wasserführung' },
  { id: 'werk-wand-gross', file: '005', type: 'image',
    alt: 'Kernbohrgerät auf Schiene an einer Betonwand mit zwei großen fertigen Bohrungen', caption: 'Große Durchmesser in der Betonwand' },
  { id: 'werk-wand-125', file: '006', type: 'image',
    alt: 'Fertige Bohrung mit Maßangabe 125 in einer Wand über verlegten Leitungen', caption: 'Bohrung Ø 125 mm für Leitungsdurchführung' },

  { id: 'werk-unterzug', file: '007', type: 'image',
    alt: 'Fertige Kernbohrung in einem Betonunterzug über einer Wohnungstür im Treppenhaus', caption: 'Bohrung im Betonunterzug' },
  { id: 'werk-durchfuehrung-decke', file: '008', type: 'image',
    alt: 'Fertige Kernbohrung in einer Betonwand direkt unter der Decke', caption: 'Durchführung unter der Decke' },
  { id: 'werk-oeffnung-schiene', file: '009', type: 'image',
    alt: 'Kernbohrgerät auf Schiene vor einer Wandöffnung aus mehreren überlappenden Bohrungen', caption: 'Große Öffnung aus überlappenden Kernbohrungen' },
  { id: 'werk-bohrkrone-152', file: '010', type: 'image',
    alt: 'Bohrkrone Ø 152 mm in einer Öffnung aus überlappenden Kernbohrungen', caption: 'Bohrkrone Ø 152 mm in der Öffnung' },
  { id: 'werk-oeffnung-geruest', file: '011', type: 'image',
    alt: 'Hilti-Kernbohrgerät auf Schiene am Gerüst vor einer Öffnung aus drei überlappenden Bohrungen', caption: 'Öffnung aus drei Bohrungen, Arbeit am Gerüst' },

  // ===== Referenz IKEA Dresden (17.11.2026) =====
  { id: 'ikea-dach-bohrstaender', file: 'ikea-01', type: 'image',
    alt: 'Hilti-Kernbohrgerät auf Bohrständer auf dem offenen Parkdeck, im Hintergrund Absperrzaun', caption: 'Kernbohrgerät auf dem Parkdeck' },
  { id: 'ikea-dach-abend', file: 'ikea-02', type: 'image',
    alt: 'Kernbohrgerät auf Bohrständer auf der abgesperrten Parkdeck-Fläche im Abendlicht', caption: 'Parkdeck im Abendlicht, Arbeitsbereich abgesperrt' },

  // ===== Referenz Wärmepumpe Neustadt in Sachsen =====
  { id: 'neustadt-vorher', file: 'neustadt-01', type: 'image',
    alt: 'Hilti-Kernbohrgerät auf Bohrständer vor Arbeitsbeginn im Innenbereich vor einer Fensterfront', caption: 'Vor Beginn: Bohrständer aufgebaut' },
  { id: 'neustadt-bohrung-fertig', file: 'neustadt-02', type: 'image',
    alt: 'Fertige Kernbohrung Ø 200 mm in einer verputzten Wand', caption: 'Fertige Bohrung Ø 200 mm' },
  { id: 'neustadt-bohrung-schiene', file: 'neustadt-03', type: 'image',
    alt: 'Kernbohrgerät auf Schiene neben der fertigen Bohrung Ø 200 mm in einer Wandecke', caption: 'Schienenbohrgerät neben der fertigen Bohrung' },
  { id: 'neustadt-bohrkern-alt', file: 'neustadt-04', type: 'image',
    alt: 'Diamant-Bohrkrone und ein Bohrkern aus Ziegelmauerwerk nebeneinander', caption: 'Bohrkrone und Bohrkern aus Ziegelmauerwerk' },
  { id: 'neustadt-bohrkrone-200', file: 'neustadt-05', type: 'image',
    alt: 'Diamant-Bohrkrone Ø 200 mm neben dem ausgebohrten Kern aus Ziegelmauerwerk und zwei Maulschlüsseln', caption: 'Bohrkrone Ø 200 mm und Bohrkern aus Ziegel' },
  { id: 'neustadt-bohrkern-ziegel', file: 'neustadt-06', type: 'image',
    alt: 'Ausgebohrter Kern aus Ziegelmauerwerk neben der Diamant-Bohrkrone Ø 200 mm', caption: 'Bohrkern aus Ziegelmauerwerk' },

  // ===== Referenz Dresden-Pieschen (Elektroinstallation, November 2026) =====
  { id: 'pieschen-01', file: 'pieschen-01', type: 'image',
    alt: 'Hilti-Kernbohrgerät auf Schiene an einer Wand im Altbau beim Nassbohren, Wasserschlauch angeschlossen', caption: 'Nassbohren mit Schienengerät im Altbau' },
  { id: 'pieschen-02', file: 'pieschen-02', type: 'image',
    alt: 'Fertige Kernbohrung in der Wand unter der Decke, daneben ein Dübel mit Gewindestange für das Bohrgerät', caption: 'Fertige Bohrung, daneben der Befestigungsdübel' },
  { id: 'pieschen-03', file: 'pieschen-03', type: 'image',
    alt: 'Nahaufnahme eines Hilti-Kernbohrgeräts mit Bohrkrone an der Wand in einer Raumecke', caption: 'Bohrkrone im Einsatz' },
  { id: 'pieschen-04', file: 'pieschen-04', type: 'image',
    alt: 'Fertige Kernbohrung an der Wand über einer Tür, daneben eine blaue Markierung', caption: 'Fertige Bohrung neben der Markierung' },
  { id: 'pieschen-05', file: 'pieschen-05', type: 'image',
    alt: 'Hilti-Bohrständer in einer Raumecke mit Wasserauffangring an der Bohrstelle', caption: 'Bohrständer mit Wasserauffangring' },
  { id: 'pieschen-06', file: 'pieschen-06', type: 'image',
    alt: 'Kernbohrgerät auf Schiene im Raum, links daneben eine Türöffnung mit sichtbarem Ziegelmauerwerk', caption: 'Schienengerät im Altbauraum' },
  { id: 'pieschen-07', file: 'pieschen-07', type: 'image',
    alt: 'Hilti-Kernbohrgerät mit Wasserschlauch an der Wand unter der Decke, Bohrkrone in der Bohrung', caption: 'Bohren unter der Decke' },
  { id: 'pieschen-08', file: 'pieschen-08', type: 'image',
    alt: 'Altbauraum mit Kernbohrgerät auf Schiene an der Wand, blaue Markierungen an den Wänden', caption: 'Bohrstellen markiert, Gerät an der Wand' },
  { id: 'pieschen-09', file: 'pieschen-09', type: 'image',
    alt: 'Flur im Altbau mit Kernbohrgerät auf Schiene, im Vordergrund ein Gerüst', caption: 'Arbeit im Flur' },

  // ===== Referenz Schlitzfräsen Gewerbeobjekt Dresden (24.11.2026) =====
  { id: 'schlitz-01', file: 'schlitz-01', type: 'image',
    alt: 'Frisch gefräster Schlitz, 10 cm tief und 7 cm breit, in einer Betonfläche im Außenbereich', caption: 'Gefräster Schlitz für ein Elektrokabel' },

  // ===== Referenz NH Hotel Leipzig (Dezember 2026) =====
  { id: 'nh-leipzig-lichtschacht', file: 'nh-01', type: 'image',
    alt: 'Betonwand eines Lichtschachts mit drei Kernbohrungen, durch zwei davon führen Kabel, darunter eine Kabeltrasse', caption: 'Lichtschacht mit Kernbohrungen und Kabeldurchführungen' },
  { id: 'nh-leipzig-bohrungen-fertig', file: 'nh-02', type: 'image',
    alt: 'Zwei fertige Kernbohrungen in einer weißen Betonwand über einer Kabeltrasse, durch die Öffnungen fällt Licht', caption: 'Zwei fertige Durchführungen über der Kabeltrasse' },
  { id: 'nh-leipzig-bohrkerne', file: 'nh-03', type: 'image',
    alt: 'Drei ausgebohrte Kerne neben einer blauen Stütze in der Garage, auf zwei Kernen gelbe Kreuzmarkierungen', caption: 'Ausgebohrte Bohrkerne' },
  { id: 'nh-leipzig-bohrgeraet-decke', file: 'nh-04', type: 'image',
    alt: 'Hilti-Kernbohrgerät auf Schiene an der Wand unter der Decke über einer Kabeltrasse, daneben eine fertige Bohrung und eine Leiter', caption: 'Bohren unter der Decke, Gerät auf Schiene' },
  { id: 'nh-leipzig-ecke', file: 'nh-05', type: 'image',
    alt: 'Kernbohrgerät auf Schiene in einer Raumecke unter der Decke auf einer Kabeltrasse, davor eine Leiter', caption: 'Bohrstelle in der Raumecke' },
  { id: 'nh-leipzig-bohrkrone', file: 'nh-06', type: 'image',
    alt: 'Diamant-Bohrkrone mit Wasserauffangring in einer Bohrung an der Decke, durch die Öffnung fällt Licht', caption: 'Bohrkrone mit Wasserauffangring in der Öffnung' },

  // ===== Videos =====
  { id: 'video-markierung', file: 'video001', type: 'video',
    alt: 'Markierte Schnitt- und Bohrstellen an Wand und Decke in einem Altbauraum', caption: 'Vorbereitung: Bohr- und Schnittstellen markieren' },
  { id: 'video-wandsaege', file: 'video002', type: 'video',
    alt: 'Wandsäge auf Führungsschiene an einer nassen Betonwand', caption: 'Wandsäge im Einsatz' },
  { id: 'video-fugenschneider', file: 'video003', type: 'video',
    alt: 'Fugenschneider mit Wassertank auf einer gepflasterten Fläche', caption: 'Fugenschneider mit Wasserkühlung' },
  { id: 'video-kernbohr-schiene', file: 'video004', type: 'video',
    alt: 'Hilti-Kernbohrgerät auf Schiene vor einer Mauerwerkswand am Fenster', caption: 'Kernbohrgerät auf Schiene in der Mauerwerkswand' },
  { id: 'video-bohrkern-80', file: 'video005', type: 'video',
    alt: 'Betonbohrkern Ø 80 mm, 1 m lang, mit Bewehrungsstahl', caption: 'Bohrkern Ø 80 mm, 1 m tief, mit Bewehrung' },

  { id: 'ikea-video-dach', file: 'ikea-video-dach', type: 'video',
    alt: 'Kernbohrgerät auf Bohrständer auf dem Parkdeck bei IKEA Dresden', caption: 'Parkdeck: Kernbohrgerät im Einsatz' },

  { id: 'neustadt-video-bohrung-1', file: 'neustadt-video-bohrung-1', type: 'video',
    alt: 'Hilti-Kernbohrgerät auf Schiene bohrt in einer Wand, daneben Bohrkern und Werkzeug', caption: 'Bohrung mit Schienengerät' },
  { id: 'neustadt-video-bohrung-2', file: 'neustadt-video-bohrung-2', type: 'video',
    alt: 'Nahaufnahme eines Hilti-Kernbohrgeräts auf Schiene beim Bohren mit Wasserzufuhr', caption: 'Nassbohren mit Wasserzufuhr' },

  { id: 'pieschen-video-1', file: 'pieschen-video-1', type: 'video',
    alt: 'Kernbohrgerät auf Schiene bohrt in einem Altbauraum in Dresden-Pieschen', caption: 'Kernbohrung im Altbau, Dresden-Pieschen' },
  { id: 'pieschen-video-2', file: 'pieschen-video-2', type: 'video',
    alt: 'Kernbohrgerät mit Wasserzufuhr beim Bohren an der Wand, Dresden-Pieschen', caption: 'Nassbohren an der Wand, Dresden-Pieschen' },
  { id: 'nh-video-lichtschacht', file: 'nh-video-lichtschacht', type: 'video',
    alt: 'Hilti-Kernbohrgerät auf Schiene bohrt in die Betonwand eines Lichtschachts, Kabel führen durch die benachbarte Bohrung', caption: 'Kernbohrung im Lichtschacht, NH Hotel Leipzig' },
  { id: 'nh-video-garage', file: 'nh-video-garage', type: 'video',
    alt: 'Garage mit Firmenfahrzeug von Kernbohr-Expert hinter Absperrband, danach Kernbohrgerät auf Schiene unter der Decke', caption: 'Einsatz in der Garage, NH Hotel Leipzig' },
];
