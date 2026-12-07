/* Contenu du livre : 3 chapitres + exercices. Chaque page : titre, objectif, théorie, à retenir, question, figure. */
window.BOOK = [
{
id: 'c1', short: 'Gestion de la technologie', title: 'Chapitre 1 — Gestion de la technologie',
pages: [
{
t: "L'entreprise, point de départ",
g: "Comprendre ce que l'entreprise combine pour produire.",
th: [
"Une <b>entreprise</b> est une structure économique et sociale comprenant une ou plusieurs personnes et travaillant de manière organisée pour fournir des <b>biens</b> ou des <b>services</b> à des <b>clients</b>, dans un environnement concurrentiel (le marché) ou non concurrentiel (le monopole), dans le but de faire un <b>bénéfice</b>.",
"Pour produire, elle réunit des ressources : <b>argent</b>, <b>personnel / salariés</b>, <b>locaux et machines</b>, <b>matières premières et matériaux</b>.",
"Ces ressources sont transformées en un <b>produit</b>, qui prend la forme d'un <b>bien</b> (tangible) ou d'un <b>service</b> (intangible)."
],
k: "Entreprise = ressources (argent, personnel, locaux et machines, matières) → produit (bien ou service) → client, dans le but de faire un bénéfice.",
q: { q: "Un cabinet de conseil vend des missions d'audit. Son produit est…", o: ["un bien", "un service", "une matière première"], a: 1, e: "Une mission d'audit est intangible : c'est un service." },
v: { type: 'steps', layout: 'chain', items: [
 { t: 'Argent', d: "Le capital qui finance l'activité." },
 { t: 'Personnel', d: 'Les salariés qui réalisent le travail.' },
 { t: 'Locaux & machines', d: "L'outil de production." },
 { t: 'Matières', d: 'Matières premières et matériaux à transformer.' },
 { t: 'Produit', d: 'Les ressources combinées donnent le produit.', cls: 'hot' },
 { t: 'Biens ou services', d: 'Le produit est tangible (bien) ou intangible (service), vendu à des clients.', cls: 'st' }
]}
},
{
t: "Les fonctions de l'entreprise autour du client",
g: "Voir que toutes les fonctions convergent vers la satisfaction du client.",
th: [
"Toutes les fonctions de l'entreprise sont organisées <b>autour du client</b> :",
"<ul><li><b>Direction générale</b> : définit l'organisation et les objectifs, contrôle les résultats, pilote les fonctions transverses.</li><li><b>Qualité, sécurité, environnement</b> : politique de développement durable, satisfaction des clients, sécurité des salariés, maîtrise des impacts.</li><li><b>Production</b> : fabrication des produits aux bons coûts et à la qualité attendue.</li><li><b>Marketing</b> : études de marché, mode de distribution, packaging, prix de vente.</li><li><b>Commercial</b> : ventes, prise de commande, livraison aux clients.</li><li><b>Ressources humaines</b> : recrutement, formation, carrières.</li><li><b>Recherche</b> : nouveaux procédés et produits, amélioration de l'existant.</li><li><b>Achats</b> : meilleures conditions d'obtention des produits, matières et équipements.</li></ul>"
],
k: "Le client est au centre : chaque fonction (production, achats, RH, marketing…) contribue à le satisfaire.",
q: { q: "Quelle fonction négocie les meilleures conditions d'obtention des matières ?", o: ["Le commercial", "Les achats", "La production"], a: 1, e: "Les achats s'assurent des meilleures conditions d'obtention des produits, matières et équipements." },
v: { type: 'steps', layout: 'grid2', center: 'Le client', items: [
 { t: 'Direction générale', d: 'Organisation, objectifs, contrôle des résultats.' },
 { t: 'Qualité · sécurité · environnement', d: 'Développement durable, sécurité, impacts environnementaux.' },
 { t: 'Production', d: 'Fabriquer aux bons coûts, à la qualité attendue.' },
 { t: 'Marketing', d: 'Études de marché, distribution, packaging, prix.' },
 { t: 'Commercial', d: 'Ventes, prise de commande, livraison.' },
 { t: 'Ressources humaines', d: 'Recrutement, formation, carrières.' },
 { t: 'Recherche', d: 'Nouveaux procédés et produits.' },
 { t: 'Achats', d: "Conditions d'obtention des matières et équipements." }
]}
},
{
t: "Qu'est-ce qu'un processus ?",
g: "Définir un processus selon la norme ISO 9001.",
th: [
"Selon la norme <b>ISO 9001 : 2008</b>, un processus est un « <b>ensemble d'activités corrélées ou interactives qui transforme des éléments d'entrée en éléments de sortie</b> ».",
"Il est <b>déclenché par un évènement externe</b> et doit aboutir à un <b>résultat</b>, qui est sa raison d'être.",
"C'est un enchaînement d'activités réalisé à l'aide de <b>moyens</b> (personnel, équipement / matériel, informations, techniques et méthodes) qui concourt à la satisfaction des besoins et attentes des usagers.",
"C'est aussi l'ensemble des contributions que les facteurs de l'entreprise assurent pour <b>tenir la promesse faite aux clients</b>."
],
k: "Processus = activités qui transforment des entrées en sorties, déclenché par un évènement externe, pour obtenir un résultat.",
q: { q: "Qu'est-ce qui déclenche un processus ?", o: ["Un évènement externe", "La fin du processus précédent uniquement", "Le contrôle qualité"], a: 0, e: "Un processus est déclenché par un évènement qui lui est externe (une commande client par exemple)." },
v: { type: 'steps', layout: 'chain', items: [
 { t: "Sources d'entrée", d: "Processus amont : prestataires, clients, autres parties intéressées (internes ou externes)." },
 { t: "Éléments d'entrée", d: 'Matière, énergie, informations, sous forme de matériaux, ressources, exigences.' },
 { t: 'Activités', d: 'Entre un début et une fin, elles ajoutent de la valeur.', cls: 'hot' },
 { t: 'Éléments de sortie', d: 'Matière, énergie, informations : produit, service, décision.' },
 { t: 'Destinataires', d: 'Processus aval : clients internes ou externes, autres parties intéressées.' },
 { t: 'Points de contrôle', d: 'Maîtrise possible et points de contrôle pour surveiller et mesurer les performances (schéma AFNOR).', cls: 'st' }
]}
},
{
t: "Caractéristiques et processus d'affaires",
g: "Reconnaître un processus et un processus métier.",
th: [
"Chaque processus a : <b>un début et une fin</b> · des <b>éléments entrants mesurables</b> · une <b>valeur ajoutée</b> · des <b>éléments de sortie mesurables</b> et conformes à des critères d'acceptation.",
"Un <b>processus d'affaires</b> (processus métier, d'entreprise ou opérationnel, « business process ») a pour objectif d'<b>apporter un bénéfice à l'entreprise</b>. Ex. : octroi de crédit dans une banque, ouverture de ligne chez un opérateur télécom.",
"Un processus implique aussi : des <b>acteurs</b> (humains, organisations, systèmes logiciels), des <b>objets physiques</b> (équipement, matériaux, produits, documents papier) et des <b>objets informatifs</b> (documents et enregistrements électroniques). Son exécution conduit à un ou plusieurs <b>résultats</b>."
],
k: "4 caractéristiques : début et fin, entrées mesurables, valeur ajoutée, sorties mesurables et conformes.",
q: { q: "Lequel n'est PAS une caractéristique obligatoire d'un processus ?", o: ["Un début et une fin", "Une valeur ajoutée", "Un logiciel informatique"], a: 2, e: "Un système logiciel peut être un acteur, mais ce n'est pas une caractéristique obligatoire. Les 4 caractéristiques : début/fin, entrées mesurables, valeur ajoutée, sorties mesurables." },
v: { type: 'steps', layout: 'grid2', items: [
 { t: 'Un début et une fin', d: 'Le processus est borné.' },
 { t: 'Entrées mesurables', d: 'On sait quantifier ce qui entre.' },
 { t: 'Valeur ajoutée', d: 'La sortie vaut plus que les entrées.', cls: 'hot' },
 { t: 'Sorties mesurables et conformes', d: "Conformes à des critères d'acceptation." },
 { t: 'Acteurs', d: 'Humains, organisations, systèmes logiciels.', cls: 'st' },
 { t: 'Objets physiques', d: 'Équipement, matériaux, produits, documents papier.', cls: 'st' },
 { t: 'Objets informatifs', d: 'Documents et enregistrements électroniques.', cls: 'st' },
 { t: 'Résultats', d: "L'exécution conduit à un ou plusieurs résultats.", cls: 'st' }
]}
},
{
t: "Exemples de processus",
g: "Lire un processus comme une chaîne d'activités confiées à des services.",
th: [
"<b>Gestion des commandes</b> : proposition → entente → étude de crédit → fabrication → livraison → facturation → recouvrement. Services : ventes, production, finances, logistique.",
"<b>Développement d'un nouveau produit</b> : analyse des besoins → recherche → test de marché → conception du produit → test du produit → conception de l'équipement → début de la production. Services : marketing, R&amp;D / ingénierie, production.",
"<b>Mise en bouteille de l'huile d'olive</b> : A1 nettoyer les bouteilles → A2 remplir → A3 boucher → A4 étiqueter. Chaque activité a ses contrôles (pression d'air du souffleur, volume par contrôle visuel et maîtrise du risque de casse, étiquette, propreté, niveau) et ses ressources (souffleuse, huile, remplisseuse, bouchons, visseuse, étiquettes, opérateurs formés).",
"Entrées : la commande du client, ses exigences explicites (référentiels, réglementation, absence de risques) et implicites (délais courts, bon rapport qualité/prix, emballage attirant). Sortie : bouteilles conformes aux exigences et aux attentes du client."
],
k: "Un processus traverse plusieurs services : chaque activité a un responsable, des ressources et des contrôles.",
q: { q: "Dans la gestion des commandes, quelle activité vient juste avant la fabrication ?", o: ["La facturation", "L'étude de crédit", "Le recouvrement"], a: 1, e: "Proposition → entente → étude de crédit → fabrication → livraison → facturation → recouvrement." },
v: { type: 'tabs', tabs: [
 { name: 'Gestion des commandes', v: { type: 'steps', layout: 'chain', items: [
  { t: 'Proposition', d: 'Service des ventes.' }, { t: 'Entente', d: 'Service des ventes.' }, { t: 'Étude de crédit', d: 'Service des finances.' }, { t: 'Fabrication', d: 'Service de production.', cls: 'hot' }, { t: 'Livraison', d: 'Service logistique.' }, { t: 'Facturation', d: 'Service des finances.' }, { t: 'Recouvrement', d: 'Service des finances.' } ] } },
 { name: 'Nouveau produit', v: { type: 'steps', layout: 'chain', items: [
  { t: 'Analyse des besoins', d: 'Marketing.' }, { t: 'Recherche', d: 'R&D / ingénierie.' }, { t: 'Test de marché', d: 'Marketing.' }, { t: 'Conception du produit', d: 'R&D / ingénierie.' }, { t: 'Test du produit', d: 'R&D / ingénierie.' }, { t: "Conception de l'équipement", d: 'Production.' }, { t: 'Début de la production', d: 'Production.', cls: 'hot' } ] } },
 { name: "Huile d'olive", v: { type: 'steps', layout: 'chain', items: [
  { t: 'A1 Nettoyer', d: "Contrôler la pression de l'air du souffleur. Ressources : souffleuse, opérateur formé, fiche de suivi." }, { t: 'A2 Remplir', d: 'Contrôler le volume (contrôle visuel), maîtriser le risque de casse (CCP). Ressources : huile, remplisseuse, opérateur.' }, { t: 'A3 Boucher', d: 'Ressources : bouchons, visseuse.' }, { t: 'A4 Étiqueter', d: 'Contrôler le produit fini : étiquette, propreté, niveau. Ressources : étiquettes, étiqueteuse, opérateur.' }, { t: 'Résultat', d: 'Bouteilles conformes aux exigences et aux attentes du client.', cls: 'ok' } ] } }
]}
},
{
t: "Les trois familles de processus",
g: "Classer un processus : management, réalisation ou support.",
th: [
"Il existe <b>trois familles</b> de processus :",
"<ul><li><b>Processus de management (direction, pilotage)</b> : ils fixent les orientations, envoient des <b>directives</b> et reçoivent les <b>remontées d'informations</b>.</li><li><b>Processus de réalisation (opérationnels)</b> : ils produisent directement ce que le client achète.</li><li><b>Processus support (soutien)</b> : ils répondent aux <b>demandes en ressources</b> et assurent la <b>fourniture de ressources</b> aux autres processus.</li></ul>",
"Les trois macro-processus sont reliés entre eux et orientés vers le client."
],
k: "Management = piloter · Réalisation = produire pour le client · Support = fournir les ressources.",
q: { q: "La maintenance des machines est un processus…", o: ["de management", "de réalisation", "support"], a: 2, e: "La maintenance fournit une ressource (machines en état) aux processus de réalisation : c'est un processus support." },
v: { type: 'sort', prompt: 'Range chaque processus dans sa famille : touche un processus, puis une famille.', cats: ['Management (pilotage)', 'Réalisation', 'Support'], items: [
 ['Direction, responsabilités', 0], ['Amélioration continue', 0], ['Communication interne & externe', 0], ['Pilotage, suivi', 0],
 ['Méthodes', 1], ['Coupe', 1], ['Fabrication', 1], ['Finition & emballage', 1],
 ['Maintenance', 2], ['GRH', 2], ['Achat', 2], ['Logistique', 2], ['Contrôle qualité', 2]
]}
},
{
t: "Cartographier les processus",
g: "Lire une cartographie : des exigences clients à leur satisfaction.",
th: [
"La <b>cartographie des processus</b> représente l'ensemble des processus de l'organisme et leurs liens.",
"À gauche, les <b>exigences des clients et des autres parties intéressées</b> ; à droite, la <b>satisfaction des clients</b>. Entre les deux : les processus de <b>pilotage</b> en haut, de <b>réalisation</b> au centre, de <b>support</b> en bas.",
"Exemple industriel : pilotage (pilotage, suivi et amélioration) · réalisation (méthodes → coupe → fabrication → finition et emballage) · support (maintenance, GRH, achat, logistique, contrôle qualité).",
"Exemple d'un établissement d'enseignement : besoins des tutelles, personnels, industriels, partenaires, société civile → management (direction, communication, amélioration continue), réalisation (recherche, formation, prestations de services), support (RH, ressources matérielles et scientifiques, SI, hygiène et sécurité, administration et finances) → publications, diplômés, brevets, efficacité, environnement."
],
k: "Une cartographie se lit de gauche (exigences) à droite (satisfaction), avec pilotage en haut, réalisation au centre, support en bas.",
q: { q: "Où se trouvent les processus de réalisation dans une cartographie ?", o: ["En haut", "Au centre, entre exigences et satisfaction", "En bas"], a: 1, e: "Ils forment la chaîne centrale qui transforme les exigences en satisfaction." },
v: { type: 'carto' }
},
{
t: "Le système de production : logique 1",
g: "Distinguer activités de conception et activités opérationnelles.",
th: [
"Le fonctionnement du système de production peut suivre deux logiques.",
"<b>Logique 1 : activités de conception / activités opérationnelles</b>, avec un effet d'<b>interdépendance et de complémentarité</b>.",
"<b>Conception</b> : capacité de production, localisation des sites, logistique, les produits, les procédés.<br><b>Opérationnelles</b> : approvisionnement, gestion des stocks, maintenance, fabrication, contrôle, logistique.",
"Exemple de <b>chaîne de valeur</b> d'une imprimerie : activités de soutien (administration générale, GRH, infrastructure) au-dessus des activités principales (approvisionnement → fabrication → logistique → commercialisation → services), qui créent la <b>marge</b>."
],
k: "Conception = décider de ce qu'on produit et avec quoi · Opérationnel = le faire tous les jours. Les deux dépendent l'un de l'autre.",
q: { q: "La localisation des sites de production relève…", o: ["des activités de conception", "des activités opérationnelles"], a: 0, e: "Choisir où produire est une décision de conception, prise avant de produire." },
v: { type: 'tabs', tabs: [
 { name: 'Conception / opérationnel', v: { type: 'table', head: ['Activités de conception', 'Activités opérationnelles'], rows: [['Capacité de production', 'Approvisionnement'], ['Localisation des sites', 'Gestion des stocks'], ['Logistique', 'Maintenance'], ['Les produits', 'Fabrication'], ['Les procédés', 'Contrôle'], ['', 'Logistique']] } },
 { name: "Chaîne de valeur (imprimerie)", v: { type: 'steps', layout: 'col', items: [
  { t: 'Administration générale', d: 'Direction, comptabilité… (soutien)', cls: 'st' }, { t: 'Gestion des ressources humaines', d: 'Formation, gestion des compétences… (soutien)', cls: 'st' }, { t: 'Infrastructure', d: "Système d'information, contrôle qualité… (soutien)", cls: 'st' },
  { t: 'Approvisionnement → Fabrication → Logistique → Commercialisation → Services', d: 'Activités principales : encres et papier, prépresse / impression / finition, conditionnement et stockage, vente et marketing.' },
  { t: 'Marge', d: 'La valeur créée par la chaîne au-delà de ses coûts.', cls: 'hot' } ] } }
]}
},
{
t: "Le système de production : logique 2",
g: "Voir le système productif comme des fonctions en interaction avec l'environnement.",
th: [
"<b>Logique 2</b> : le système productif est un <b>ensemble de fonctions en interaction avec l'environnement</b>.",
"Dans l'environnement externe, le <b>marché</b> exprime des <b>exigences du client</b>. Dans l'environnement interne, l'entreprise y répond par son <b>procédé de production / technologie</b>, qui donne des <b>outputs</b>, puis la <b>vente et l'après-vente</b>.",
"Le procédé est soutenu par : planification · prévision · aménagement, manutention et circulation (<b>AMC</b>) · ordonnancement et suivi · maintenance · entretien.",
"Le but final : la <b>satisfaction du client</b>."
],
k: "Marché → exigences → procédé (soutenu par planification, AMC, maintenance…) → outputs → vente → satisfaction du client.",
q: { q: "Dans la logique 2, d'où partent les exigences ?", o: ["Du procédé de production", "Du marché (environnement externe)", "De la maintenance"], a: 1, e: "Le marché, dans l'environnement externe, exprime les exigences du client." },
v: { type: 'steps', layout: 'chain', items: [
 { t: 'Marché', d: 'Environnement externe.', cls: 'st' },
 { t: 'Exigences du client', d: 'Ce que le marché attend.' },
 { t: 'Procédé / technologie', d: 'Soutenu par planification, prévision, AMC, ordonnancement et suivi, maintenance, entretien.', cls: 'hot' },
 { t: 'Outputs', d: 'Les produits obtenus.' },
 { t: 'Vente & après-vente', d: 'La relation commerciale.' },
 { t: 'Satisfaction du client', d: 'Le but du système productif.', cls: 'ok' }
]}
},
{
t: "Le produit et sa typologie",
g: "Distinguer produit standard et produit sur commande.",
th: [
"Le <b>produit</b> est le support de plusieurs <b>fonctions techniques</b> destinées à satisfaire les attentes du client.",
"Tangible ou intangible, il se commercialise grâce aux fonctions techniques qu'il assure et qui se traduisent par un degré de satisfaction (esthétique, confort, sécurité, durée de vie…).",
"Avec l'évolution de l'optique marketing, la <b>marque</b> constitue elle aussi une fonction technique qui répond aux exigences de certains clients.",
"Tout bien ou service est soit un <b>produit standard</b>, soit un <b>produit sur commande</b>."
],
k: "Standard = produit avant la commande, pour le plus grand nombre (flow shop) · Sur commande = produit après la commande, pour un client précis (job shop).",
q: { q: "Un produit standard se caractérise par…", o: ["une forte flexibilité et des délais élevés", "une production avant la commande et des délais courts", "une demande discontinue"], a: 1, e: "Standard : production avant réception de la commande, délais courts, faible flexibilité, demande continue (flow shop)." },
v: { type: 'table', head: ['', 'Produits standards', 'Produits sur commande'], rows: [
 ['Marché', 'Homogènes, taille de marché très grande', 'Hétérogènes, taille de marché assez réduite'],
 ['Demande', 'Continue (flow shop)', 'Discontinue (job shop)'],
 ['Cible', 'La majorité de la clientèle', "Le besoin spécifique d'un client"],
 ['Production', 'Avant réception de la commande', 'Après / dès réception de la commande'],
 ['Flexibilité', 'Faible', 'Forte (sur le plan technologique)'],
 ['Délais', 'Courts', 'Élevés']
], steps: true }
},
{
t: "Le procédé de production",
g: "Comprendre pourquoi le choix du procédé fixe la capacité.",
th: [
"Le <b>procédé de production</b> est une suite optimale d'opérations techniques organisées et successives permettant d'obtenir un output industriel ou de service.",
"Le choix du procédé optimal est très important pour fixer et planifier la <b>capacité de production</b> : la quantité optimale à produire ou à servir au cours d'une période de référence (minute, heure, journée, mois…).",
"Exemple : la fabrication de <b>granulés en bois</b> (réception, criblage, séchage, broyage, granulation, refroidissement, stockage, chargement).",
"Exemple : trois procédés de fabrication de l'<b>huile d'olive</b>, qui donnent des sous-produits différents."
],
k: "Le procédé = la suite d'opérations. Il détermine la capacité de production sur une période.",
q: { q: "La capacité de production est…", o: ["le nombre de machines", "la quantité optimale à produire sur une période de référence", "le stock de produits finis"], a: 1, e: "C'est la quantité optimale à produire ou à servir sur une période (heure, jour, mois…)." },
v: { type: 'tabs', tabs: [
 { name: '(a) Pressage', v: { type: 'steps', layout: 'chain', items: [{ t: 'Olives', d: '' }, { t: 'Lavage', d: '' }, { t: 'Trituration', d: "Avec ajout d'eau." }, { t: 'Pressage', d: 'Donne moûts et grignon.' }, { t: 'Séparateur', d: 'Sépare les moûts.' }, { t: 'Huile + margines', d: 'Plus le grignon.', cls: 'ok' }] } },
 { name: '(b) Centrifugation 3 phases', v: { type: 'steps', layout: 'chain', items: [{ t: 'Olives', d: '' }, { t: 'Lavage', d: '' }, { t: 'Concassage / broyage', d: '' }, { t: 'Centrifugation horizontale', d: "Avec ajout d'eau : margines + huile, grignon." }, { t: 'Centrifugation verticale', d: "Sépare l'huile des margines." }, { t: 'Huile, margines, huile de grignon, grignon épuisé', d: 'Le grignon subit une transformation ultérieure.', cls: 'ok' }] } },
 { name: '(c) Centrifugation 2 phases', v: { type: 'steps', layout: 'chain', items: [{ t: 'Olives', d: '' }, { t: 'Lavage', d: '' }, { t: 'Concassage / broyage', d: '' }, { t: 'Centrifugation horizontale', d: "Sans ajout d'eau : huile + résidu semi-solide (alperujo)." }, { t: 'Transformation ultérieure', d: 'Du résidu semi-solide.' }, { t: 'Huile, huile de grignon, alperujo épuisé', d: '', cls: 'ok' }] } }
]}
},
{
t: "La gestion des opérations et de la production",
g: "Définir la production et la GOP.",
th: [
"La <b>production</b> regroupe les activités techniques qui permettent de passer de l'état initial (<b>input</b>) à l'état final (<b>output</b>) en ajoutant une valeur technique, par une transformation qui peut se faire de différentes manières :",
"<ul><li><b>Modifier les caractéristiques physiques</b> des ressources (entreprise industrielle). Ex. usine de meubles : bois, colle, vis, peintures → sciage, modelage, assemblage, peinture → chaise, table.</li><li><b>Modifier les caractéristiques spatiales et / ou temporelles</b> (entreprise de services ou de distribution). Ex. transport : un individu → moyen de transport → déplacé d'un point A à un point B.</li><li>Une <b>succession d'opérations</b> qui consomment des ressources et transforment les caractéristiques des matières (ex. gâteaux).</li></ul>",
"La <b>GOP</b> est la recherche d'une organisation efficace de la production des biens et services pour assurer l'<b>utilisation optimale des facteurs de production</b>. C'est un ensemble de règles techniques et de principes optimisés pour réaliser des économies de production et concevoir de nouveaux produits, programmes et méthodes, en maîtrisant les coûts, en toute sécurité."
],
k: "Produire = transformer un input en output en ajoutant de la valeur. La GOP organise cette transformation pour utiliser au mieux les facteurs de production.",
q: { q: "Une compagnie de bus transforme…", o: ["les caractéristiques physiques des ressources", "les caractéristiques spatiales / temporelles", "rien, c'est un service"], a: 1, e: "Le transport déplace des personnes d'un point A à un point B : transformation spatiale." },
v: { type: 'tabs', tabs: [
 { name: 'Physique (meubles)', v: { type: 'steps', layout: 'chain', items: [{ t: 'Input', d: 'Bois, colle, vis, peintures.' }, { t: 'Transformation', d: 'Sciage, modelage, assemblage, peinture…', cls: 'hot' }, { t: 'Output', d: 'Chaise, table…', cls: 'ok' }] } },
 { name: 'Spatiale (transport)', v: { type: 'steps', layout: 'chain', items: [{ t: 'Input', d: 'Un individu.' }, { t: 'Transformation', d: 'Moyen de transport.', cls: 'hot' }, { t: 'Output', d: "Déplacement d'un point A à un point B.", cls: 'ok' }] } }
]}
},
{
t: "Objectifs et moyens de la GOP",
g: "Retenir les 5 objectifs et les 4 moyens.",
th: [
"La GOP a <b>5 objectifs fondamentaux</b> :",
"<ul><li><b>Quantité</b> : produire des biens en quantités suffisantes.</li><li><b>Qualité</b> : fournir la qualité promise au client.</li><li><b>Délais</b> : respecter les dates de livraison.</li><li><b>Lieux</b> : réceptionner, transformer et livrer les objets dans les lieux requis.</li><li><b>Coûts</b> : l'objectif le plus difficile à atteindre.</li></ul>",
"Elle dispose de <b>4 types de moyens</b> : le <b>facteur humain</b> · les <b>matières</b> · le <b>capital</b> (technique, ressources financières) · l'<b>organisation</b> (mettre en place les structures qui permettent de coopérer : ordonner les ressources, répartir les tâches, attribuer les responsabilités)."
],
k: "5 objectifs : quantité, qualité, délais, lieux, coûts (le plus difficile). 4 moyens : humain, matières, capital, organisation.",
q: { q: "Quel objectif de la GOP est présenté comme le plus difficile à atteindre ?", o: ["La qualité", "Les délais", "Les coûts"], a: 2, e: "Le cours le présente explicitement comme l'objectif le plus difficile à atteindre." },
v: { type: 'steps', layout: 'grid3', items: [
 { t: 'Quantité', d: 'Produire en quantités suffisantes.' }, { t: 'Qualité', d: 'La qualité promise au client.' }, { t: 'Délais', d: 'Respecter les dates de livraison.' }, { t: 'Lieux', d: 'Réceptionner, transformer, livrer aux bons endroits.' }, { t: 'Coûts', d: "L'objectif le plus difficile à atteindre.", cls: 'hot' },
 { t: 'Facteur humain', d: 'Moyen 1.', cls: 'st' }, { t: 'Matières', d: 'Moyen 2.', cls: 'st' }, { t: 'Capital', d: 'Moyen 3 : technique, ressources financières.', cls: 'st' }, { t: 'Organisation', d: 'Moyen 4 : ordonner les ressources, répartir les tâches, attribuer les responsabilités.', cls: 'st' }
]}
},
{
t: "Les fonctions de la production",
g: "Distinguer services opérationnels et services fonctionnels.",
th: [
"La fonction de production est assurée par des <b>services opérationnels</b> (le flux vertical de l'entreprise) et des <b>services fonctionnels</b> (le support, transversal).",
"<b>1. Services opérationnels</b> : activités liées directement à la fabrication et à l'expédition.<ul><li><b>Fabrication</b> : obtenir les quantités demandées, dans les meilleurs délais, avec la qualité exigée.</li><li><b>Expédition</b> : préparer les commandes (pesage, comptage, mise à jour du stock, conditionnement) et les charger.</li><li><b>Assistance des opérations</b> : manutention et entretien (pièces de rechange, réglage des machines, entretiens préventifs).</li></ul>",
"<b>2. Services fonctionnels</b> : rôle de support.<ul><li><b>Approvisionnement</b> : MP, MC, pièces de rechange, équipements, emballages dans les quantités requises.</li><li><b>Études</b> (bureau d'études) : R&amp;D, découvrir un procédé ou un concept et en faire un prototype.</li><li><b>Méthodes</b> : le moyen de réaliser le produit avec une allocation optimale des ressources.</li><li><b>Ordonnancement</b> : quand lancer ? pourquoi ? où ? en combien de temps ?</li><li><b>Contrôle qualité</b> : un rôle d'assistance, non coercitif.</li></ul>"
],
k: "Opérationnel = fabriquer, expédier, assister. Fonctionnel = approvisionner, étudier, définir les méthodes, ordonnancer, contrôler.",
q: { q: "Le bureau des méthodes cherche…", o: ["à découvrir un nouveau concept", "le moyen de réaliser le produit avec une allocation optimale des ressources", "à fixer le prix de vente"], a: 1, e: "Les études font la R&D ; les méthodes définissent comment fabriquer au mieux." },
v: { type: 'sort', prompt: 'Opérationnel ou fonctionnel ? Touche un service puis une catégorie.', cats: ['Services opérationnels', 'Services fonctionnels'], items: [
 ['Fabrication', 0], ['Expédition', 0], ['Assistance des opérations', 0], ['Approvisionnement', 1], ['Études (R&D)', 1], ['Méthodes', 1], ['Ordonnancement', 1], ['Contrôle qualité', 1]
]}
},
{
t: "Logistique de l'atelier : AMC",
g: "Définir l'aménagement, la manutention et la circulation.",
th: [
"Les fonctions <b>AMC</b> sont les principales fonctions de la logistique d'atelier :",
"<ul><li><b>Aménagement</b> : disposition technique optimale des services, des sites, de l'équipement dans l'espace disponible, et même des locaux et des enseignes.</li><li><b>Manutention</b> : étudie les moyens de manipuler, entreposer et transporter (déplacement automatique, mécanique ou manuel) de la façon la plus adéquate les matières, les produits ou les personnes.</li><li><b>Circulation</b> : étudie les circuits des personnes, des matières et des flux de produits pour les raccourcir et éliminer les mouvements inutiles et les temps improductifs.</li></ul>"
],
k: "AMC = Aménagement (où placer) · Manutention (comment déplacer) · Circulation (quels circuits, sans détours).",
q: { q: "Raccourcir les circuits et éliminer les mouvements inutiles, c'est…", o: ["l'aménagement", "la manutention", "la circulation"], a: 2, e: "La circulation étudie les circuits pour les raccourcir et supprimer les temps improductifs." },
v: { type: 'steps', layout: 'grid3', items: [
 { t: 'Aménagement', d: "Disposer au mieux services, sites, équipements dans l'espace disponible." },
 { t: 'Manutention', d: 'Manipuler, entreposer, transporter : automatique, mécanique ou manuel.' },
 { t: 'Circulation', d: 'Raccourcir les circuits, supprimer mouvements inutiles et temps improductifs.', cls: 'hot' }
]}
},
{
t: "Les trois modes de production",
g: "Reconnaître production en série, par lots et à l'unité.",
th: [
"<b>1. En série / en masse / continue</b> : grande quantité d'un produit de consommation courante, standardisé ; stocks importants de produits finis. Ex. stylos à bille par dizaines de milliers. La production continue transforme la MP en PF sans rupture de temps ni de lieu (processus impossible à arrêter : pétrole, chimie, gaz).",
"<b>2. Par lots / mixte / discontinue</b> : petites séries diversifiées ; nombre de PF limité tout en satisfaisant une demande diversifiée. Ex. composants d'Airbus fabriqués dans toute l'Europe, assemblage final en France (moins d'une dizaine d'A380 en même temps). On produit les composants importants pour le stock, puis on différencie selon le client (ex. cuisines installées).",
"<b>3. À l'unité / par projet / à la commande</b> : un produit ou service unique à la demande du client ; pas ou très peu de stock ; main-d'œuvre très qualifiée ; l'entreprise peut produire des encours pour réduire les délais. Produits très volumineux et coûteux ou très personnalisés : construction navale, artisanat, luxe, site internet, film…"
],
k: "Série = gros volumes standard, stocks de PF · Lots = petites séries diversifiées · Unité = produit unique à la commande, quasi sans stock.",
q: { q: "Un chantier naval qui construit un paquebot sur mesure produit…", o: ["en série", "par lots", "à l'unité / par projet"], a: 2, e: "Produit unique, volumineux, coûteux, fabriqué à la commande : production à l'unité." },
v: { type: 'tabs', tabs: [
 { name: 'En série', v: { type: 'steps', layout: 'col', items: [{ t: 'Volume', d: 'Grande série de produits identiques et standardisés.' }, { t: 'Stocks', d: 'Stocks importants de produits finis.' }, { t: 'Exemples', d: 'Stylos à bille ; production continue : pétrole, chimie, gaz.', cls: 'st' }] } },
 { name: 'Par lots', v: { type: 'steps', layout: 'col', items: [{ t: 'Volume', d: 'Petites séries diversifiées.' }, { t: 'Logique', d: 'Composants pour le stock, différenciation selon le client.' }, { t: 'Exemples', d: 'Airbus A380, cuisines installées.', cls: 'st' }] } },
 { name: "À l'unité", v: { type: 'steps', layout: 'col', items: [{ t: 'Volume', d: 'Un produit ou service unique, à la demande.' }, { t: 'Stocks', d: 'Pas ou très peu ; encours possibles pour réduire les délais.' }, { t: 'Exemples', d: 'Construction navale, artisanat, luxe, site internet, film.', cls: 'st' }] } }
]}
},
{
t: "Modes de production et AMC",
g: "Associer chaque mode de production à son aménagement.",
th: [
"Chaque mode de production entraîne un aménagement, une manutention et une circulation différents :",
"<ul><li><b>En série</b> → <b>aménagement produit</b> : postes placés en ligne, les uns à la suite des autres ; manutention par chaînes et convoyeurs ; circulation du personnel très faible.</li><li><b>Par lots</b> → <b>aménagement processus</b> : équipements similaires regroupés ; manutention très importante ; circulation importante du personnel et du produit.</li><li><b>À l'unité</b> → <b>aménagement stationnaire</b> : les personnes et les matériaux se déplacent vers le produit ; manutention peu importante ; circulation importante du personnel.</li></ul>"
],
k: "Série = en ligne · Lots = par type de machine · Unité = le produit reste fixe, tout vient à lui.",
q: { q: "Dans l'aménagement stationnaire…", o: ["les postes sont en ligne", "les machines similaires sont regroupées", "les personnes et matériaux se déplacent vers le produit"], a: 2, e: "C'est le cas de la production à l'unité (ex. un navire en construction)." },
v: { type: 'table', head: ['', 'En série', 'Par lots', "À l'unité"], rows: [
 ['Aménagement', 'Produit : postes en ligne', 'Processus : équipements similaires regroupés', 'Stationnaire : tout vient au produit'],
 ['Manutention', 'Chaînes, convoyeurs', 'Très importante', 'Peu importante'],
 ['Circulation', 'Très faible (personnel)', 'Importante (personnel et produit)', 'Importante (personnel)']
], steps: true }
},
{
t: "Vocabulaire : de l'idée au produit",
g: "Maîtriser les documents de conception.",
th: [
"<b>Cahier des charges</b> : formalise les besoins des clients ; indique les fonctions que le produit doit remplir (avant sa conception) et la performance associée.",
"<b>Prototype</b> : premier exemplaire / modèle d'un produit ; sa réalisation est une phase de la conception.",
"<b>Maquette</b> : représentation à échelle réduite d'un ouvrage.",
"<b>Nomenclature</b> : décomposition d'un produit en sous-ensembles, pièces élémentaires et MP, avec le nombre d'unités de chaque constituant pour une unité de produit fini.",
"<b>Gamme de fabrication</b> : document du bureau des méthodes qui donne la liste logique des opérations, les matières et leurs quantités, les machines et outillages, les temps standards de préparation, de réglage et d'opération."
],
k: "Nomenclature = DE QUOI est fait le produit · Gamme = COMMENT on le fabrique.",
q: { q: "Le document qui indique la liste des opérations, machines et temps standards est…", o: ["la nomenclature", "la gamme de fabrication", "le cahier des charges"], a: 1, e: "La gamme (bureau des méthodes) décrit comment fabriquer ; la nomenclature décrit la composition." },
v: { type: 'steps', layout: 'col', items: [
 { t: 'Cahier des charges', d: 'Les besoins du client et les fonctions attendues.' },
 { t: 'Maquette', d: 'Représentation à échelle réduite.' },
 { t: 'Prototype', d: 'Premier exemplaire du produit.' },
 { t: 'Nomenclature', d: 'De quoi le produit est composé, et en quelle quantité.', cls: 'hot' },
 { t: 'Gamme de fabrication', d: "Comment le fabriquer : opérations, machines, temps standards.", cls: 'st' }
]}
},
{
t: "Vocabulaire : piloter la fabrication",
g: "Maîtriser les termes de l'ordonnancement.",
th: [
"<b>Ordonnancement</b> : définir l'ordre de passage des lots ou des commandes sur les postes de travail d'un atelier.",
"<b>Jalonnement</b> : calculer les dates de début ou de fin d'une activité en retranchant ou en ajoutant à la date visée les durées prévues des opérations.",
"<b>Lancement</b> : émission d'un ordre de fabrication, en cohérence avec l'ordonnancement, après s'être assuré que matières, composants et outillages sont disponibles.",
"<b>Bon de travail</b> : remis à l'opérateur ; indique le travail, la machine, l'outillage, le temps alloué, la date prévue ; sert aussi à enregistrer les temps passés (comptabilité analytique).",
"<b>Ordre de fabrication</b> : instruction de produire une quantité donnée d'un article dans un délai fixé.",
"<b>Plan de production</b> : engagement de production à moyen terme qui fixe les quantités à produire dans les grandes lignes.",
"<b>Poste de charge</b> : ensemble de machines ou d'opérateurs équivalents pour les travaux à effectuer.",
"<b>Productivité / efficience</b> : optimisation des ressources pour un résultat ; rapport entre les résultats obtenus et les ressources utilisées."
],
k: "Plan de production (moyen terme) → ordonnancement (ordre de passage) → lancement de l'OF → bon de travail à l'opérateur.",
q: { q: "Calculer une date de début en retranchant les durées des opérations à la date visée, c'est…", o: ["le lancement", "le jalonnement", "l'ordonnancement"], a: 1, e: "Le jalonnement place les opérations dans le temps à partir d'une date visée." },
v: { type: 'steps', layout: 'col', items: [
 { t: 'Plan de production', d: 'Moyen terme : quantités à produire dans les grandes lignes.' },
 { t: 'Ordonnancement', d: "Ordre de passage des lots sur les postes ; jalonnement des dates." },
 { t: 'Lancement', d: "Émission de l'ordre de fabrication, si matières et outillages sont disponibles.", cls: 'hot' },
 { t: 'Ordre de fabrication', d: 'Produire une quantité donnée dans un délai fixé.' },
 { t: 'Bon de travail', d: "Remis à l'opérateur ; enregistre aussi les temps passés.", cls: 'st' }
]}
},
{
t: "La logistique",
g: "Définir la logistique : cible, objet, objectif.",
th: [
"1. La logistique regroupe les activités (y compris de service) réalisées par une entreprise <b>durant le transfert d'un produit du site de production jusqu'au site de consommation</b>.",
"2. C'est le processus de <b>planification, d'exécution et de contrôle</b> des procédures de transport et de stockage des biens et services, et des informations associées, du point d'origine au point de consommation, pour répondre aux besoins du client.",
"3. C'est une discipline de <b>pilotage des flux</b> dans les meilleures conditions de coûts et de délais pour satisfaire le client.",
"Elle recouvre la planification, l'exécution et la maîtrise des mouvements et de la mise en place des personnes et des biens, et des activités de soutien, pour contribuer à un objectif au sein d'un système."
],
k: "Cible : entreprise, fournisseur, production, distribution · Objet : les flux · Objectif : coûts et délais.",
q: { q: "Quel est l'objet de la logistique ?", o: ["Les flux", "Les clients", "Les machines"], a: 0, e: "Cible : entreprise / fournisseur / production / distribution ; objet : flux ; objectif : coûts et délais." },
v: { type: 'steps', layout: 'grid3', items: [
 { t: 'Cible', d: 'Entreprise, fournisseur, production, distribution.' },
 { t: 'Objet', d: 'Les flux.', cls: 'hot' },
 { t: 'Objectif', d: 'Coûts et délais.', cls: 'st' }
]}
},
{
t: "Flux physique et flux d'information",
g: "Distinguer les flux de la chaîne logistique.",
th: [
"Le <b>flux physique</b> est le mouvement des marchandises transportées et transformées, des matières premières aux produits finis en passant par les produits semi-finis. Il justifie l'organisation d'un réseau logistique : les sites, les moyens de transport qui les relient et les espaces de stockage. Il résulte des activités de manutention et de transformation. C'est généralement <b>le plus lent des flux</b>.",
"Le <b>flux d'information</b> est l'ensemble des échanges de données entre les acteurs de la chaîne : d'abord les informations commerciales (commandes, options désirées, fréquence de livraison), mais aussi techniques (paramètres du produit, gammes opératoires, capacités de production et de transport, niveaux de stock).",
"Les flux sont pilotés par des plans : <b>plan industriel et commercial</b>, plan d'approvisionnements, plan de production, planification des livraisons."
],
k: "Flux physique : descend des fournisseurs aux clients, c'est le plus lent. Flux d'information : circule dans les deux sens.",
q: { q: "Quel flux est généralement considéré comme le plus lent ?", o: ["Le flux d'information", "Le flux physique", "Le flux financier"], a: 1, e: "Le flux physique (transport, stockage, transformation) est le plus lent." },
v: { type: 'flux' }
},
{
t: "La chaîne logistique",
g: "Voir la chaîne logistique comme un réseau d'organisations.",
th: [
"La <b>chaîne logistique</b> est un réseau d'organisations connectées et interdépendantes qui coopèrent pour <b>contrôler, gérer et améliorer les flux physiques et d'information</b>, des fournisseurs jusqu'aux clients finaux.",
"Elle relie fournisseurs → usines → entrepôts → clients, à travers la gestion de production, des approvisionnements, de la production, des stocks, la distribution et les ventes.",
"Le flux physique va vers le client ; la <b>logistique de retour</b> et le <b>flux d'informations</b> remontent vers les fournisseurs."
],
k: "Chaîne logistique = fournisseurs, usines, entrepôts et clients qui coopèrent sur les flux physiques et d'information.",
q: { q: "La logistique de retour circule…", o: ["des fournisseurs vers les clients", "des clients vers les fournisseurs"], a: 1, e: "Elle remonte la chaîne, en sens inverse du flux physique." },
v: { type: 'steps', layout: 'chain', items: [
 { t: 'Fournisseurs', d: 'Gestion de production chez le fournisseur.' }, { t: 'Gestion des appros', d: '' }, { t: 'Usines', d: 'Gestion de production.' }, { t: 'Entrepôts', d: 'Gestion des stocks.' }, { t: 'Distribution', d: '' }, { t: 'Clients', d: 'Ventes.', cls: 'ok' },
 { t: 'Retour', d: "Logistique de retour et flux d'informations remontent vers les fournisseurs.", cls: 'st' }
]}
},
{
t: "Maximiser la valeur dans la chaîne",
g: "Comprendre pourquoi le service devient le 4e axe de performance.",
th: [
"Les entreprises se sont longtemps focalisées sur le triptyque <b>coût, qualité, délai</b> : créer de la valeur en augmentant la qualité et en diminuant les coûts et les délais.",
"Aujourd'hui, être performant sur ces trois aspects est <b>nécessaire mais non suffisant</b> : le <b>service</b> devient un quatrième axe de performance.",
"<ul><li><b>Qualité</b> : satisfaire les besoins, fitness for use, intégrité des processus, minimum d'écart, élimination des gaspillages, amélioration continue.</li><li><b>Service</b> : support client, service produit, support produit, flexibilité face aux besoins clients et aux changements du marché.</li><li><b>Coût</b> : conception et ingénierie, conversion, assurance qualité, distribution, administration, stock, matières.</li><li><b>Délai</b> : délai d'arrivée sur le marché, réponse aux forces du marché, délais, matières, stock.</li></ul>"
],
k: "Valeur = (qualité + service) ÷ (coût + délai). Le service est le 4e axe, en plus du triptyque coût-qualité-délai.",
q: { q: "Pour augmenter la valeur, on cherche à…", o: ["augmenter coûts et délais", "augmenter qualité et service, réduire coûts et délais", "réduire la qualité pour baisser les coûts"], a: 1, e: "Qualité et service au numérateur, coût et délai au dénominateur." },
v: { type: 'valeur' }
}
]
},
{
id: 'c2', short: 'Approche OPT', title: 'Chapitre 2 — Approche OPT',
pages: [
{
t: "OPT : gérer l'atelier par ses contraintes",
g: "Savoir ce que ce chapitre doit vous permettre de faire.",
th: [
"L'objectif est de connaître et de comprendre la méthode de <b>gestion et d'ordonnancement d'un atelier par les contraintes</b>.",
"À l'issue de la leçon, vous devez être capable : <ul><li>de <b>définir une machine goulot</b> ;</li><li>d'identifier et d'appliquer les <b>principales règles</b> de la gestion par les contraintes ;</li><li>de comprendre les fonctionnalités d'un <b>logiciel de type OPT</b>.</li></ul>",
"Plan : les fondamentaux du système OPT · ressources goulot / non goulot · les règles de base · la relation entre MRP et OPT."
],
k: "OPT = gérer la production à partir de ses contraintes : les goulots.",
q: { q: "OPT signifie…", o: ["Optimized Production Technology", "Operational Planning Tool", "Order Processing Technique"], a: 0, e: "OPT = Optimized Production Technology, technologie de production optimisée." },
v: { type: 'steps', layout: 'col', items: [
 { t: 'Les fondamentaux', d: "Ce qu'est OPT et son objectif." }, { t: 'Goulot / non goulot', d: 'Définir et trouver la contrainte.', cls: 'hot' }, { t: 'Les 9 règles de base', d: 'Piloter le flux à partir du goulot.' }, { t: 'MRP et OPT', d: 'Pourquoi OPT complète MRP.', cls: 'st' }
]}
},
{
t: "Les fondamentaux du système OPT",
g: "Comprendre pourquoi tout saturer n'est pas efficace.",
th: [
"<b>OPT</b> (Optimized Production Technology) est une approche de <b>gestion des flux de production</b>.",
"Une unité de production dont tous les postes sont occupés en permanence à leur capacité maximale <b>n'est pas nécessairement efficace</b> globalement.",
"Le but : faire passer un <b>flux tendu maximum</b> à travers toute la chaîne, <b>sans créer de stocks supplémentaires</b>.",
"L'objectif unique d'OPT est la <b>recherche permanente du profit</b> par l'amélioration continue de la productivité. Il ne s'agit pas seulement de produire plus avec moins, mais aussi de <b>réguler les flux selon la demande</b> des clients.",
"Point fondamental : OPT établit un <b>lien cohérent entre les mécanismes financiers et ceux de la production</b>, par le biais d'indicateurs."
],
k: "Tous les postes à 100 % ≠ usine efficace. OPT cherche le flux maximum sans stocks inutiles, réglé sur la demande.",
q: { q: "Selon OPT, une usine où tous les postes tournent à 100 %…", o: ["est forcément efficace", "n'est pas nécessairement efficace", "n'a jamais de stocks"], a: 1, e: "Saturer les non-goulots crée des stocks sans augmenter la production vendue." },
v: { type: 'steps', layout: 'col', items: [
 { t: 'Gestion des flux', d: 'OPT pilote le flux de production.' }, { t: 'Flux tendu maximum', d: 'Le plus grand flux possible…', cls: 'st' }, { t: '… sans stocks supplémentaires', d: 'Pas de production qui attend.', cls: 'hot' }, { t: 'Profit', d: "L'objectif unique, via la productivité." }, { t: 'Finance ↔ production', d: 'Relier les deux par des indicateurs.', cls: 'ok' }
]}
},
{
t: "Définition et principe",
g: "Comprendre le rôle central du goulot.",
th: [
"La méthode OPT est essentiellement basée sur l'<b>identification et l'élimination des goulots d'étranglement</b>, source de stocks inutiles (<b>mudas</b>) dans la chaîne.",
"Dans une chaîne, les machines et ateliers n'ont <b>pas la même capacité horaire</b> : vitesse et rendement varient d'un poste à l'autre. Les ressources à faible capacité freinent le rendement journalier : si on ne les prend pas en compte dans la planification, elles génèrent des <b>stocks qui ne cessent de croître</b>.",
"Les goulots diminuent la taille du flux et augmentent les stocks intermédiaires. Il faut donc <b>dimensionner les volumes de flux à partir de la capacité des goulots</b>."
],
k: "On dimensionne le flux sur la capacité du goulot ; sinon les stocks s'accumulent devant lui.",
q: { q: "Selon OPT, le volume de flux se dimensionne à partir…", o: ["du poste le plus rapide", "de la capacité des goulots", "de la moyenne des capacités"], a: 1, e: "Le goulot limite le flux : c'est lui qui fixe le rythme." },
v: { type: 'goulotDemand', fixed: 200, posts: [200, 180, 50, 150], intro: "Ici la matière arrive au rythme de 200 p/h : regarde où le stock s'accumule." }
},
{
t: "Avantages : le maillon le plus faible",
g: "Voir pourquoi le goulot conditionne tout le système.",
th: [
"OPT permet un meilleur <b>équilibrage des flux</b> sur toute la chaîne logistique. Les goulots sont des postes critiques à suivre attentivement.",
"La capacité limitée d'un goulot conditionne la taille du flux qui traverse toute la chaîne. <b>Un retard sur un goulot se répercute directement</b> sur le délai de fabrication ou de livraison.",
"Le niveau de sortie des produits finis est déterminé par l'atelier dont la capacité est la plus faible : « <b>la résistance d'une chaîne est déterminée par son maillon le plus faible</b> ».",
"<b>MRP</b> positionne les dates de lancement des OF et laisse aux ateliers le soin de l'ordonnancement. <b>OPT</b> va plus loin : il ordonnance la production en traitant différemment goulots et non-goulots."
],
k: "La sortie de la chaîne = la capacité de son maillon le plus faible. OPT ordonnance en distinguant goulots et non-goulots.",
q: { q: "Qu'est-ce qu'OPT fait de plus que MRP ?", o: ["Il calcule les besoins nets", "Il ordonnance en traitant différemment goulots et non-goulots", "Il gère la paie"], a: 1, e: "MRP fixe les dates de lancement ; OPT ordonnance l'atelier selon les goulots." },
v: { type: 'steps', layout: 'chain', items: [
 { t: 'Poste 1', d: '200 p/h' }, { t: 'Poste 2', d: '180 p/h' }, { t: 'Poste 3', d: '50 p/h : le maillon le plus faible.', cls: 'hot' }, { t: 'Poste 4', d: '150 p/h' }, { t: 'Sortie', d: 'La chaîne ne sort que 50 p/h.', cls: 'ok' }
]}
},
{
t: "Goulot et non-goulot",
g: "Définir un goulot par rapport au besoin client.",
th: [
"OPT ne fait pas de différence a priori entre les ressources (matière, main-d'œuvre, machines…). Ce qui compte, c'est la distinction entre :",
"<ul><li>les <b>ressources goulots</b> (goulets), dont la <b>capacité est inférieure ou égale à la demande</b> ;</li><li>les <b>ressources non goulots</b>, qui ont un <b>surplus de capacité</b>.</li></ul>",
"<b>Goulot</b> : une ressource de production dont la capacité ne permet pas de répondre aux besoins.",
"Le même poste peut donc être ou non un goulot : <b>tout dépend du besoin client</b>. Change le besoin ci-contre."
],
k: "Goulot : capacité ≤ demande. Non-goulot : capacité > demande. C'est relatif au besoin client.",
q: { q: "Avec des postes à 200, 180, 50 et 150 p/h et un besoin de 170 p/h, combien y a-t-il de goulots ?", o: ["1", "2", "3"], a: 1, e: "Poste 3 (50) et poste 4 (150) ont une capacité ≤ 170 : deux goulots." },
v: { type: 'goulotDemand', posts: [200, 180, 50, 150], demands: [50, 100, 170, 200] }
},
{
t: "Trouver le goulot : par les encours",
g: "Repérer le goulot par l'accumulation de stock.",
th: [
"Deux approches permettent de déterminer un goulot. La première : <b>par les encours</b>.",
"Exemple : besoin client = 200 p/h, postes à 200, 180, 50 et 150 p/h.",
"Le poste 2 (180) ne suit pas le poste 1 (200) : <b>20 pièces</b> s'accumulent devant lui chaque heure. Le poste 3 (50) ne suit pas le poste 2 (180) : <b>130 pièces</b> s'accumulent devant lui chaque heure.",
"Le plus gros stock en attente signale le goulot : ici le <b>poste 3</b>. Le poste 4 ne reçoit que 50 p/h : pas de stock devant lui."
],
k: "Stock important = goulot potentiel : le plus gros encours se forme juste devant le goulot.",
q: { q: "Devant quel poste se forme le stock de 130 pièces par heure ?", o: ["Poste 2", "Poste 3", "Poste 4"], a: 1, e: "Le poste 2 livre 180 p/h au poste 3, qui n'en traite que 50 : 130 s'accumulent." },
v: { type: 'goulotDemand', fixed: 200, posts: [200, 180, 50, 150], anim: true }
},
{
t: "Trouver le goulot : par les retards",
g: "Raisonner à partir des produits livrés en retard.",
th: [
"Seconde approche : <b>par les retards de pièces</b>.",
"Quatre produits : <b>P1</b> (E5, E6, E7) et <b>P4</b> (E4, E6, E7) sont toujours <b>en retard</b> ; <b>P2</b> (E1, E2, E4) et <b>P3</b> (E3, E6) sont <b>à l'heure</b>.",
"Raisonnement : E6 et E7 sont communes à P1 et P4. Mais E6 est aussi utilisée par P3, jamais en retard. E7 est <b>uniquement</b> commune à P1 et P4.",
"Conclusion : <b>le goulot est E7</b>."
],
k: "On cherche la ressource commune à tous les produits en retard, et à aucun produit livré à l'heure.",
q: { q: "Pourquoi E6 n'est-elle pas le goulot ?", o: ["Elle n'est utilisée par aucun produit", "Elle sert aussi à P3, qui est livré à l'heure", "Elle est trop rapide"], a: 1, e: "Si E6 était le goulot, P3 serait aussi en retard." },
v: { type: 'retards' }
},
{
t: "Les 9 règles de base",
g: "Avoir la vue d'ensemble avant le détail.",
th: [
"La mise en œuvre d'OPT repose sur <b>9 principes de base</b> visant la maîtrise des postes goulots et l'amélioration permanente de la productivité de l'usine.",
"Les pages suivantes détaillent chaque règle avec une simulation."
],
k: "9 règles, une seule idée : tout se règle sur le goulot.",
q: { q: "Les 9 règles d'OPT visent d'abord…", o: ["la saturation de toutes les machines", "la maîtrise des postes goulots", "la suppression du MRP"], a: 1, e: "Elles visent la maîtrise des goulots et l'amélioration de la productivité." },
v: { type: 'steps', layout: 'col', items: [
 { t: '1. Équilibrer les flux, pas les capacités', d: '' }, { t: "2. L'utilisation d'un non-goulot dépend d'autres contraintes", d: '' }, { t: "3. Utilisation ≠ capacité maximale", d: '' }, { t: '4. Une heure perdue sur un goulot = une heure perdue pour tout le système', d: '', cls: 'hot' }, { t: "5. Une heure gagnée sur un non-goulot n'est qu'un leurre", d: '' }, { t: '6. Les goulots fixent le débit de sortie et les stocks', d: '', cls: 'hot' }, { t: '7. Lot de transfert ≠ lot de production', d: '' }, { t: '8. Des lots variables, pas fixes', d: '' }, { t: '9. Des priorités tenant compte de toutes les contraintes', d: '' }
]}
},
{
t: "Règle 1 : équilibrer les flux, pas les capacités",
g: "Comprendre pourquoi l'équilibre des capacités est fragile.",
th: [
"Ligne : poste 1 (100 p/h) → postes 2.1 et 2.2 (50 p/h chacun) → poste 3 (100 p/h). Les capacités sont <b>parfaitement équilibrées</b> : 100 p/h à chaque étape, sur une journée de 8 h.",
"Que se passe-t-il si <b>le poste 3 tombe en panne 1 h</b> ? Ou si <b>le poste 2.2 ne produit que 70 %</b> de sa capacité ? Teste les deux cas ci-contre.",
"<b>Règle n° 1 : équilibrer le flux de produits et non la capacité de l'usine.</b> Accepter des ressources inemployées : il est plus productif de ne pas utiliser une ressource que de produire des pièces qu'on n'est pas sûr d'utiliser ou de vendre.",
"Solutions : <b>utiliser les ressources telles qu'elles sont</b> ; <b>adapter le flux à la demande</b> par la polyvalence, les horaires… et synchroniser la production avec la demande du marché → réduction des délais et des stocks."
],
k: "Des capacités « équilibrées » ne résistent à aucun aléa. On équilibre le flux sur la demande et on accepte des ressources inemployées.",
q: { q: "Si le poste 2.2 tourne à 70 %, la cadence moyenne de la ligne devient…", o: ["100 p/h", "85 p/h", "70 p/h"], a: 1, e: "50 + 35 = 85 p/h au poste 2 : la ligne ne sort plus que 85 p/h, et 15 p/h s'accumulent devant le poste 2." },
v: { type: 'regle1' }
},
{
t: "Règle 2 : un non-goulot est limité par les autres",
g: "Comprendre pourquoi un non-goulot ne peut pas tourner à fond.",
th: [
"<b>Règle n° 2 : le niveau d'utilisation d'un non-goulot n'est pas déterminé par son propre potentiel, mais par d'autres contraintes du système.</b>",
"Exemple : le poste A (100 p/h) alimente le poste B (120 p/h). A produit 100 p/h : B ne peut traiter que ce qu'il reçoit, <b>100 p/h</b>, même s'il pourrait en faire 120.",
"B est donc utilisé à 100 ÷ 120 ≈ <b>83 %</b>. Le faire tourner davantage est impossible (pas de matière) ou inutile."
],
k: "Un non-goulot travaille au rythme que lui impose le système, pas à sa capacité.",
q: { q: "Le poste B (120 p/h) reçoit 100 p/h du poste A. Son taux d'utilisation est d'environ…", o: ["100 %", "83 %", "120 %"], a: 1, e: "100 ÷ 120 = 0,83 : B est utilisé à environ 83 %." },
v: { type: 'regle2' }
},
{
t: "Règle 3 : utilisation ≠ capacité",
g: "Voir ce que coûte la saturation des ressources.",
th: [
"<b>Règle n° 3 : il ne faut pas confondre le taux d'utilisation d'une ressource avec sa capacité maximale.</b>",
"Ligne : A (200 p/h) → B (120) → C (100) → D (150). Si l'on <b>sature toutes les ressources pendant 1 heure</b> :",
"A produit 200 pièces, mais B n'en traite que 120 : <b>80 pièces</b> restent en stock devant B. B livre 120 à C, qui n'en traite que 100 : <b>20 pièces</b> en stock devant C. D reçoit 100 pièces : la production est limitée à <b>100 p/h</b>.",
"Saturer A et B n'a rien rapporté : seulement <b>100 pièces de stock</b> en plus."
],
k: "Faire tourner une machine à fond n'est utile que si sa production peut être absorbée en aval.",
q: { q: "Après 1 h de saturation, combien de pièces sortent de la ligne A-B-C-D ?", o: ["200", "120", "100"], a: 2, e: "C (100 p/h) est le goulot : 100 pièces sortent, 100 restent en stock (80 + 20)." },
v: { type: 'regle34', mode: 3 }
},
{
t: "Règle 4 : une heure perdue sur le goulot",
g: "Mesurer l'impact d'un arrêt du goulot.",
th: [
"<b>Règle n° 4 : une heure perdue sur un goulot est une heure perdue pour tout le système.</b>",
"Même ligne A (200) → B (120) → C (100) → D (150). Il y a une <b>rupture d'approvisionnement</b> du goulot C : il ne produit que <b>90 pièces</b> au lieu de 100.",
"D ne reçoit que 90 pièces : la sortie tombe à <b>90</b>. Les 10 pièces perdues ne seront <b>jamais rattrapées</b>, car C n'a aucune capacité de réserve.",
"Une heure perdue sur un non-goulot, au contraire, se rattrape grâce à son surplus de capacité."
],
k: "Le goulot n'a pas de marge : chaque minute perdue chez lui est perdue pour toute l'usine.",
q: { q: "Le goulot produit 90 pièces au lieu de 100 suite à une rupture. La ligne sort…", o: ["100 pièces, D rattrape", "90 pièces", "150 pièces"], a: 1, e: "D ne peut pas traiter ce qu'il ne reçoit pas : la sortie tombe à 90." },
v: { type: 'regle34', mode: 4 }
},
{
t: "Règle 5 : une heure gagnée sur un non-goulot est un leurre",
g: "Savoir où porter les efforts d'amélioration (SMED).",
th: [
"<b>Règle n° 5 : une heure gagnée sur un non-goulot n'est qu'un leurre.</b>",
"Journée de 8 h, avec des temps de réglage : A 200 p/h (réglage 1 h), B 120 p/h (réglage 2 h), C 100 p/h (réglage 1 h), D 150 p/h (réglage 1 h).",
"1. Sans rien changer : A 1 400, B 720, C 700, D 700 → <b>700 pièces</b> (stocks : 680 devant B, 20 devant C).",
"2. On gagne <b>1 h de réglage sur B</b> (SMED) : B produit 840… mais C reste à 700 → toujours <b>700 pièces</b>. Seul le stock grossit (560 devant B, 140 devant C).",
"3. On gagne <b>0,5 h sur le goulot C</b> : C produit 750 → <b>750 pièces</b>. C'est là que l'effort paie.",
"Active les améliorations ci-contre."
],
k: "Améliorer un non-goulot ne fait qu'augmenter les stocks. Les efforts (SMED, maintenance…) se portent sur le goulot.",
q: { q: "On gagne 1 h de réglage sur un poste non goulot. La production de la ligne…", o: ["augmente d'une heure de production", "ne change pas", "baisse"], a: 1, e: "Le goulot fixe toujours le débit : seuls les stocks en amont augmentent." },
v: { type: 'regle5' }
},
{
t: "Règle 6 : les goulots fixent le débit et les stocks",
g: "Relier goulot, débit de sortie et niveaux de stock.",
th: [
"<b>Règle n° 6 : les goulots déterminent à la fois le débit de sortie et les niveaux de stocks.</b>",
"Image de l'entonnoir : A et B ont une capacité de 120 p/h, C seulement 80 p/h. Ce qui arrive au-delà de 80 p/h s'accumule : la <b>production est limitée à 80 p/h</b> et les stocks se forment en amont du goulot.",
"Conséquence : le flux d'entrée (le lancement de la matière) doit être <b>réglé sur la cadence du goulot</b>, pas sur celle des premiers postes."
],
k: "Débit de sortie = capacité du goulot. Ce qu'on lance au-delà devient du stock.",
q: { q: "Postes à 120, 120 et 80 p/h. Le débit de sortie est…", o: ["120 p/h", "106 p/h", "80 p/h"], a: 2, e: "Le goulot (80 p/h) fixe le débit ; le reste devient du stock." },
v: { type: 'regle6' }
},
{
t: "Règle 7 : lot de transfert ≠ lot de production",
g: "Comprendre le chevauchement des opérations.",
th: [
"<b>Règle n° 7 : souvent, le lot de transfert ne doit pas être égal au lot de production.</b>",
"Ligne : A (210 p/h) → B (140) → C (70) → D (140), lot de production = <b>140 pièces</b>.",
"1. Lot de transfert = 140 : chaque poste attend le lot entier. A 40 min, B 1 h, C 2 h, D 1 h, en séquence : <b>4 h 40</b>.",
"2. Lot de transfert = 35 : dès que 35 pièces sont prêtes, elles passent au poste suivant ; les postes travaillent <b>en même temps</b> (chevauchement). Le lot sort en <b>2 h 40</b> : <b>2 h de gain</b>.",
"Les temps de réglage, en rouge sur la diapo, ne sont pas chiffrés : ils ne sont pas pris en compte ici. Change la taille du lot de transfert ci-contre."
],
k: "Transférer par petits lots fait chevaucher les postes et réduit fortement le délai, sans changer le lot de production.",
q: { q: "Avec un lot de transfert de 35 au lieu de 140, le délai passe de 4 h 40 à…", o: ["3 h 40", "2 h 40", "1 h 10"], a: 1, e: "Les postes se chevauchent : 2 h 40, soit 2 h de gain." },
v: { type: 'regle7' }
},
{
t: "Règle 8 : des lots variables",
g: "Adapter la taille des lots au poste.",
th: [
"<b>Règle n° 8 : les lots de fabrication doivent être variables et non fixes.</b>",
"La taille du lot de production peut varier le long du cycle de production et à chaque lancement.",
"<ul><li>Sur un <b>poste goulot</b>, il faut <b>augmenter</b> la taille des lots pour augmenter le débit (moins de réglages, donc plus de temps productif).</li><li>Sur un <b>non-goulot</b>, il faut <b>réduire</b> la taille des lots pour minimiser les stocks.</li></ul>",
"Il faut calculer la taille du lot pour chaque opération de la gamme, selon les contraintes de capacité et de priorité, à chaque lancement.",
"Ce principe est une <b>critique de MRP</b>, où la taille des lots est fixe."
],
k: "Goulot : grands lots (moins de réglages). Non-goulot : petits lots (moins de stock). MRP, lui, fixe les lots.",
q: { q: "Sur un poste goulot, la taille des lots de production doit être…", o: ["augmentée", "réduite", "identique partout"], a: 0, e: "De grands lots réduisent le nombre de réglages sur le goulot et augmentent le débit." },
v: { type: 'steps', layout: 'grid2', items: [
 { t: 'Poste goulot', d: 'Lots plus grands → moins de réglages → plus de débit.', cls: 'hot' }, { t: 'Poste non goulot', d: 'Lots plus petits → moins de stocks.', cls: 'ok' }, { t: 'À chaque lancement', d: 'Lot recalculé pour chaque opération selon capacité et priorité.' }, { t: 'Critique de MRP', d: 'MRP utilise des tailles de lots fixes.', cls: 'st' }
]}
},
{
t: "Règle 9 : des priorités réalistes",
g: "Établir un programme qui tient compte des contraintes.",
th: [
"<b>Règle n° 9 : les priorités de fabrication doivent être établies en tenant compte de toutes les contraintes du système.</b>",
"Les <b>délais fermes ne peuvent pas être fixés à l'avance</b> : il faut les déterminer à partir de la planification des ressources, qui tient compte de ces contraintes.",
"Pour établir un programme réaliste, il faut examiner un grand nombre de paramètres, et plus particulièrement les <b>postes goulots</b>."
],
k: "Les délais se déduisent de la planification des goulots, ils ne se fixent pas à l'avance.",
q: { q: "Selon la règle 9, les délais fermes…", o: ["se fixent à l'avance", "se déterminent à partir de la planification des ressources", "n'existent pas"], a: 1, e: "On les déduit de la planification, qui tient compte des contraintes, surtout des goulots." },
v: { type: 'steps', layout: 'chain', items: [
 { t: 'Contraintes du système', d: 'Capacités, goulots, aléas.' }, { t: 'Planification des ressources', d: 'Charger le goulot en premier.', cls: 'hot' }, { t: 'Priorités', d: 'Ordre de passage réaliste.' }, { t: 'Délais fermes', d: 'Déduits, pas fixés à l\'avance.', cls: 'ok' }
]}
},
{
t: "Mise en œuvre d'OPT",
g: "Savoir quelles actions mener sur un goulot.",
th: [
"OPT s'appuie sur l'identification et la maîtrise des postes goulots, qui doivent être <b>chargés à 100 %</b> de leur capacité. L'objectif est d'améliorer la productivité de ces postes.",
"Actions à entreprendre pour les postes goulots :",
"<ul><li>Réduire le taux de rebuts décelés après le goulot : instituer un <b>contrôle rigoureux avant le poste goulot</b>.</li><li>Supprimer les <b>temps morts dus aux pauses</b>.</li><li>Réduire les <b>temps de préparation</b>.</li><li>Améliorer la qualité de fabrication du goulot : des <b>agents qualifiés</b>.</li><li>Éliminer les pannes : une <b>maintenance préventive</b>.</li><li>Fournir les matières nécessaires : un <b>stock en amont</b> du goulot.</li></ul>"
],
k: "Le goulot doit tourner à 100 % : contrôle avant lui, pas de pause, réglages courts, agents qualifiés, maintenance préventive, stock tampon en amont.",
q: { q: "Pourquoi place-t-on le contrôle qualité AVANT le poste goulot ?", o: ["Pour ne pas gaspiller du temps goulot sur des pièces défectueuses", "Pour ralentir le goulot", "Parce que c'est moins cher"], a: 0, e: "Chaque pièce rebutée après le goulot a consommé du temps goulot, qui est perdu pour tout le système." },
v: { type: 'steps', layout: 'grid2', items: [
 { t: 'Contrôle avant le goulot', d: 'Ne pas gaspiller de temps goulot sur des rebuts.' }, { t: 'Pas de temps morts', d: 'Supprimer les arrêts dus aux pauses.' }, { t: 'Préparation réduite', d: 'Réglages courts (SMED).' }, { t: 'Agents qualifiés', d: 'Meilleure qualité au goulot.' }, { t: 'Maintenance préventive', d: 'Éliminer les pannes.' }, { t: 'Stock en amont', d: 'Le goulot ne doit jamais manquer de matière.', cls: 'hot' }
]}
},
{
t: "Relation entre MRP et OPT",
g: "Situer OPT par rapport à MRP.",
th: [
"<b>MRP se suffit à lui-même</b>, alors qu'<b>OPT ne peut être mis en œuvre sans l'associer à MRP</b>.",
"Avantages d'OPT par rapport à MRP :",
"<ul><li>Les délais d'obtention calculés par MRP sont <b>simulés</b> par OPT : ses résultats sont plus réalistes, car MRP utilise des <b>paramètres moyens</b> qui rendent les délais moins fiables et plus longs.</li><li>MRP fait périodiquement des simulations grossières à <b>moyen terme</b> pour passer du PIC au PDP. OPT simule en permanence pour planifier, lancer et gérer les ateliers à <b>très court terme</b>.</li><li>Les plannings d'atelier d'OPT sont réalistes et suivis de près. Ceux de MRP sont moins fiables, car ils n'intègrent pas continuellement les aléas de l'atelier.</li></ul>"
],
k: "MRP calcule les besoins (moyen terme, paramètres moyens). OPT s'appuie sur MRP et ordonnance l'atelier en temps réel, à très court terme.",
q: { q: "Laquelle est vraie ?", o: ["OPT se suffit à lui-même", "OPT ne peut être mis en œuvre sans MRP", "MRP ne peut fonctionner sans OPT"], a: 1, e: "MRP se suffit à lui-même ; OPT s'appuie sur lui." },
v: { type: 'table', head: ['', 'MRP', 'OPT'], rows: [
 ['Autonomie', 'Se suffit à lui-même', 'Doit être associé à MRP'],
 ['Délais', 'Calculés avec des paramètres moyens', 'Simulés, plus réalistes'],
 ['Horizon', 'Moyen terme (du PIC au PDP)', 'Très court terme, en permanence'],
 ['Plannings', 'Moins fiables, aléas peu intégrés', "Réalistes, suivis par l'atelier"],
 ['Lots', 'Fixes', 'Variables (règle 8)']
], steps: true }
},
{
t: "Exercice du cours : 5 opérations",
g: "Calculer capacités, production et heures de travail.",
th: [
"Une ligne de 5 machines (M1 à M5), <b>16 h de travail par jour</b>, 30 minutes de transfert entre machines. Temps de fabrication d'une pièce (en heures) : OP1 0,02 · OP2 0,04 · OP3 0,025 · OP4 0,05 · OP5 0,025.",
"<b>1. Capacité par jour</b> = 16 h ÷ temps unitaire : 800 · 400 · 640 · <b>320</b> · 640 pièces. Le goulot est <b>OP4</b> (320 pièces).",
"<b>2. Production par jour</b> : toute la ligne s'aligne sur le goulot, soit <b>320 pièces</b> pour chaque opération.",
"<b>Heures de production</b> = 320 × temps unitaire : 6,4 h · 12,8 h · 8 h · <b>16 h</b> · 8 h, soit des taux d'occupation de 40 %, 80 %, 50 %, 100 %, 50 %.",
"Modifie les temps ci-contre pour voir le goulot changer."
],
k: "Capacité = horaire ÷ temps unitaire. Production = capacité du goulot pour tous. Occupation = production × temps ÷ horaire.",
q: { q: "Combien d'heures OP2 travaille-t-elle par jour ?", o: ["16 h", "12,8 h", "6,4 h"], a: 1, e: "320 pièces × 0,04 h = 12,8 h, soit 80 % d'occupation." },
v: { type: 'exoCours' }
},
{
t: "TD 1 — Exercice 1 : non-conformités",
g: "Tenir compte des rebuts pour trouver le goulot et dimensionner les lancements.",
th: [
"Ligne M1 → M4. Temps unitaire (h) : 0,01 · 0,02 · 0,04 · 0,01. Horaire / jour : 8 · 8 · <b>2×8</b> · 8. Non-conformité : 10 % · 5 % · 10 % · 15 %. Chevauchement possible.",
"<b>1.</b> Capacité = horaire ÷ temps : 800 · 400 · 400 · 800 pièces. Pièces <b>conformes</b> = capacité × (1 − taux NC) : 720 · 380 · 360 · 680. À ce stade, M3 paraît le goulot (360).",
"<b>2. En régime permanent</b>, on suit le flux : M1 envoie 720 bonnes pièces, M2 en traite 400 et en rend <b>380</b> bonnes. M3 ne peut donc traiter que 380 pièces (et non 400) → 342 bonnes. M4 en traite 342 → <b>290 pièces conformes par jour</b>. La vraie contrainte de la ligne est <b>M2</b>.",
"<b>3. Pour 200 pièces conformes</b>, on remonte la ligne en divisant par (1 − NC) et en arrondissant au-dessus : M4 236 · M3 263 · M2 277 · M1 <b>308</b>.",
"<b>Gantt</b> (lots de transfert de 10 pièces, début à 8 h) : voir ci-contre. M3 finit à 18 h 52 ; M4, qui ne travaille que de 8 h à 16 h, termine <b>le lendemain à 8 h 40</b>."
],
k: "Avec des rebuts, on raisonne en pièces conformes et on remonte la ligne : quantité à lancer = quantité voulue ÷ (1 − taux NC), arrondie au-dessus.",
q: { q: "Combien de pièces faut-il lancer sur M1 pour obtenir 200 pièces conformes en fin de ligne ?", o: ["200", "236", "308"], a: 2, e: "200/0,85 → 236 ; /0,9 → 263 ; /0,95 → 277 ; /0,9 → 308 (arrondis au-dessus)." },
v: { type: 'td1' }
},
{
t: "TD 1 — Exercice 2 : nomenclature et goulot",
g: "Appliquer la règle 6 avec une nomenclature.",
th: [
"Nomenclature : <b>A = 1 B + 2 C</b> ; B est fait à partir de D (1), C à partir de E (1). Gamme : C → dressage 15 (MOCN1) puis usinage des flancs 42 (MOCN2) ; B → fraisage 33 (MOCN2) ; A → montage 22 (machine d'assemblage). Demande : 1 500 A par semaine. Capacités en minutes : MOCN1 3 000 · MOCN2 3 400 · assemblage 2 850. Les aléas ne dépassent jamais 1 h par machine.",
"<b>Hypothèse</b> : les temps unitaires (Tu) sont en <b>secondes</b>. C'est la seule lecture cohérente avec une demande de 1 500 pièces par semaine.",
"<b>1. Temps pour une pièce A</b> : MOCN1 = 2 × 15 = 30 s · MOCN2 = 2 × 42 + 33 = <b>117 s</b> · assemblage = 22 s. Le goulot est <b>MOCN2</b>.",
"<b>2. Règle 6</b> : le goulot fixe le débit. 3 400 min ÷ 1,95 min = <b>1 743 pièces A</b> par semaine au maximum.",
"<b>3. Commandes</b> : D = 1 par A → 1 743 ; E = 1 par C et 2 C par A → <b>3 486</b>.",
"<b>4. Occupation</b> avec 1 743 A : MOCN1 29 % · MOCN2 ≈ 100 % · assemblage 22 %.",
"<b>5. Aléas</b> : placer un <b>stock tampon d'1 h de travail du goulot</b> devant MOCN2 (60 ÷ 1,95 ≈ 31 jeux de pièces : 31 B et 62 C), pour qu'un aléa en amont n'arrête jamais le goulot. S'y ajoutent la maintenance préventive et le contrôle avant le goulot."
],
k: "Ramener chaque machine au temps nécessaire pour UN produit fini, multiplier par les coefficients de la nomenclature, puis appliquer la règle 6.",
q: { q: "Quel est le temps MOCN2 pour une pièce A ?", o: ["42 s", "75 s", "117 s"], a: 2, e: "2 C × 42 s + 1 B × 33 s = 117 s." },
v: { type: 'td2' }
}
]
},
{
id: 'c3', short: 'Méthode MRP', title: 'Chapitre 3 — Méthode MRP',
pages: [
{
t: "La méthode MRP",
g: "Définir MRP et savoir quand l'utiliser.",
th: [
"La méthode <b>MRP</b> (Material Requirement Planning) est une méthode de <b>planification des besoins en composants</b>.",
"Elle est basée sur la <b>nomenclature</b> des produits.",
"Bien qu'utilisable pour des cas plus simples, elle est particulièrement adaptée aux entreprises qui fabriquent des <b>produits constitués de nombreux composants</b> : industrie automobile, industries d'assemblage…",
"Plan du chapitre : catégories MRP · fonctions MRP · système d'information du MRP · évolution du MRP · exemple et exercice."
],
k: "MRP = planifier les besoins en composants à partir de la nomenclature.",
q: { q: "Sur quoi la méthode MRP est-elle basée ?", o: ["Sur la nomenclature des produits", "Sur les goulots", "Sur les prix de vente"], a: 0, e: "La nomenclature permet de passer du besoin en produits finis au besoin en composants." },
v: { type: 'steps', layout: 'chain', items: [
 { t: 'Produits finis à livrer', d: 'Ce que veulent les clients.' }, { t: 'Nomenclature', d: 'De quoi est fait chaque produit.', cls: 'hot' }, { t: 'Besoins en composants', d: 'Quoi acheter ou fabriquer…' }, { t: '… et quand', d: 'En tenant compte des délais.', cls: 'ok' }
]}
},
{
t: "Besoins indépendants et dépendants",
g: "Distinguer ce qui vient du client et ce qui se calcule.",
th: [
"MRP répartit les besoins de l'entreprise en <b>deux catégories</b> :",
"<b>Les besoins indépendants</b> : les besoins <b>externes</b>, émis par la clientèle : commandes fermes de produits finis, prévisions des ventes estimées par le service commercial.",
"<b>Les besoins dépendants</b> : les besoins <b>internes</b> en matières et composants nécessaires à la fabrication des produits finis (références finales). Ils sont <b>calculés sur la base de la nomenclature</b>."
],
k: "Indépendant = vient du marché (on le prévoit). Dépendant = découle d'un autre besoin (on le calcule).",
q: { q: "Le besoin en roues pour fabriquer des vélos est un besoin…", o: ["indépendant", "dépendant"], a: 1, e: "Il se calcule à partir du nombre de vélos et de la nomenclature : il est dépendant." },
v: { type: 'sort', prompt: 'Indépendant ou dépendant ? Touche un besoin puis une catégorie.', cats: ['Besoins indépendants', 'Besoins dépendants'], items: [
 ['Commande ferme de 50 vélos', 0], ['Prévision de ventes du trimestre', 0], ['Pièces de rechange vendues au client', 0], ['100 roues pour les vélos', 1], ['200 écrous de fixation', 1], ['Cadres à assembler', 1]
]}
},
{
t: "Les fonctions du MRP",
g: "Connaître les 4 rôles du MRP.",
th: [
"<b>1. Calcul des besoins nets</b> en matières ou composants à fabriquer ou à acheter : à partir du <b>PDP</b> (programme directeur de production) et de la nomenclature, il calcule les <b>besoins bruts</b>, puis les <b>besoins nets</b> en tenant compte des stocks et des encours.",
"<b>2. Calcul des besoins en capacité</b> : associé aux gammes d'opération, il calcule les charges de main-d'œuvre et de moyens de production pour satisfaire le PDP dans les délais.",
"<b>3. Planification à long terme</b> : à partir des données commerciales (prévisions, commandes) et techniques (gammes, postes de charge), il simule puis équilibre charges et capacités.",
"<b>4. Système d'information</b> : il gère automatiquement les lancements d'ordres de fabrication ou de commande et pilote la production des références finales."
],
k: "MRP : besoins nets · besoins en capacité · planification à long terme · lancement automatique des ordres.",
q: { q: "Pour passer des besoins bruts aux besoins nets, MRP tient compte…", o: ["des prix", "des stocks et des encours", "des goulots"], a: 1, e: "Besoin net = besoin brut − ce qui est déjà disponible (stock, réceptions prévues)." },
v: { type: 'steps', layout: 'chain', items: [
 { t: 'PDP', d: 'Les besoins bruts en produits finis.' }, { t: 'Nomenclature', d: 'Explosion en composants : besoins bruts des composants.' }, { t: 'Stocks et encours', d: 'Ce qui est déjà disponible.' }, { t: 'Besoins nets', d: 'Ce qu\'il reste à fabriquer ou acheter.', cls: 'hot' }, { t: 'Gammes', d: 'Calcul des charges en capacité.', cls: 'st' }, { t: 'Ordres', d: 'Lancement automatique des OF et commandes.', cls: 'ok' }
]}
},
{
t: "Le système d'information du MRP",
g: "Identifier les données d'entrée et les sorties du MRP.",
th: [
"Données de base utilisées par le MRP :",
"<ul><li><b>Prévisions de ventes</b> : besoins futurs des clients, enrichis par le service commercial.</li><li><b>Commandes fermes</b> : confirmées par les clients.</li><li><b>Fichier des références</b> : toutes les références utilisées pour fabriquer ou assembler les références finales.</li><li><b>État des stocks</b> en temps réel sur toute la chaîne.</li><li><b>PDP</b> : les besoins bruts en produits finis.</li><li><b>Fichier des nomenclatures</b> : l'arborescence des articles.</li></ul>",
"Ces données servent au <b>calcul des besoins nets</b>, au <b>calcul des charges</b> et au <b>lancement des ordres</b> (demande d'achat, ordre de fabrication, ordre d'approvisionnement…)."
],
k: "Entrées : prévisions, commandes, références, stocks, PDP, nomenclatures. Sorties : besoins nets, charges, ordres.",
q: { q: "Quelle donnée présente les besoins bruts en produits finis ?", o: ["Le fichier des références", "Le PDP", "L'état des stocks"], a: 1, e: "Le programme directeur de production (PDP) donne les besoins bruts en produits finis." },
v: { type: 'steps', layout: 'grid3', items: [
 { t: 'Prévisions de ventes', d: 'Entrée.', cls: 'st' }, { t: 'Commandes fermes', d: 'Entrée.', cls: 'st' }, { t: 'Fichier des références', d: 'Entrée.', cls: 'st' }, { t: 'État des stocks', d: 'Entrée, en temps réel.', cls: 'st' }, { t: 'PDP', d: 'Entrée : besoins bruts en produits finis.', cls: 'st' }, { t: 'Nomenclatures', d: 'Entrée : arborescence des articles.', cls: 'st' },
 { t: 'Calcul des besoins nets', d: 'Sortie.', cls: 'hot' }, { t: 'Calcul des charges', d: 'Sortie.', cls: 'hot' }, { t: 'Lancement des ordres', d: "Sortie : demandes d'achat, OF, ordres d'approvisionnement.", cls: 'hot' }
]}
},
{
t: "Des données fiables, sinon rien",
g: "Savoir ce qui conditionne la qualité des résultats du MRP.",
th: [
"Pour optimiser la production avec le MRP, son système d'information doit être <b>régulièrement enrichi et mis à jour</b> :",
"<ul><li>Les <b>prévisions</b> de ventes ou de la demande doivent être <b>fiables</b>.</li><li>La gestion des <b>nomenclatures</b> doit être <b>rigoureuse</b> : composants et coefficients (quantité de chaque composant dans l'article composé) tenus à jour.</li><li>La tenue des <b>stocks</b> doit être <b>stricte</b> : qualité et quantités contrôlées par des inventaires.</li><li>Les <b>gammes</b> d'opérations doivent être <b>justes</b> et actualisées selon les changements technologiques.</li><li>Les <b>fiches articles</b> doivent être justes et ajustées selon la demande : stock mini, maxi, délais, stock de sécurité, stratégie de calcul des lots.</li></ul>"
],
k: "Un MRP ne vaut que par ses données : prévisions, nomenclatures, stocks, gammes et fiches articles doivent être justes et à jour.",
q: { q: "Comment contrôle-t-on la justesse des stocks ?", o: ["Par des inventaires réguliers", "Par le PDP", "Par la gamme"], a: 0, e: "La tenue des stocks est contrôlée régulièrement par des inventaires." },
v: { type: 'steps', layout: 'grid2', items: [
 { t: 'Prévisions', d: 'Fiables.' }, { t: 'Nomenclatures', d: 'Rigoureuses : composants et coefficients à jour.' }, { t: 'Stocks', d: 'Stricts : inventaires réguliers.', cls: 'hot' }, { t: 'Gammes', d: 'Justes, actualisées.' }, { t: 'Fiches articles', d: 'Stock mini, maxi, délais, stock de sécurité, stratégie de lots.' }, { t: 'Sinon…', d: 'Des besoins faux, des ordres faux.', cls: 'st' }
]}
},
{
t: "Du MRP à l'ERP",
g: "Retracer l'évolution du MRP.",
th: [
"<b>Années 1960 : MRP</b> (Material Requirements Planning). Au départ, une méthode limitée au calcul des besoins nets et à l'approvisionnement en matières et composants.",
"<b>Années 1970 : MRP1</b>. On lui associe la gestion des capacités de production (calcul des charges).",
"<b>MRP2</b> (Manufacturing Resources Planning). Le MRP1 s'étend à d'autres ressources : machines, main-d'œuvre, stocks, calcul des coûts. Il devient un outil de calcul des besoins nets en composants et en capacité.",
"<b>Limite du MRP2</b> : il évalue efficacement les besoins mais <b>ne tient pas compte des contraintes réelles</b> de production (heures de travail, capacité nominale, règles de priorité…).",
"<b>ERP</b> (Enterprise Resources Planning) : une nouvelle génération de logiciels qui intègre différentes méthodes de pilotage des flux (MRP, juste-à-temps, Kanban, OPT…) et donne une <b>vision globale des stocks</b> de l'entreprise."
],
k: "MRP (besoins) → MRP1 (+ capacités) → MRP2 (+ toutes les ressources, coûts) → ERP (intègre MRP, JAT, Kanban, OPT : vision globale).",
q: { q: "Que signifie MRP2 ?", o: ["Material Requirements Planning 2", "Manufacturing Resources Planning", "Management Resources Program"], a: 1, e: "MRP2 = Manufacturing Resources Planning : on planifie toutes les ressources de production." },
v: { type: 'steps', layout: 'col', items: [
 { t: 'Années 60 · MRP', d: 'Calcul des besoins nets et approvisionnement.' }, { t: 'Années 70 · MRP1', d: '+ gestion des capacités (calcul des charges).' }, { t: 'MRP2 · Manufacturing Resources Planning', d: '+ machines, main-d\'œuvre, stocks, coûts.' }, { t: 'Limite', d: 'Ignore les contraintes réelles : heures, capacités nominales, priorités.', cls: 'hot' }, { t: 'ERP · Enterprise Resources Planning', d: 'Intègre MRP, JAT, Kanban, OPT ; vision globale des stocks.', cls: 'ok' }
]}
},
{
t: "Le calcul MRP, ligne par ligne",
g: "Savoir lire et remplir une fiche de calcul MRP.",
th: [
"Pour chaque article, on remplit une fiche par semaine :",
"<ul><li><b>Besoin brut</b> : ce qu'il faut pour la période (ventes pour le produit fini ; pour un composant, ordres de lancement du parent × coefficient).</li><li><b>Ordres lancés</b> : réceptions déjà programmées.</li><li><b>Besoin net</b> = besoin brut − (stock disponible + réceptions programmées), jamais négatif.</li><li><b>Stock prévisionnel</b> : ce qui reste en fin de période.</li><li><b>Ordre prévu</b> : la quantité à recevoir (« fin ») et la date où il faut la lancer (« début ») = fin − délai.</li></ul>",
"On calcule <b>niveau par niveau</b> : d'abord le produit fini (niveau 0), puis ses composants (niveau 1), etc. Les ordres « début » d'un parent deviennent les besoins bruts de ses composants.",
"Stratégie « <b>lot pour lot</b> » : on commande exactement le besoin net."
],
k: "Besoin net = besoin brut − (stock + réceptions). Date de lancement = date de besoin − délai. On descend niveau par niveau.",
q: { q: "Besoin brut 60, stock disponible 10, aucune réception prévue. Besoin net ?", o: ["70", "50", "0"], a: 1, e: "60 − 10 = 50." },
v: { type: 'steps', layout: 'col', items: [
 { t: 'Besoin brut', d: 'Ventes (niveau 0) ou ordres « début » du parent × coefficient.' }, { t: 'Ordres lancés', d: 'Réceptions déjà programmées.' }, { t: 'Besoin net', d: 'max(0 ; besoin brut − stock − réceptions).', cls: 'hot' }, { t: 'Stock prévisionnel', d: 'Ce qui reste après la période.' }, { t: 'Ordre prévu (fin)', d: 'Quantité à recevoir = besoin net (lot pour lot).' }, { t: 'Ordre prévu (début)', d: 'Lancement = semaine du besoin − délai.', cls: 'ok' }
]}
},
{
t: "Exemple : les bicyclettes",
g: "Faire un premier calcul MRP complet.",
th: [
"Une bicyclette = <b>1 cadre (C)</b>, <b>2 roues (R)</b>, <b>4 écrous (E)</b>. On veut produire <b>50 bicyclettes dans 4 semaines</b>.",
"Stock initial : cadres 10 · roues 30 · écrous 80. Délais : cadres 1 semaine · roues 2 semaines · écrous 1 semaine. Réception programmée en semaine 2 : 20 cadres et 40 écrous.",
"<b>Besoins bruts</b> : cadres 50 · roues 50 × 2 = 100 · écrous 50 × 4 = 200.",
"<b>Besoins nets</b> = brut − (stock + réceptions) : cadres 50 − (10 + 20) = <b>20</b> · roues 100 − 30 = <b>70</b> · écrous 200 − (80 + 40) = <b>80</b>.",
"<b>Plan de commande</b> (besoin en semaine 4) : cadres → commander 20 en semaine 3 · roues → 70 en semaine 2 · écrous → 80 en semaine 3."
],
k: "On explose la nomenclature, on retire stocks et réceptions, puis on décale la commande du délai de livraison.",
q: { q: "Quand faut-il commander les roues (délai 2 semaines) pour la semaine 4 ?", o: ["Semaine 1", "Semaine 2", "Semaine 3"], a: 1, e: "Semaine 4 − 2 semaines de délai = semaine 2." },
v: { type: 'bike' }
},
{
t: "Exercice : le produit A",
g: "Poser les données de l'exercice MRP à plusieurs niveaux.",
th: [
"Le produit A suit la nomenclature ci-contre : <b>A = 2 B + 2 C + 1 D</b> ; <b>B = 1 E</b> ; <b>D = 1 E + 2 F</b>.",
"Ventes de A : semaine 1 → 50 · semaine 2 → 60 · semaine 3 → 50 · semaine 4 → 40.",
"Stocks : A 100 · B 80 · C 50 · D 30 · E 60 · F 30.",
"Délai de fabrication de A et de tous les composants : <b>1 semaine</b>. Stratégie <b>lot pour lot</b>, stock de sécurité 0.",
"Travail à faire : donner les ordres de fabrication et de commande pour A et les composants B, C, D, E et F."
],
k: "E est utilisé par B ET par D : son besoin brut additionne les deux (1 × B + 1 × D).",
q: { q: "Combien de E faut-il pour un D ?", o: ["1", "2", "0"], a: 0, e: "D = 1 E + 2 F." },
v: { type: 'mrpTree' }
},
{
t: "Niveau 0 : le produit A",
g: "Calculer la fiche du produit fini.",
th: [
"Besoins bruts = ventes : 50, 60, 50, 40. Stock initial : 100.",
"Semaine 1 : le stock couvre 50 → besoin net 0, stock 50. Semaine 2 : 60 − 50 = <b>10</b>, stock 0. Semaines 3 et 4 : besoins nets <b>50</b> et <b>40</b>.",
"Ordres prévus (fin) : 10 en S2, 50 en S3, 40 en S4. Avec 1 semaine de délai, lancements (début) : <b>10 en S1, 50 en S2, 40 en S3</b>.",
"Ces lancements deviennent les besoins bruts des composants : B et C × 2, D × 1."
],
k: "Ordres de A à lancer : S1 = 10 · S2 = 50 · S3 = 40.",
q: { q: "Quel est le besoin brut de B en semaine 2 ?", o: ["50", "100", "60"], a: 1, e: "A lance 50 en S2, et il faut 2 B par A : 100." },
v: { type: 'mrp', arts: ['A'] }
},
{
t: "Niveau 1 : B et D",
g: "Propager les lancements de A vers ses composants.",
th: [
"<b>B</b> (2 par A, stock 80) : besoins bruts 20, 100, 80, 0. S1 : stock 80 → 60. S2 : 100 − 60 = <b>40</b>. S3 : <b>80</b>. Lancements : <b>40 en S1, 80 en S2</b>.",
"<b>D</b> (1 par A, stock 30) : besoins bruts 10, 50, 40, 0. S1 : stock 30 → 20. S2 : 50 − 20 = <b>30</b>. S3 : <b>40</b>. Lancements : <b>30 en S1, 40 en S2</b>.",
"<b>C</b> (2 par A, stock 50), placé au niveau 2 sur la nomenclature : besoins bruts 20, 100, 80, 0 → besoins nets 0, 70, 80 → lancements <b>70 en S1, 80 en S2</b>."
],
k: "Le besoin brut d'un composant = lancements (début) du parent × coefficient, la même semaine.",
q: { q: "Pourquoi le besoin brut de D en S2 vaut-il 50 ?", o: ["Parce que A est vendu 50 en S2", "Parce que A lance 50 en S2 et qu'il faut 1 D par A", "Parce que le stock de D est 50"], a: 1, e: "Le besoin dépend du lancement du parent, pas de ses ventes." },
v: { type: 'mrp', arts: ['B', 'D', 'C'] }
},
{
t: "Niveau 2 : E et F",
g: "Traiter un composant commun et les ordres en retard.",
th: [
"<b>E</b> = 1 × B + 1 × D. Besoins bruts : S1 = 40 + 30 = <b>70</b>, S2 = 80 + 40 = <b>120</b>. Stock 60 → besoin net S1 = <b>10</b>, S2 = <b>120</b>.",
"<b>F</b> = 2 × D. Besoins bruts : S1 = 60, S2 = 80. Stock 30 → besoin net S1 = <b>30</b>, S2 = <b>80</b>.",
"<b>Attention : ordres en retard.</b> Les besoins nets de S1 (10 E et 30 F) auraient dû être lancés en semaine 0, qui est déjà passée. Dans le corrigé, on les lance <b>immédiatement, avec l'ordre de S1</b> : <b>E = 130</b> (10 + 120) et <b>F = 110</b> (30 + 80) en semaine 1. Il faut alors accélérer ces ordres ou prévenir de la livraison tardive."
],
k: "Un composant commun additionne les besoins de tous ses parents. Un ordre qui devrait partir avant aujourd'hui est en retard : on le lance tout de suite.",
q: { q: "Combien de E faut-il lancer en semaine 1 selon le corrigé ?", o: ["120", "130", "70"], a: 1, e: "10 (en retard, prévu en semaine 0) + 120 (prévu en semaine 1) = 130." },
v: { type: 'mrp', arts: ['E', 'F'] }
},
{
t: "Synthèse : le plan des ordres",
g: "Lire le résultat final du calcul MRP.",
th: [
"Le calcul donne, pour chaque article, les <b>ordres de fabrication</b> (articles fabriqués) ou <b>de commande</b> (articles achetés) à lancer chaque semaine.",
"A : 10 · 50 · 40 (S1, S2, S3) · B : 40 · 80 · C : 70 · 80 · D : 30 · 40 · E : 130 · F : 110 (S1, ordres en retard inclus).",
"Ce plan alimente ensuite le <b>calcul des charges</b> (avec les gammes) et le <b>lancement des ordres</b>. OPT peut alors simuler l'atelier pour vérifier que les goulots suivent."
],
k: "Résultat MRP = qui, combien, quand. Les ordres en retard (E, F) doivent être signalés et accélérés.",
q: { q: "Combien de F faut-il lancer en semaine 1 ?", o: ["30", "80", "110"], a: 2, e: "30 en retard + 80 prévus = 110." },
v: { type: 'table', head: ['Article', 'S1', 'S2', 'S3', 'S4', 'Remarque'], rows: [
 ['A', '10', '50', '40', '–', 'Produit fini'], ['B', '40', '80', '–', '–', '2 par A'], ['C', '70', '80', '–', '–', '2 par A'], ['D', '30', '40', '–', '–', '1 par A'], ['E', '130', '–', '–', '–', '10 en retard + 120'], ['F', '110', '–', '–', '–', '30 en retard + 80']
], hot: [4, 5], steps: true }
}
]
}
];

