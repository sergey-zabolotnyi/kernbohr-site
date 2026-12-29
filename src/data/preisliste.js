// Preisliste __PREISJAHR__ (Stand 05.01.2027) von Ion Salcutan. Einzige Quelle für Rechner und /preise/.
// Preise in € je cm Bohrtiefe. [lo mm, hi mm, Beton/Stahlbeton]. Mauerwerk kostet dasselbe (Inhaber, 29.12.2026).
// Die gedruckte Liste beginnt bei Ø 14 mm und nennt Stahl ab 1,5 cm; auf der Website gilt weiter die frühere Angabe des Inhabers (ab Ø 20 mm, Stahl ab Ø 10 mm).
export const stand = '05.01.2027';

export const staffel = [
  [20, 31, 1.3],
  [32, 51, 1.3],
  [52, 81, 1.3],
  [82, 101, 1.3],
  [102, 131, 1.35],
  [132, 151, 1.45],
  [152, 181, 1.65],
  [182, 201, 2.2],
  [202, 251, 3.0],
  [252, 275, 3.75],
  [276, 301, 4.35],
  [302, 351, 4.95],
  [352, 401, 6.9],
  [402, 451, 8.25],
  [452, 500, 11.0],
];

// Anzeige: benachbarte Stufen mit gleichen Preisen zusammenfassen (14–101 mm statt vier Zeilen).
export const staffelKompakt = staffel.reduce((acc, [lo, hi, b]) => {
  const last = acc[acc.length - 1];
  if (last && last[2] === b) last[1] = hi;
  else acc.push([lo, hi, b]);
  return acc;
}, []);

export const regeln = {
  minDurchmesser: 20, // Inhaber: ab Ø 20 mm (darunter trifft man auf Bewehrung, normales Bohren)
  maxDurchmesser: 500,
  maxTiefeCm: 200, // Inhaber: bis 2 m Tiefe bei Durchmessern bis 250 mm
  maxTiefeBisDurchmesser: 250,
  mindestpreis: 250, // vom Inhaber bestätigt: Mindestauftragswert
  anfahrt: 90, // Preisliste 2027, gilt im Umkreis bis ca. 30 km um Dresden
  zuschlagUeberkopf: 0.5,
  zuschlagSchraeg: 0.5,
  wassersaugerTag: 150, // Preisliste 2027, mit Bediener
  gerueststellungTag: 150,
  stahlProCm: 1.0, // Bewehrungsstahl, Einzelschnitt, € je cm (Schwelle: Ø 10 mm laut Inhaber, siehe zuschlagTabelle)
  pilotbohrung: 1.5,
  maxPositionen: 20, // Inhaber: je Bohrung 1 Stück (Dübel zur Befestigung des Bohrständers an der Wand)
  zuschlagNacht: 0.75, // Inhaber: nachts +75 % (Nachtzeit wie ArbZG §2: 23–6 Uhr)
  zuschlagWochenende: 1.0, // Inhaber: Samstag/Sonntag/Feiertag +100 % (auf den Bohrpreis)
  wartezeitStunde: 65,
};

export const zuschlagTabelle = [
  ['Schrägbohrung', '+ 50 %'],
  ['Überkopfbohrung', '+ 50 %'],
  ['Pilotbohrung (Dübel für den Bohrständer), je Bohrung', '1,50 €'],
  ['Einsatz nachts (23 bis 6 Uhr)', '+ 75 % auf den Bohrpreis'],
  ['Einsatz am Samstag, Sonntag oder Feiertag', '+ 100 % auf den Bohrpreis'],
  ['Wassersauger mit Bediener', '150,00 € pro Tag'],
  ['Bewehrungsstahl ab Ø 10 mm (Einzelschnitt)', '1,00 € pro cm'],
  ['Gerüststellung', '150,00 € pro Tag'],
  ['Anfahrt / Baustelleneinrichtung (Umkreis bis ca. 30 km um Dresden)', '90,00 €'],
  ['Wartezeit', '65,00 € pro Stunde'],
];

export const eur = (v) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(v);

export function satz(durchmesser) {
  const b = staffel.find(([lo, hi]) => durchmesser >= lo && durchmesser <= hi);
  return b ? b[2] : null;
}

// Gemeinsame Rechenlogik (Rechner und Beispiele auf /preise/ nutzen dasselbe).
// Eine Position: d, tiefe, anzahl. Mehrere Positionen: positionen = [{ d, tiefe, anzahl }, ...] (gleiches Material, gleiche Zuschläge).
// Zuschläge (Richtung, Einsatzzeit) gelten auf die Summe der Bohrpreise, Pilotbohrung je Bohrung, Anfahrt und Mindestauftragswert je Auftrag einmal.
export function berechne({ d, tiefe, anzahl = 1, positionen, richtung = 'normal', zeit = 'tag', wasser = false, geruest = false, tage = 1 }) {
  const pos = (Array.isArray(positionen) && positionen.length ? positionen : [{ d, tiefe, anzahl }]).map((x) => ({ d: x.d, tiefe: x.tiefe, anzahl: x.anzahl || 1 }));
  const multi = pos.length > 1;
  const zeilen = pos.map((x) => { const s = satz(x.d); return { ...x, satz: s, v: s * x.tiefe * x.anzahl }; });
  const bohr = zeilen.reduce((a, x) => a + x.v, 0);
  const bohrungen = zeilen.reduce((a, x) => a + x.anzahl, 0);
  const zuschlag = richtung === 'ueberkopf' ? bohr * regeln.zuschlagUeberkopf : richtung === 'schraeg' ? bohr * regeln.zuschlagSchraeg : 0;
  const zz = zeit === 'nacht' ? regeln.zuschlagNacht : zeit === 'wochenende' ? regeln.zuschlagWochenende : 0;
  const posten = zeilen.map((x, i) => ({ t: `${multi ? `Pos. ${i + 1}: ` : ''}${x.anzahl}× Ø ${x.d} mm, ${x.tiefe} cm, Beton/Stahlbeton (${eur(x.satz)}/cm)`, v: x.v }));
  if (zuschlag) posten.push({ t: richtung === 'ueberkopf' ? 'Zuschlag Überkopf (+50 %)' : 'Zuschlag Schrägbohrung (+50 %)', v: zuschlag });
  if (zz) posten.push({ t: zeit === 'nacht' ? 'Zuschlag Nachteinsatz (+75 %)' : 'Zuschlag Wochenende/Feiertag (+100 %)', v: bohr * zz });
  posten.push({ t: `Pilotbohrung (${bohrungen}× ${eur(regeln.pilotbohrung)})`, v: regeln.pilotbohrung * bohrungen });
  if (wasser) posten.push({ t: `Wassersauger mit Bediener (${tage} Tag${tage > 1 ? 'e' : ''})`, v: regeln.wassersaugerTag * tage });
  if (geruest) posten.push({ t: `Gerüststellung (${tage} Tag${tage > 1 ? 'e' : ''})`, v: regeln.gerueststellungTag * tage });
  posten.push({ t: 'Anfahrt / Baustelleneinrichtung', v: regeln.anfahrt });
  const summe = posten.reduce((a, p) => a + p.v, 0);
  const total = Math.max(summe, regeln.mindestpreis);
  return { posten, summe, total, mindestpreisGreift: summe < regeln.mindestpreis, positionen: zeilen, bohrungen };
}
