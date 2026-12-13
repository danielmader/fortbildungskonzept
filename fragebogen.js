/* ============================================================
   Befragung zum Fortbildungsbedarf – Konfiguration und Fragen
   Diese Datei wird von index.html (Befragung) und
   auswertung.html (Auswertung) gemeinsam genutzt.
   Nach Beginn der Befragung Fragen-IDs nicht mehr ändern.
   ============================================================ */

const CONFIG = {
  schule: 'Gertrud-Luckner-Gewerbeschule Freiburg',
  titel: 'Befragung zum Fortbildungsbedarf',
  frist: '31. März 2027',
  dauer: 'etwa 8 Minuten',
  kontakt: 'die Fortbildungskoordination',
  // Adresse des Empfängers. Leer lassen = Vorschaumodus (es wird nichts gesendet).
  submitUrl: '',
  // Optionaler gemeinsamer Zugangscode gegen Fremdeinsendungen.
  // Wird alternativ aus dem Link gelesen: index.html?code=XYZ
  // Muss mit $ZUGANGSCODE in empfang.php übereinstimmen.
  zugangscode: '',
  version: 1,
  // Mindestgruppengröße für gefilterte Auswertungen
  mindestN: 5,
  // Vorschlag nach Bildungsangebot – mit der Schulleitung abgleichen.
  // Bereiche mit weniger als 5 Lehrkräften zusammenfassen (Anonymität).
  abteilungen: [
    'Nahrung (Bäckerei, Konditorei, Fleischerei, Meisterschule)',
    'Körperpflege, Augenoptik, Zahnmedizinische Fachangestellte',
    'Medien, Gestaltung, Fotografie, Textil',
    'Berufskolleg und Berufsoberschule (Fachhochschulreife, TO, BAS)',
    'Berufsvorbereitung (AVdual, VAB-O)',
    'Allgemeinbildende Fächer, bildungsgangübergreifend'
  ]
};

const ZUSTIMMUNG = ['trifft nicht zu', 'trifft eher nicht zu', 'trifft eher zu', 'trifft voll zu'];
const BEDARF = ['kein Bedarf', 'gering', 'mittel', 'hoch'];

