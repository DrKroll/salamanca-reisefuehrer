// Eigenständig verfasste Exkurse (faktenbasiert, keine fremden Formulierungen oder geschützten Übersetzungen).
import type { IllustrationKey } from './stations';

export interface Excursion {
  id: string;
  title: string;
  kicker: string;
  illustration: IllustrationKey;
  highlight?: boolean;
  paragraphs: string[];
  takeaway: string;
  relatedStations: string[];
}

export const EXCURSIONS: Excursion[] = [
  {
    id: 'salinas-musik',
    title: 'Francisco de Salinas & die Musik des Goldenen Zeitalters',
    kicker: 'Exkurs 1 · Musik',
    illustration: 'orgel',
    highlight: true,
    paragraphs: [
      'Spaniens „Siglo de Oro“, das Goldene Zeitalter vom frühen 16. bis ins 17. Jahrhundert, war auch musikalisch golden: Komponisten wie Cristóbal de Morales, Tomás Luis de Victoria und der blinde Organist Antonio de Cabezón prägten die Kirchenmusik, Vihuela-Spieler wie Luis de Milán und Luis de Narváez schrieben kunstvolle Instrumentalstücke.',
      'Francisco de Salinas (1513–1590) gehört in diese Reihe – aber als Denker. Ab 1567 lehrte er an der Universität Salamanca Musik, die dort als mathematische Wissenschaft galt. Sein Lehrbuch „De musica libri septem“ (1577) verbindet antike Harmonielehre mit der Praxis seiner Zeit.',
      'Zentral ist das Stimmungsproblem: Zwölf reine Quinten übereinandergeschichtet ergeben nicht exakt sieben Oktaven. Jede Tasteninstrument-Stimmung muss daher irgendwo Kompromisse machen. Salinas beschreibt mitteltönige Lösungen, die die Terzen bevorzugen – deshalb klingt Renaissance-Musik auf historisch gestimmten Orgeln so süß und ruhig. Er erwägt sogar eine gleichmäßige Teilung der Oktave, wie sie heute Standard ist.',
      'Ebenso wertvoll: Um Versfüße und Rhythmen zu erklären, zitiert Salinas Anfänge spanischer Volkslieder und Romanzen mit Noten. Damit bewahrt er Melodien, die sonst nur mündlich überliefert und verloren gegangen wären.',
      'Sein Freund Fray Luis de León setzte ihm in der Ode „A Francisco de Salinas“ ein Denkmal. Das Gedicht beschreibt, wie die Musik des Freundes die Seele zur Besinnung bringt und sie zu einer höheren, kosmischen Harmonie emporführt, in der Klang, Zahl und Glaube eins werden. Lesen Sie das spanische Original vor Ort – es ist kurz, klangvoll und gemeinfrei.',
    ],
    takeaway: 'Salinas zeigt, wie eng Musik, Mathematik und Poesie in der Universität des 16. Jahrhunderts verbunden waren.',
    relatedStations: ['salinas', 'escuelas-mayores', 'kathedralen'],
  },
  {
    id: 'schule-salamanca',
    title: 'Die Schule von Salamanca (Völkerrecht & Wirtschaftsethik)',
    kicker: 'Exkurs 2 · Universität & Bildung',
    illustration: 'kreuzgang',
    paragraphs: [
      'Mit „Schule von Salamanca“ bezeichnet man eine Gruppe von Theologen und Juristen des 16. Jahrhunderts, meist Dominikaner und später Jesuiten, die die scholastische Philosophie auf brennende Fragen ihrer Gegenwart anwandten. Ihr Kopf war Francisco de Vitoria (um 1483–1546), Lehrstuhlinhaber für Theologie und Mitglied des Klosters San Esteban.',
      'Die Entdeckung und Eroberung Amerikas stellte die Frage: Welche Rechte haben die dortigen Völker? Vitoria argumentierte, dass sie als vernunftbegabte Menschen echte Herrschaft und Eigentum besitzen und nicht schon deshalb enteignet werden dürfen, weil sie nicht christlich sind. Daraus entwickelte er Grundsätze eines Rechts zwischen den Völkern, des „ius gentium“.',
      'Andere Mitglieder wie Domingo de Soto, Martín de Azpilcueta oder Tomás de Mercado untersuchten Geld, Preise und Handel. Sie fragten nach dem gerechten Preis, beobachteten, wie das Silber aus Amerika die Preise steigen ließ, und formulierten Einsichten, die heute als frühe Geldtheorie gelten.',
      'Auch wenn ihre Ideen die Kolonialpraxis nicht verhindert haben: Ihr Gedanke, dass Rechte allen Menschen zukommen, wirkt bis in die moderne Menschenrechtsdebatte nach.',
    ],
    takeaway: 'In den Hörsälen und Klöstern Salamancas wurde lange vor Grotius über Völkerrecht und Wirtschaftsethik nachgedacht.',
    relatedStations: ['escuelas-mayores', 'san-esteban'],
  },
  {
    id: 'sandstein-plateresk',
    title: 'Villamayor-Sandstein & Platereske Architektur',
    kicker: 'Exkurs 3 · Architektur',
    illustration: 'fassade',
    paragraphs: [
      'Dass Salamanca den Beinamen „die Goldene“ trägt, verdankt es einem Stein: dem Sandstein aus Villamayor, wenige Kilometer nördlich der Stadt. Frisch gebrochen ist er weich und gut zu schneiden, an der Luft härtet er aus. Eisenhaltige Bestandteile färben ihn mit den Jahren warm golden bis rötlich.',
      'Genau diese Eigenschaften machten eine besondere Ornamentkunst möglich. „Plateresk“ – von „platero“, Silberschmied – nennt man den spanischen Stil des frühen 16. Jahrhunderts, der Fassaden wie Goldschmiedearbeiten mit feinsten Reliefs überzieht: Wappen, Medaillons, Fabelwesen, Pflanzenranken und Grotesken.',
      'Stilgeschichtlich verbindet das Plateresk spätgotische Freude am Detail mit Motiven der italienischen Renaissance. Typisch ist, dass die Fassade wie ein riesiger Altaraufsatz komponiert ist, während der Baukörper dahinter oft schlicht bleibt.',
      'Die besten Beispiele finden Sie auf dem Rundgang: die Universitätsfassade, San Esteban und Portale der Neuen Kathedrale. Später folgte der Barock der Churriguera-Familie, sichtbar an der Plaza Mayor.',
    ],
    takeaway: 'Ohne den weichen, goldenen Villamayor-Stein gäbe es das Plateresk von Salamanca nicht.',
    relatedStations: ['escuelas-mayores', 'san-esteban', 'plaza-mayor'],
  },
  {
    id: 'universitaet-vitores',
    title: 'Die älteste Universität Spaniens & ihre Vítores',
    kicker: 'Exkurs 4 · Universität & Bildung',
    illustration: 'sterne',
    paragraphs: [
      'Gegründet 1218 durch Alfons IX. von León und 1254 von Alfons X. „dem Weisen“ mit Statuten ausgestattet, zählt Salamanca zu den ältesten Universitäten Europas, neben Bologna, Paris und Oxford. Ein päpstliches Privileg erkannte ihre Abschlüsse in der ganzen Christenheit an.',
      'Im 16. Jahrhundert studierten hier Tausende; Salamanca prägte Juristen, Theologen und Verwaltungsbeamte des spanischen Weltreichs. Professoren wie Fray Luis de León, Francisco de Vitoria oder Francisco de Salinas machten sie zu einem Zentrum der Gelehrsamkeit.',
      'Überall in der Altstadt sehen Sie rotbraune Schriftzüge an den Mauern: die Vítores. Nach bestandener Doktorprüfung malten die frischgebackenen Doktoren ihren Namen mit einem verschlungenen Siegeszeichen an eine Wand – der Überlieferung nach mit einer Mischung aus Stierblut, Öl und Ocker. Heute verwendet man Farbe, doch der Brauch lebt.',
      'Der Ruf „¡Víctor!“ war ursprünglich ein Jubel für den Sieger eines Wettbewerbs. Das Vítor-Zeichen selbst geht auf das antike Christusmonogramm und römische Siegessymbole zurück und ist bis heute ein Wahrzeichen der Stadt.',
    ],
    takeaway: 'Achten Sie auf die roten Vítores – jedes ist ein Stück Universitätsgeschichte an der Hauswand.',
    relatedStations: ['escuelas-mayores', 'escuelas-menores', 'kathedralen'],
  },
];