window.GLOSSARY = [
['Entreprise', "Structure économique et sociale qui fournit des biens ou des services à des clients dans le but de faire un bénéfice.", 'c1'],
['Processus', "Ensemble d'activités corrélées ou interactives qui transforme des éléments d'entrée en éléments de sortie (ISO 9001 : 2008).", 'c1'],
["Processus d'affaires", "Processus métier dont l'objectif est d'apporter un bénéfice à l'entreprise (ex. octroi de crédit).", 'c1'],
['Processus de management', "Processus de direction et de pilotage : directives, remontées d'informations.", 'c1'],
['Processus de réalisation', 'Processus opérationnels qui produisent directement pour le client.', 'c1'],
['Processus support', 'Processus de soutien qui fournissent les ressources aux autres processus.', 'c1'],
['Cartographie des processus', "Représentation de tous les processus, des exigences des clients jusqu'à leur satisfaction.", 'c1'],
['Produit standard', 'Produit fabriqué avant la commande pour la majorité des clients ; demande continue (flow shop), délais courts.', 'c1'],
['Produit sur commande', 'Produit fabriqué après la commande pour un besoin spécifique ; demande discontinue (job shop), délais élevés.', 'c1'],
['Procédé de production', "Suite optimale d'opérations techniques organisées et successives donnant un output.", 'c1'],
['Capacité de production', 'Quantité optimale à produire ou servir sur une période de référence.', 'c1'],
['GOP', "Gestion des opérations et de la production : organisation efficace de la production pour utiliser au mieux les facteurs de production.", 'c1'],
['AMC', 'Aménagement, manutention, circulation : les fonctions logistiques de l\'atelier.', 'c1'],
['Aménagement produit', 'Postes placés en ligne (production en série).', 'c1'],
['Aménagement processus', 'Équipements similaires regroupés (production par lots).', 'c1'],
['Aménagement stationnaire', 'Personnes et matériaux se déplacent vers le produit (production à l\'unité).', 'c1'],
['Cahier des charges', 'Document qui formalise les besoins des clients et les fonctions attendues du produit.', 'c1'],
['Prototype', "Premier exemplaire d'un produit, réalisé pendant la conception.", 'c1'],
['Maquette', "Représentation à échelle réduite d'un ouvrage.", 'c1'],
['Nomenclature', "Décomposition d'un produit en sous-ensembles, pièces et MP, avec les quantités nécessaires pour une unité.", 'c1'],
['Gamme de fabrication', 'Document des méthodes : liste des opérations, matières, machines, outillages et temps standards.', 'c1'],
['Ordonnancement', "Définir l'ordre de passage des lots ou commandes sur les postes de travail.", 'c1'],
['Jalonnement', "Calcul des dates de début ou de fin d'une activité à partir de la date visée et des durées.", 'c1'],
['Lancement', "Émission d'un ordre de fabrication, quand matières et outillages sont disponibles.", 'c1'],
['Bon de travail', "Document remis à l'opérateur : travail, machine, outillage, temps alloué.", 'c1'],
['Ordre de fabrication', 'Instruction de produire une quantité donnée dans un délai fixé.', 'c1'],
['Plan de production', 'Engagement à moyen terme sur les quantités à produire.', 'c1'],
['Poste de charge', 'Ensemble de machines ou d\'opérateurs équivalents pour les travaux à effectuer.', 'c1'],
['Productivité / efficience', 'Rapport entre les résultats obtenus et les ressources utilisées.', 'c1'],
['Logistique', 'Pilotage des flux dans les meilleures conditions de coûts et de délais pour satisfaire le client.', 'c1'],
['Flux physique', 'Mouvement des marchandises, des MP aux PF ; le plus lent des flux.', 'c1'],
["Flux d'information", 'Échanges de données entre les acteurs de la chaîne : commandes, capacités, stocks…', 'c1'],
['Chaîne logistique', "Réseau d'organisations qui coopèrent pour gérer les flux physiques et d'information, des fournisseurs aux clients.", 'c1'],
['OPT', 'Optimized Production Technology : gestion des flux de production par les contraintes (goulots).', 'c2'],
['Goulot', 'Ressource dont la capacité est inférieure ou égale à la demande.', 'c2'],
['Non-goulot', 'Ressource qui a un surplus de capacité par rapport à la demande.', 'c2'],
['Muda', 'Gaspillage : ici, les stocks inutiles créés par les goulots.', 'c2'],
['Encours', 'Pièces en attente entre deux postes ; un gros encours signale un goulot potentiel.', 'c2'],
['Lot de production', 'Quantité fabriquée entre deux réglages d\'un poste.', 'c2'],
['Lot de transfert', 'Quantité transmise d\'un poste au suivant ; plus petite, elle permet le chevauchement.', 'c2'],
['SMED', 'Méthode de réduction des temps de réglage (changement rapide de série).', 'c2'],
['Taux de non-conformité', 'Part des pièces produites qui ne sont pas conformes (rebuts).', 'c2'],
['MRP', 'Material Requirement Planning : planification des besoins en composants à partir de la nomenclature.', 'c3'],
['MRP1', 'MRP + gestion des capacités (calcul des charges), années 1970.', 'c3'],
['MRP2', 'Manufacturing Resources Planning : MRP étendu à toutes les ressources (machines, MO, stocks, coûts).', 'c3'],
['ERP', 'Enterprise Resources Planning : logiciel intégré qui combine MRP, JAT, Kanban, OPT et donne une vision globale.', 'c3'],
['Besoin indépendant', 'Besoin externe venant du client : commandes fermes, prévisions de ventes.', 'c3'],
['Besoin dépendant', 'Besoin interne en composants, calculé à partir de la nomenclature.', 'c3'],
['PDP', 'Programme directeur de production : besoins bruts en produits finis.', 'c3'],
['PIC', 'Plan industriel et commercial : plan à moyen terme d\'où MRP déduit le PDP.', 'c3'],
['Besoin brut', 'Quantité totale nécessaire sur une période, avant déduction des stocks.', 'c3'],
['Besoin net', 'Besoin brut − (stock + réceptions programmées), jamais négatif.', 'c3'],
['Stock prévisionnel', 'Stock restant à la fin de chaque période.', 'c3'],
['Lot pour lot', 'Stratégie où l\'on commande exactement le besoin net de chaque période.', 'c3'],
['Délai d\'obtention', 'Temps entre le lancement d\'un ordre et la disponibilité de l\'article.', 'c3']
];

