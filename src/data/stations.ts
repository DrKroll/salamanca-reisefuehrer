// Alle Texte eigenständig verfasst (faktenbasiert, keine Übernahme fremder Formulierungen).
// Koordinaten: anhand von OpenStreetMap-Kartendaten (Nominatim-Abfrage) ermittelt (© OpenStreetMap-Mitwirkende, ODbL), gerundet.

export type Tag = 'musik' | 'bildung' | 'architektur';
export type Day = 1 | 2;
export type IllustrationKey =
  | 'plaza'
  | 'muschel'
  | 'tuerme'
  | 'fassade'
  | 'orgel'
  | 'sterne'
  | 'kathedrale'
  | 'kreuzgang'
  | 'garten'
  | 'bruecke'
  | 'jugendstil'
  | 'tuna';

export const TAG_LABELS: Record<Tag, string> = {
  musik: 'Musik',
  bildung: 'Universität & Bildung',
  architektur: 'Architektur',
};

export interface Station {
  id: string;
  number: number;
  day: Day;
  name: string;
  subtitle: string;
  lat: number;
  lng: number;
  /** Gehzeit von der vorherigen Station (bzw. vom Startpunkt) in Minuten. */
  walkMinutes: number;
  walkFrom: string;
  /** Empfohlene Verweildauer. */
  stay: string;
  tags: Tag[];
  illustration: IllustrationKey;
  teaser: string;
  paragraphs: string[];
  lookFor: string[];
  tip?: string;
  highlight?: boolean;
}