const ABSCHNITTE = [
  {
    id: 'person',
    titel: 'Zu Ihrer Person',
    intro: 'Alle Angaben sind freiwillig. Sie dienen nur dazu, den Bedarf nach Bereichen und Erfahrung zu unterscheiden. Ergebnisse werden nur für Gruppen ab fünf Antworten ausgewiesen.',
    fragen: [
      { id: 'abteilung', typ: 'single', titel: 'In welchem Bereich unterrichten Sie überwiegend?',
        optionen: [...CONFIG.abteilungen, 'keine Angabe'] },
      { id: 'funktion', typ: 'single', titel: 'Welche Funktion haben Sie?',
        optionen: ['Lehrkraft', 'Technische Lehrkraft / Fachlehrkraft', 'Funktionsstelle (z. B. Fachbereichs- oder Abteilungsleitung, Koordination)', 'Berufseinstieg (Vorbereitungsdienst oder erste zwei Jahre)', 'keine Angabe'] },
      { id: 'erfahrung', typ: 'single', titel: 'Wie lange sind Sie im Schuldienst?',
        optionen: ['unter 5 Jahre', '5 bis 15 Jahre', 'über 15 Jahre', 'keine Angabe'] }
    ]
  },
  {
    id: 'bisher',
    titel: 'Ihre bisherigen Fortbildungen',
    intro: 'Bitte denken Sie an die letzten zwei Schuljahre.',
    fragen: [
      { id: 'anzahl', typ: 'single', titel: 'Wie viele Fortbildungen haben Sie besucht?',
        optionen: ['keine', '1 bis 2', '3 bis 5', 'mehr als 5'] },
      { id: 'anbieter', typ: 'multi', titel: 'Bei welchen Anbietern?', hinweis: 'Mehrfachauswahl möglich',
        optionen: ['ZSL bzw. staatliche Lehrkräftefortbildung', 'Schulintern (SCHiLF, pädagogischer Tag)', 'Kammern und Verbände', 'Hersteller und Unternehmen', 'Hochschulen', 'Online-Kurse', 'Selbststudium', 'Sonstige'] },
      { id: 'wirkung', typ: 'likert', titel: 'Wie beurteilen Sie Ihre Fortbildungen?', skala: ZUSTIMMUNG,
        items: [
          { id: 'unterricht', text: 'Die Fortbildungen haben meinen Unterricht spürbar verändert.' },
          { id: 'passung', text: 'Die Angebote passten zu meinem Bedarf.' }
        ] },
      { id: 'hindernisse', typ: 'multi', titel: 'Was hat Sie an Fortbildungen gehindert?', hinweis: 'Mehrfachauswahl möglich',
        optionen: ['Unterrichtsausfall bzw. fehlende Vertretung', 'Zeitliche Belastung', 'Kein passendes Angebot', 'Veranstaltung wurde abgesagt', 'Anfahrt bzw. Entfernung', 'Kosten', 'Fehlende Information über Angebote', 'Genehmigung', 'Familiäre Verpflichtungen', 'Keine Hindernisse'] }
    ]
  },
  {
    id: 'austausch',
    titel: 'Austausch im Kollegium',
    intro: 'Wie gut fließt Wissen aus Fortbildungen heute an unserer Schule?',
    fragen: [
      { id: 'info', typ: 'likert', titel: 'Wie sehr stimmen Sie zu?', skala: ZUSTIMMUNG,
        items: [
          { id: 'wer', text: 'Ich weiß, wer im Kollegium zu welchen Themen fortgebildet ist.' },
          { id: 'angebote', text: 'Ich erfahre rechtzeitig von passenden Fortbildungsangeboten.' },
          { id: 'weitergabe', text: 'Es gibt Gelegenheit, Inhalte aus Fortbildungen an Kolleginnen und Kollegen weiterzugeben.' },
          { id: 'plan', text: 'Ich wünsche mir einen gemeinsamen Fortbildungsplan der Schule.' }
        ] },
      { id: 'pool', typ: 'single', titel: 'Würden Sie Ihre Fortbildungen in einem Wissenspool für das Kollegium teilen (Thema, Anbieter, kurze Empfehlung)?',
        optionen: ['Ja, mit meinem Namen als Ansprechperson', 'Ja, aber ohne Namen', 'Nein', 'Weiß nicht'] },
      { id: 'impuls', typ: 'single', titel: 'Könnten Sie sich vorstellen, Inhalte aus einer Fortbildung als Kurzimpuls (10 bis 30 Minuten) weiterzugeben?',
        optionen: ['Ja', 'Vielleicht', 'Nein'] }
    ]
  },
  {
    id: 'themen',
    titel: 'Themen',
    intro: 'Wie hoch ist Ihr persönlicher Fortbildungsbedarf in diesen Bereichen?',
    fragen: [
      { id: 'bedarf', typ: 'likert', titel: 'Bedarf je Thema', skala: BEDARF,
        items: [
          { id: 'fachlich', text: 'Fachliche Aktualisierung im Berufsfeld (neue Technik, Verfahren, Materialien, Normen)' },
          { id: 'ordnungen', text: 'Neue Ausbildungsordnungen, Lehrpläne und Prüfungen' },
          { id: 'digital', text: 'Digitale Medien im Unterricht' },
          { id: 'ki', text: 'Künstliche Intelligenz in Unterricht und Prüfung' },
          { id: 'lernfeld', text: 'Lernfelddidaktik und handlungsorientierter Unterricht' },
          { id: 'heterogen', text: 'Umgang mit Heterogenität und individuelle Förderung' },
          { id: 'sprache', text: 'Sprachsensibler Unterricht, Deutsch als Zweitsprache' },
          { id: 'inklusion', text: 'Inklusion' },
          { id: 'klassen', text: 'Klassenführung und Umgang mit Konflikten' },
          { id: 'bewertung', text: 'Leistungsbeurteilung und Prüfungsgestaltung' },
          { id: 'betriebe', text: 'Zusammenarbeit mit Ausbildungsbetrieben' },
          { id: 'demokratie', text: 'Demokratiebildung und Bildung für nachhaltige Entwicklung' },
          { id: 'sicherheit', text: 'Arbeitssicherheit und Hygiene in Werkstatt, Labor und Backstube' },
          { id: 'gesundheit', text: 'Lehrkräftegesundheit und Selbstorganisation' }
        ] },
      { id: 'fachthemen', typ: 'text', titel: 'Welche fachlichen Themen aus Ihrem Fach oder Berufsfeld sind für Sie besonders dringend?',
        hinweis: 'Bitte ohne Namen oder Hinweise auf einzelne Personen.' },
      { id: 'weitere', typ: 'text', titel: 'Welche weiteren Themen wünschen Sie sich?' }
    ]
  },
  {
    id: 'formate',
    titel: 'Formate und Zeiten',
    intro: 'Wie sollten Fortbildungen organisiert sein, damit Sie gut teilnehmen können?',
    fragen: [
      { id: 'format', typ: 'multi', max: 3, titel: 'Welche Formate bevorzugen Sie?', hinweis: 'Bis zu drei',
        optionen: ['Pädagogischer Tag an der Schule', 'Schulinterner Nachmittag (SCHiLF)', 'Kurzimpuls von Kolleginnen und Kollegen (60 bis 90 Minuten)', 'Mehrtägige externe Fortbildung', 'Online live', 'Online zum Selbstlernen', 'Kollegiale Hospitation', 'Betriebserkundung oder Praxisphase im Unternehmen'] },
      { id: 'zeiten', typ: 'multi', titel: 'Zu welchen Zeiten können Sie teilnehmen?', hinweis: 'Mehrfachauswahl möglich',
        optionen: ['Unterrichtsfreie Nachmittage', 'Während der Unterrichtszeit mit Vertretung', 'Einzelne Ferientage', 'Samstags', 'Abends online'] },
      { id: 'umfang', typ: 'single', titel: 'Wie viele Fortbildungstage pro Schuljahr halten Sie für sinnvoll?',
        optionen: ['1 Tag', '2 bis 3 Tage', '4 bis 5 Tage', 'mehr als 5 Tage'] }
    ]
  },
  {
    id: 'abschluss',
    titel: 'Abschluss',
    intro: 'Fast geschafft.',
    fragen: [
      { id: 'wichtig', typ: 'text', titel: 'Was ist Ihnen beim neuen Fortbildungskonzept besonders wichtig?',
        hinweis: 'Bitte ohne Namen oder Hinweise auf einzelne Personen.' },
      { id: 'anmerkungen', typ: 'text', titel: 'Möchten Sie noch etwas anmerken?' }
    ]
  }
];