window.QUIZ = [
['Selon ISO 9001, un processus…', ['transforme des éléments d\'entrée en éléments de sortie', 'est un service de l\'entreprise', 'est forcément informatisé'], 0],
['Le recrutement relève d\'un processus…', ['de management', 'de réalisation', 'support'], 2],
['Un produit sur commande correspond à une demande…', ['continue (flow shop)', 'discontinue (job shop)', 'saisonnière'], 1],
['Quel objectif de la GOP est le plus difficile à atteindre ?', ['La quantité', 'Les lieux', 'Les coûts'], 2],
['La production en série utilise un aménagement…', ['stationnaire', 'processus', 'produit (postes en ligne)'], 2],
['La nomenclature indique…', ['comment fabriquer le produit', 'de quoi est composé le produit et en quelles quantités', 'l\'ordre de passage des lots'], 1],
['Le flux le plus lent de la chaîne logistique est…', ['le flux d\'information', 'le flux physique', 'le flux financier'], 1],
['Une ressource goulot a une capacité…', ['supérieure à la demande', 'inférieure ou égale à la demande', 'nulle'], 1],
['Postes à 200, 180, 50, 150 p/h. La ligne sort…', ['50 p/h', '150 p/h', '145 p/h'], 0],
['Règle 1 d\'OPT :', ['équilibrer les capacités', 'équilibrer les flux, pas les capacités', 'saturer toutes les machines'], 1],
['Une heure perdue sur un goulot est…', ['rattrapée par les autres postes', 'perdue pour tout le système', 'sans conséquence'], 1],
['Gagner 1 h de réglage sur un non-goulot…', ['augmente la production', 'n\'augmente que les stocks', 'supprime le goulot'], 1],
['Réduire le lot de transfert de 140 à 35 pièces (cas du cours)…', ['ne change rien', 'fait passer le délai de 4 h 40 à 2 h 40', 'allonge le délai'], 1],
['Sur un poste goulot, les lots de production doivent être…', ['plus grands', 'plus petits', 'supprimés'], 0],
['OPT peut-il fonctionner sans MRP ?', ['Oui', 'Non, il doit être associé à MRP', 'Seulement dans les services'], 1],
['Un besoin en composants calculé par la nomenclature est…', ['indépendant', 'dépendant', 'ferme'], 1],
['Besoin net =', ['besoin brut + stock', 'besoin brut − (stock + réceptions programmées)', 'stock − besoin brut'], 1],
['MRP2 signifie…', ['Material Requirements Planning 2', 'Manufacturing Resources Planning', 'Master Resource Plan'], 1],
['Un article doit être disponible en semaine 4, délai 2 semaines. On le lance en…', ['semaine 2', 'semaine 3', 'semaine 6'], 0],
['Pour 50 vélos (2 roues chacun) avec 30 roues en stock, le besoin net en roues est…', ['100', '70', '30'], 1]
];