export const STATIONS: Station[] = [
  {
    id: 'plaza-mayor',
    number: 1,
    day: 1,
    name: 'Plaza Mayor',
    subtitle: 'Das Wohnzimmer der Stadt',
    lat: 40.96503,
    lng: -5.66406,
    walkMinutes: 0,
    walkFrom: 'Startpunkt',
    stay: '30–45 Min.',
    tags: ['architektur'],
    illustration: 'plaza',
    teaser:
      'Ein geschlossenes Rechteck aus Arkaden, in dem halb Salamanca zu jeder Tageszeit zusammenkommt – der ideale Auftakt.',
    paragraphs: [
      'Zwischen 1729 und 1755 entstand dieser Platz nach Plänen von Alberto de Churriguera, einem Mitglied jener Baumeisterfamilie, die dem spanischen Spätbarock ihren Namen lieh: „churrigueresk“ steht für überbordenden, aber hier erstaunlich disziplinierten Schmuck. Den Pavillon des Rathauses an der Nordseite vollendete später Andrés García de Quiñones.',
      'Rundum laufen Arkaden, und in den Bogenzwickeln sitzen steinerne Porträtmedaillons: Könige, Feldherren, Entdecker und Gelehrte. Einige Felder sind bis heute leer – Salamanca hält sich gewissermaßen Plätze für künftige Berühmtheiten frei.',
      'Einheimische nennen die Plaza gern das Wohnzimmer der Stadt. Studierende verabreden sich „unter der Uhr“ des Rathauses, Familien flanieren am Abend, und im späten Licht glüht der Sandstein aus Villamayor in Honig- und Goldtönen.',
    ],
    lookFor: [
      'Die Medaillons an der Ost- und Südseite – wen erkennen Sie?',
      'Die Uhr am Rathaus: der klassische Treffpunkt',
      'Zur blauen Stunde: wie das Licht den Stein verfärbt',
    ],
    tip: 'Kommen Sie am Abend noch einmal wieder – dann ist der Platz festlich angestrahlt.',
  },
  {
    id: 'casa-conchas',
    number: 2,
    day: 1,
    name: 'Casa de las Conchas',
    subtitle: 'Das Haus der Muscheln',
    lat: 40.96296,
    lng: -5.66565,
    walkMinutes: 4,
    walkFrom: 'über die Rúa Mayor',
    stay: '20 Min.',
    tags: ['architektur', 'bildung'],
    illustration: 'muschel',
    teaser:
      'Hunderte steinerne Jakobsmuscheln überziehen die Fassade eines Adelspalasts um 1500 – heute eine öffentliche Bibliothek.',
    paragraphs: [
      'Bauherr war Rodrigo Arias Maldonado, Ritter des Santiagoordens, der um 1500 sein Stadtpalais errichten ließ. Die Jakobsmuschel ist Abzeichen dieses Ordens und zugleich Symbol der Pilger nach Santiago de Compostela; am Haus wird sie zum Ornament in Serie, regelmäßig über die ganze Mauerfläche verteilt.',
      'Das Gebäude steht an einer Stilschwelle: Die Fenster mit ihren feinen Gittern und dem Maßwerk gehören noch der spanischen Spätgotik an, der Innenhof mit seinen Bögen atmet schon die Ruhe der Renaissance.',
      'Ein beliebtes Stadtgerücht erzählt, unter einer der Muscheln liege ein Schatz verborgen. Gefunden wurde er nie – den wahren Schatz bewahrt heute die öffentliche Bibliothek im Inneren, deren Patio man meist frei betreten darf.',
    ],
    lookFor: [
      'Die schmiedeeisernen Fenstergitter (rejas)',
      'Den Innenhof mit dem Blick hinauf zu den Türmen der Clerecía',
    ],
  },
  {
    id: 'clerecia',
    number: 3,
    day: 1,
    name: 'La Clerecía & Scala Coeli',
    subtitle: 'Barock zum Hinaufsteigen',
    lat: 40.96274,
    lng: -5.66647,
    walkMinutes: 1,
    walkFrom: 'schräg gegenüber',
    stay: '45–60 Min.',
    tags: ['architektur', 'bildung'],
    illustration: 'tuerme',
    teaser:
      'Ein riesiges Jesuitenkolleg mit Zwillingstürmen – und oben angekommen liegt Ihnen die goldene Stadt zu Füßen.',
    paragraphs: [
      'Königin Margarete von Österreich, Gemahlin Philipps III., stiftete Anfang des 17. Jahrhunderts dieses Kolleg für die Jesuiten. Gebaut wurde über weit mehr als ein Jahrhundert; die mächtigen Türme kamen erst im 18. Jahrhundert hinzu. Nach der Ausweisung der Jesuiten ging der Bau an den Klerus über – daher der Name „Clerecía“. Heute nutzt ihn die Päpstliche Universität.',
      'Die Kirche wirkt wie eine Bühne: hohe Kuppel, kräftige Gesimse, ein vergoldeter Hochaltar, der den Blick nach vorn zieht. Barocke Raumwirkung bedeutet hier, dass Architektur Gefühle lenken will.',
      'Unter dem Namen „Scala Coeli“ – Himmelsleiter – können Besucher über Treppen und Galerien bis auf die Türme steigen. Von dort sieht man die Kathedralen, die Dächer der Universität und das Tal des Tormes wie auf einem Stadtmodell.',
    ],
    lookFor: [
      'Den Kreuzgang des Kollegs mit seinen wuchtigen Pilastern',
      'Vom Turm aus: die Kuppel der Neuen Kathedrale auf Augenhöhe',
    ],
    tip: 'Turmaufstieg mit Zeitfenstern – Öffnungszeiten vor Ort oder auf der offiziellen Seite prüfen.',
  },
  {
    id: 'escuelas-mayores',
    number: 4,
    day: 1,
    name: 'Universidad – Escuelas Mayores',
    subtitle: 'Fassade, Frosch & „Decíamos ayer…“',
    lat: 40.96133,
    lng: -5.66720,
    walkMinutes: 3,
    walkFrom: 'über die Calle Libreros',
    stay: '60–75 Min.',
    tags: ['bildung', 'architektur'],
    illustration: 'fassade',
    teaser:
      'Seit 1218 wird hier gelehrt: Die steinerne Schauseite der ältesten Universität Spaniens ist ein Bilderrätsel – samt berühmtem Frosch.',
    paragraphs: [
      'König Alfons IX. von León gründete 1218 die Hochschule, aus der die heutige Universität hervorging – die älteste noch bestehende Spaniens. Die Prunkfassade der Escuelas Mayores entstand um 1529 und gilt als Paradebeispiel des Plateresken: Ornamente so fein, als hätte ein Silberschmied (platero) den Stein bearbeitet. In der Mitte erscheinen die Katholischen Könige im Medaillon.',
      'Irgendwo im rechten Teil der Fassade sitzt ein kleiner Frosch auf einem Totenschädel. Wer ihn ohne Hilfe findet, so die Studentenlegende, besteht seine Prüfungen. Gedeutet wird er gern als Mahnung an die Vergänglichkeit und an die Versuchungen des Lebens.',
      'Drinnen lohnt der Hörsaal des Augustiners Fray Luis de León mit seinen schlichten Holzbänken. Nach Jahren in Inquisitionshaft soll er seine Vorlesung mit den Worten „Decíamos ayer…“ – „Wie wir gestern sagten…“ – wieder aufgenommen haben. Ob wörtlich überliefert oder nicht: Der Satz wurde zum Sinnbild geistiger Unbeugsamkeit.',
      'Im Obergeschoss wartet die Historische Bibliothek mit Regalwänden voller Folianten. Hier und in den Hörsälen der Stadt dachte im 16. Jahrhundert die „Schule von Salamanca“ um Francisco de Vitoria über Menschenrechte, Völkerrecht und gerechte Preise nach (mehr dazu im Exkurs).',
    ],
    lookFor: [
      'Den Frosch auf dem Schädel – erst selbst suchen!',
      'Die Bänke im Hörsaal des Fray Luis de León',
      'Die Statue des Fray Luis mitten im Patio de Escuelas',
    ],
    tip: 'Der Universitätsrundgang (Eintritt) umfasst Hörsäle, Kapelle und den Blick in die Historische Bibliothek.',
  },
  {
    id: 'salinas',
    number: 5,
    day: 1,
    name: 'Francisco de Salinas & die Klangwelt der Universität',
    subtitle: 'Pflicht-Highlight: der blinde Gelehrte der Harmonie',
    lat: 40.96159,
    lng: -5.66760,
    walkMinutes: 1,
    walkFrom: 'zum Patio de Escuelas',
    stay: '20–30 Min.',
    tags: ['musik', 'bildung'],
    illustration: 'orgel',
    highlight: true,
    teaser:
      'Ein Organist, der seit der Kindheit nicht mehr sehen konnte, wurde zum großen Musiktheoretiker seiner Zeit – und sein Freund Fray Luis widmete ihm eine der schönsten Oden spanischer Sprache.',
    paragraphs: [
      'Francisco de Salinas (1513–1590) stammte aus Burgos und verlor schon als Kind sein Augenlicht. Er lernte Orgel, Latein und Griechisch, studierte in Salamanca und verbrachte rund zwei Jahrzehnte in Italien, wo er im Umfeld hoher Würdenträger musizierte und in Rom die antiken Musiktraktate studierte.',
      'Ab 1567 hatte er den Lehrstuhl für Musik an der Universität Salamanca inne. Musik gehörte damals zu den mathematischen Fächern: Es ging um Zahlenverhältnisse, um Intervalle und um die Frage, wie sich reine Klänge auf einem Tasteninstrument überhaupt verwirklichen lassen.',
      'Sein Hauptwerk „De musica libri septem“ (Sieben Bücher über die Musik, 1577) beschreibt unter anderem mitteltönige Stimmungen – Kompromisse, bei denen man die Quinten leicht verkleinert, damit die großen Terzen besonders rein und warm klingen. Bemerkenswert ist auch, dass Salinas spanische Volksweisen und Liedanfänge notiert, um Versmaß und Rhythmus zu erläutern: eine frühe, unschätzbare Quelle für die Musik des Alltags im Goldenen Zeitalter.',
      'Mit dem Dichter und Theologen Fray Luis de León verband ihn eine enge Freundschaft. In dessen Ode „A Francisco de Salinas“ wird das Orgelspiel des Freundes zum Weg der Seele: Der Klang beruhigt die Luft, löst die Seele vom Irdischen und lässt sie bis zur unhörbaren Musik der Himmelssphären aufsteigen – ein Gedicht über die Verwandtschaft von Musik, Mathematik und Gotteserfahrung.',
      'Wer Salinas’ Klangwelt nachspüren will, geht morgen in die Alte Kathedrale: In der Capilla de Anaya steht eine der ältesten erhaltenen Orgeln Europas, die die örtliche Überlieferung gern mit Salinas in Verbindung bringt (Station 7).',
    ],
    lookFor: [
      'Die Universitätskapelle: Hier erklang Musik zu akademischen Feiern',
      'Vor Ort einmal still werden und an Salinas’ Ohr für Zahlenverhältnisse denken',
    ],
    tip: 'Hörtipp für unterwegs: Aufnahmen spanischer Orgel- und Vihuela-Musik des 16. Jahrhunderts (z. B. Antonio de Cabezón, Luis de Narváez).',
  },
  {
    id: 'escuelas-menores',
    number: 6,
    day: 1,
    name: 'Patio de Escuelas Menores & „Cielo de Salamanca“',
    subtitle: 'Ein Sternenhimmel aus dem 15. Jahrhundert',
    lat: 40.96140,
    lng: -5.66796,
    walkMinutes: 1,
    walkFrom: 'über den Patio de Escuelas',
    stay: '30 Min.',
    tags: ['bildung', 'architektur'],
    illustration: 'sterne',
    teaser:
      'Ein stiller Innenhof und ein gemalter Himmel voller Sternbilder – Astronomie, wie sie Gelehrte vor Kolumbus’ Fahrten kannten.',
    paragraphs: [
      'Die Escuelas Menores waren die Vorbereitungsschule der Universität, gewissermaßen das Gymnasium vor dem eigentlichen Studium. Ihr Innenhof mit den geschwungenen, fast verspielten Bögen ist einer der ruhigsten Orte der Altstadt.',
      'In einem Saal nebenan ist der „Cielo de Salamanca“ zu sehen: ein Fresko des Malers Fernando Gallego aus dem späten 15. Jahrhundert, das ursprünglich das Gewölbe der alten Universitätsbibliothek schmückte. Erhalten ist nur ein Teil, doch er genügt, um zu staunen – Sternbilder und Tierkreiszeichen als Figuren auf tiefblauem Grund, dazu Sonne und Merkur.',
      'Das Bild erinnert daran, dass Astronomie in Salamanca ernsthaft gelehrt wurde. Die Universität beschäftigte sich im 16. Jahrhundert sogar mit dem neuen Weltbild des Kopernikus – zu einer Zeit, als das andernorts noch lange nicht selbstverständlich war.',
    ],
    lookFor: [
      'Tierkreiszeichen und Sternbilder als lebendige Figuren',
      'Die Bögen des Patios – Fotomotiv mit Universitätsfassade im Rücken',
    ],
  },
  {
    id: 'kathedralen',
    number: 7,
    day: 2,
    name: 'Catedral Vieja & Catedral Nueva',
    subtitle: 'Zwei Kathedralen, eine Wand',
    lat: 40.96058,
    lng: -5.66598,
    walkMinutes: 8,
    walkFrom: 'von der Plaza Mayor',
    stay: '90–120 Min.',
    tags: ['architektur', 'musik', 'bildung'],
    illustration: 'kathedrale',
    teaser:
      'Statt die alte Kirche abzureißen, baute man die neue einfach daneben – so erleben Sie Romanik und Spätgotik Wand an Wand.',
    paragraphs: [
      'Die Alte Kathedrale stammt im Kern aus dem 12. und 13. Jahrhundert: romanische Rundbögen, ein gedrungener, gelassener Raum und ein Hochaltar mit Dutzenden Bildtafeln, die wie ein aufgeschlagenes Bilderbuch wirken. Ihr schuppenbedeckter Vierungsturm heißt „Torre del Gallo“, Hahnenturm.',
      'Als die Stadt im frühen 16. Jahrhundert eine größere Bischofskirche wollte, entstand die Neue Kathedrale direkt angelehnt – begonnen 1513, vollendet erst im 18. Jahrhundert. Deshalb mischen sich spätgotische Gewölbe mit plateresken Portalen und einer barocken Kuppel.',
      'Für Musikfreunde: Im Chor der Neuen Kathedrale prangen barocke Orgelprospekte, und im Kreuzgang der Alten Kathedrale liegt die Capilla de Anaya (San Bartolomé) mit einer der ältesten erhaltenen Orgeln Europas, deren reich verzierter Kasten noch mudéjare Formen zeigt – die Tradition verbindet sie mit Francisco de Salinas.',
      'Ebenfalls am Kreuzgang: die Capilla de Santa Bárbara. Hier legten Doktoranden jahrhundertelang ihre Abschlussprüfung ab; die Nacht davor verbrachten sie der Überlieferung nach betend in der Kapelle, die Füße auf dem Grab eines Bischofs.',
      'Und dann der Schmunzler: An der Puerta de Ramos hat ein Steinmetz bei Restaurierungen 1992 einen kleinen Astronauten in das Rankenwerk gesetzt – eine Signatur des 20. Jahrhunderts mitten in der Steinmetzkunst der Vergangenheit.',
    ],
    lookFor: [
      'Den Astronauten an der Puerta de Ramos (Westseite) – und den Drachen mit Eistüte daneben',
      'Die Orgel der Capilla de Anaya',
      'Über die „Ieronimus“-Galerien auf die Dächer und Türme (eigener Eingang)',
    ],
    tip: 'Kombiticket für beide Kathedralen; Gottesdienstzeiten können Besichtigungen einschränken.',
  },
  {
    id: 'san-esteban',
    number: 8,
    day: 2,
    name: 'Convento de San Esteban',
    subtitle: 'Dominikaner, Völkerrecht & Kolumbus',
    lat: 40.96011,
    lng: -5.66259,
    walkMinutes: 5,
    walkFrom: 'über die Calle San Pablo',
    stay: '45–60 Min.',
    tags: ['bildung', 'architektur'],
    illustration: 'kreuzgang',
    teaser:
      'Eine Fassade wie ein steinerner Altaraufsatz – und dahinter das Kloster, in dem über die Rechte der Völker gestritten wurde.',
    paragraphs: [
      'Die Westfassade von San Esteban ist ein einziges großes Steinretabel: Unter einem gewaltigen Bogen erzählen Reliefs vom Martyrium des heiligen Stephanus, umrahmt von plateresken Ornamenten. Am späten Nachmittag, wenn die Sonne darauf fällt, ist sie am schönsten.',
      'In diesem Dominikanerkloster lebte und lehrte Francisco de Vitoria. Von hier aus fragte er mit seinen Mitbrüdern, ob die Eroberung Amerikas rechtmäßig sei, und begründete Gedanken, die heute als Wurzeln des modernen Völkerrechts gelten: Auch die Völker der „Neuen Welt“ besitzen Vernunft, Eigentum und Rechte.',
      'Schon zuvor hatte das Kloster Christoph Kolumbus beherbergt. Während Gelehrte seine Pläne skeptisch prüften, fand er bei den Dominikanern – allen voran bei Diego de Deza – Unterstützer, die ihm den Weg zum Königshof ebneten.',
      'Im Inneren laden der Kreuzgang der Könige und die Kirche mit ihrem riesigen barocken Hochaltar von José Benito de Churriguera zum Verweilen ein.',
    ],
    lookFor: [
      'Die Reliefszene der Steinigung im Zentrum der Fassade',
      'Die frei schwebende Treppe (Escalera de Soto) im Kloster',
    ],
    tip: 'Gegenüber liegt das Convento de las Dueñas mit einem besonders fantasievollen Kreuzgang.',
  },
  {
    id: 'huerto-calixto',
    number: 9,
    day: 2,
    name: 'Huerto de Calixto y Melibea',
    subtitle: 'Ein Garten für die Literatur',
    lat: 40.95949,
    lng: -5.66533,
    walkMinutes: 6,
    walkFrom: 'hinter den Kathedralen entlang',
    stay: '20 Min.',
    tags: ['bildung'],
    illustration: 'garten',
    teaser:
      'Ein kleiner Garten an der alten Stadtmauer, in dem die Stadt der berühmtesten Liebesgeschichte der spanischen Literatur einen Ort gibt.',
    paragraphs: [
      '„La Celestina“ (1499) von Fernando de Rojas erzählt von Calisto und Melibea, deren Liebe mithilfe der listigen Kupplerin Celestina beginnt und tragisch endet. Rojas hatte in Salamanca studiert, und vieles spricht dafür, dass er die Stadt beim Schreiben vor Augen hatte.',
      'Der Garten selbst ist eine Hommage: Hier wird der Ort der heimlichen Begegnungen symbolisch verankert. Zwischen Brunnen, Rankpflanzen und Bänken hängen Liebespaare Vorhängeschlösser an – die Literatur lebt im Alltag fort.',
      'Vom Rand des Gartens öffnet sich der Blick über die Stadtmauer hinab zum Tormes und zur Römischen Brücke – Ihr nächstes Ziel.',
    ],
    lookFor: [
      'Den Brunnen und die Zitate-Tafeln im Garten',
      'Den Ausblick über die Mauer zum Fluss',
    ],
  },
  {
    id: 'puente-romano',
    number: 10,
    day: 2,
    name: 'Puente Romano & Río Tormes',
    subtitle: 'Die Postkartenansicht',
    lat: 40.95792,
    lng: -5.67007,
    walkMinutes: 7,
    walkFrom: 'bergab zum Fluss',
    stay: '30–45 Min.',
    tags: ['architektur'],
    illustration: 'bruecke',
    teaser:
      'Über diese Brücke lief einst die römische Via de la Plata – und vom anderen Ufer sehen Sie die Kathedralen wie auf einem Gemälde.',
    paragraphs: [
      'Die Bögen auf der Stadtseite stammen noch aus römischer Zeit; die Brücke trug die Via de la Plata, die große Nord-Süd-Straße der Iberischen Halbinsel von Mérida nach Astorga. Den südlichen Abschnitt baute man nach einem verheerenden Hochwasser im 17. Jahrhundert neu – achten Sie auf die unterschiedlichen Bögen.',
      'Am Brückenkopf steht ein vorgeschichtlicher Steinstier (verraco), ein Werk der keltiberischen Vettonen. Leser des Schelmenromans „Lazarillo de Tormes“ kennen ihn: Dort stößt der blinde Herr dem jungen Lazarillo den Kopf an diesen Stein – eine brutale erste Lektion über die Welt.',
      'Gehen Sie unbedingt bis auf das andere Ufer und drehen Sie sich dann um: Über dem Fluss stapeln sich Stadtmauer, Alte und Neue Kathedrale und die Türme der Clerecía. Zum Sonnenuntergang leuchtet der Sandstein, und abends spiegelt sich die Beleuchtung im Wasser.',
    ],
    lookFor: [
      'Den Verraco am Brückenanfang',
      'Den Skyline-Blick vom Südufer – das klassische Salamanca-Foto',
    ],
  },
  {
    id: 'casa-lis',
    number: 11,
    day: 2,
    name: 'Casa Lis – Museo Art Nouveau y Art Déco',
    subtitle: 'Glas gegen Stein',
    lat: 40.95950,
    lng: -5.66686,
    walkMinutes: 6,
    walkFrom: 'zurück den Hang hinauf',
    stay: '60 Min.',
    tags: ['architektur'],
    illustration: 'jugendstil',
    teaser:
      'Eine Jugendstilvilla mit leuchtender Glasfassade über der Stadtmauer – der bewusste Kontrapunkt zum goldenen Stein.',
    paragraphs: [
      'Der Unternehmer Miguel de Lis ließ sich um 1905 dieses Stadthaus auf der Stadtmauer bauen. Zur Flussseite öffnet es sich mit einer großen Fassade aus Eisen und farbigem Glas – modern, leicht und farbenfroh in einer Stadt, die sonst ganz vom Sandstein lebt.',
      'Heute beherbergt die Villa das Museum für Art nouveau und Art déco mit Glaskunst, Schmuck, Porzellanfiguren, Möbeln und einer großen Puppensammlung. Selbst wer Museen meidet, sollte den Innenhof mit dem bunten Glasdach sehen.',
      'Architektonisch ist das Haus ein spannender Kommentar: Wo Plateresk und Barock den Stein zum Spitzengewebe machen, macht der Jugendstil das Licht selbst zum Ornament.',
    ],
    lookFor: [
      'Die Glasfassade von unten, vom Paseo am Fluss',
      'Das Glasdach über dem Lichthof',
    ],
  },
  {
    id: 'abendausklang',
    number: 12,
    day: 2,
    name: 'Abendausklang & Klangtipps',
    subtitle: 'Tuna, Orgel, Hornazo',
    lat: 40.96356,
    lng: -5.66486,
    walkMinutes: 10,
    walkFrom: 'zur Rúa Mayor & Plaza Mayor',
    stay: 'so lange Sie mögen',
    tags: ['musik', 'bildung'],
    illustration: 'tuna',
    teaser:
      'Zum Schluss: Musik in der Kirche oder auf der Straße, ein Glas Wein und die Spezialitäten der Region.',
    paragraphs: [
      'Mit etwas Glück begegnet Ihnen am Abend rund um die Plaza Mayor eine Tuna: Studentengruppen in schwarzen Umhängen mit bunten Bändern, die mit Gitarren, Bandurrien und Tamburin singen. Die Tradition reicht bis zu den fahrenden Studenten des Mittelalters zurück, die sich so ihr Studium mitfinanzierten.',
      'Wer es feierlicher mag, schaut nach Orgelkonzerten, Chorkonzerten oder musikalisch gestalteten Gottesdiensten in den Kathedralen, in der Clerecía oder in San Esteban – Programme hängen oft am Eingang aus.',
      'Kulinarisch gehören zwei Dinge dazu: der Hornazo, eine kräftige Teigpastete mit Wurst, Schinken und Ei, die traditionell zum Frühlingsfest „Lunes de Aguas“ gegessen wird, und der luftgetrocknete Schinken aus Guijuelo im Süden der Provinz (Jamón de Guijuelo, geschützte Ursprungsbezeichnung). Dazu passt ein Rotwein aus den Arribes oder der Sierra de Salamanca.',
    ],
    lookFor: [
      'Tuna-Gruppen unter den Arkaden (oft am Wochenende)',
      'Aushänge zu Orgel- und Kirchenkonzerten',
    ],
    tip: 'Zum Abschluss einmal über die beleuchtete Plaza Mayor schlendern – nun kennen Sie die Geschichten hinter den Medaillons.',
  },
];

export const DAY_INFO: Record<Day, { title: string; subtitle: string; intro: string }> = {
  1: {
    title: 'Tag 1',
    subtitle: 'Universität, Gelehrsamkeit & Musik',
    intro:
      'Der erste Tag führt durch den Altstadtkern – kurze Wege, große Namen: von der Plaza Mayor über das Muschelhaus zur ältesten Universität Spaniens und zu Francisco de Salinas.',
  },
  2: {
    title: 'Tag 2',
    subtitle: 'Kathedralen, Klöster, Gärten & Klangräume',
    intro:
      'Der zweite Tag weitet den Blick: zwei Kathedralen, ein Kloster der Völkerrechtler, ein Literaturgarten, die Römerbrücke und zum Schluss Musik und Genuss.',
  },
};

export const stationsForDay = (day: Day) => STATIONS.filter((s) => s.day === day);
export const TOTAL_STATIONS = STATIONS.length;
