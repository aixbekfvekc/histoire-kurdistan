// Contenu repris de la page « Histoire du Kurdistan » (17 décembre 2026)
const PERIODS = [
  { value: "antiquite", label: "Antiquité" },
  { value: "medieval", label: "Moyen Âge" },
  { value: "empires", label: "Ottomans et Safavides" },
  { value: "vingtieme", label: "XXe siècle" },
  { value: "recent", label: "De 1991 à 2026" },
];

const EVENTS = {
  antiquite: [
    { title: "Fin du IIIe millénaire av. J.-C. : un « pays Kar-da-ka »", detail: "Une tablette sumérienne mentionne un pays de ce nom, que certains chercheurs situent près du lac de Van. Le rapprochement avec le nom « kurde » reste une hypothèse." },
    { title: "Vers 401 av. J.-C. : les Kardouques de Xénophon", detail: "Dans l'Anabase, Xénophon décrit les Kardouques, un peuple montagnard qui harcèle la retraite des Dix Mille. L'identification des Kurdes à ce peuple, longtemps admise, est aujourd'hui contestée par de nombreux linguistes, qui la jugent impossible sur le plan philologique." },
    { title: "612 av. J.-C. : le point de départ du calendrier kurde", detail: "Beaucoup de Kurdes se considèrent comme les descendants des Mèdes, qui prennent Ninive, capitale assyrienne, en 612 av. J.-C. Le consensus savant actuel estime toutefois qu'aucun ancêtre pré-moderne des langues kurdes n'est attesté et que le kurde ne descend pas directement du mède." },
    { title: "Époque sassanide : le mot « kurd »", detail: "Des textes en moyen-perse, comme le Kar-Namag, évoquent les Kurdes. À cette époque, le mot désigne probablement un mode de vie, celui de nomades iraniens, plutôt qu'un groupe ethnique précis." },
  ],
  medieval: [
    { title: "VIIe siècle : la conquête islamique", detail: "Les sources arabes mentionnent les Kurdes à partir du VIIe siècle, notamment lors de la conquête de la région à partir de 637. Le terme désigne alors surtout un ensemble de tribus nomades iraniennes." },
    { title: "Xe–XIe siècles : les dynasties kurdes", detail: "Plusieurs dynasties kurdes règnent sur des territoires de la région, comme les Hasanwayhides dans le Jibal ou les Marwanides, qui gouvernent Diyarbakır de 990 à 1096. Elles disparaissent pour la plupart après l'arrivée des Turcs seldjoukides." },
    { title: "XIIe siècle : le nom « Kurdistan »", detail: "Le nom Kurdistan apparaît sous les Seldjoukides, pour une province centrée autour de Bahar, près de Hamadan. Auparavant, les sources parlaient du « pays des Kurdes » (Bilad al-Akrad). L'identité kurde en tant que peuple se dessine nettement dans les textes des XIIe et XIIIe siècles." },
    { title: "1171–1193 : Saladin et les Ayyoubides", detail: "Saladin (Salah ad-Din), né à Tikrit dans une famille kurde, fonde la dynastie ayyoubide en 1171. Il reprend Jérusalem aux croisés après la victoire de Hattin en 1187. La dynastie dure jusqu'au XIVe siècle." },
  ],
  empires: [
    { title: "1514 : la bataille de Tchaldiran", detail: "L'Empire ottoman de Sélim Ier bat les Safavides du chah Ismaïl Ier. Commence alors une longue rivalité entre les deux empires, et pendant près de trois siècles de nombreuses régions kurdes changent plusieurs fois de mains." },
    { title: "Après 1514 : les émirats kurdes autonomes", detail: "Sélim Ier confie l'organisation des territoires conquis à Idris de Bitlis, un savant kurde. Les chefs locaux restent en place et des émirats héréditaires semi-autonomes, comme Bitlis, Soran ou Baban, servent de zone tampon face à l'Iran. Ce système dure jusqu'au milieu du XIXe siècle." },
    { title: "1597 : le Cherefname", detail: "Cheref Khan (Cheref al-Din) de Bitlis écrit en persan le Cherefname, une histoire des dynasties et principautés kurdes, considérée comme la plus ancienne source sur l'histoire kurde." },
    { title: "1847 : la fin des émirats", detail: "La centralisation ottomane du XIXe siècle réduit le pouvoir des principautés. Bedirhan Bey, dernier émir de Botan (Cizre), se soulève en 1847 ; sa révolte est écrasée." },
    { title: "1880 : le soulèvement du cheikh Ubeydullah", detail: "Ce soulèvement contre la Perse qadjare et l'Empire ottoman réclame l'autonomie, voire l'indépendance, des Kurdes. Il est souvent présenté comme le premier mouvement nationaliste kurde moderne. Il est réprimé." },
  ],
  vingtieme: [
    { title: "1918 : la fin de la Première Guerre mondiale", detail: "L'Empire ottoman est vaincu et démantelé. Pendant la guerre, des centaines de milliers de Kurdes avaient été déportés de force par les Jeunes-Turcs, et une grande partie des déplacés y avait péri." },
    { title: "10 août 1920 : le traité de Sèvres", detail: "Signé avec le gouvernement ottoman, il prévoit la possibilité d'une autonomie puis d'un État kurde. Il n'est jamais ratifié, face à la guerre d'indépendance menée par Mustafa Kemal." },
    { title: "24 juillet 1923 : le traité de Lausanne", detail: "Il fixe les frontières de la Turquie et ne mentionne plus d'État kurde. Les régions kurdes se retrouvent partagées entre la Turquie, l'Irak sous mandat britannique, l'Iran et la Syrie sous mandat français." },
    { title: "1925–1938 : les révoltes en Turquie", detail: "La Turquie réprime plusieurs soulèvements kurdes, notamment en 1925, 1930 et 1937–1938 (Dersim). Le Kurdistan turc est placé sous loi martiale et de nombreux Kurdes sont déplacés." },
    { title: "Janvier–décembre 1946 : la république de Mahabad", detail: "Proclamée le 22 janvier 1946 dans le Kurdistan iranien, avec le soutien de l'Union soviétique, et présidée par Qazi Muhammad. Après le retrait soviétique, l'armée iranienne reprend Mahabad en décembre 1946 ; Qazi Muhammad est exécuté en mars 1947." },
    { title: "1961–1975 : les guerres irako-kurdes", detail: "Menées par Mustafa Barzani et le Parti démocratique du Kurdistan (PDK), elles aboutissent à un accord d'autonomie en 1970, puis à une défaite kurde en 1975 après l'accord d'Alger entre l'Irak et l'Iran. L'Union patriotique du Kurdistan (UPK) est fondée en 1975 par Jalal Talabani." },
    { title: "1978 : la fondation du PKK", detail: "En Turquie, le Parti des travailleurs du Kurdistan (PKK) est fondé en 1978 ; la lutte armée commence en 1984 et fera au moins 50 000 morts sur plus de quatre décennies, selon les autorités turques." },
    { title: "1988 : Anfal et Halabja", detail: "De février à septembre 1988, le régime de Saddam Hussein mène la campagne Anfal contre les Kurdes d'Irak. Human Rights Watch estime le nombre de morts entre 50 000 et 100 000 et la qualifie de génocide ; cette qualification a été discutée, un tribunal néerlandais ayant jugé en 2007 que les preuves documentaires ne suffisaient pas à l'établir. Le 16 mars 1988, l'armée irakienne bombarde Halabja aux armes chimiques, tuant environ 5 000 civils." },
  ],
  recent: [
    { title: "1991–1992 : la naissance de l'autonomie irakienne", detail: "Après la guerre du Golfe et l'exode de centaines de milliers de Kurdes, une zone d'exclusion aérienne est mise en place en mars 1991. Les premières élections kurdes ont lieu en mai 1992, et un premier gouvernement régional est formé en juillet 1992." },
    { title: "2005 : la Région du Kurdistan reconnue", detail: "La nouvelle Constitution irakienne reconnaît officiellement la Région du Kurdistan, dont l'autonomie existait de fait depuis 1992. Les administrations du PDK et de l'UPK sont réunifiées en 2006." },
    { title: "2012–2019 : le Rojava et la lutte contre l'État islamique", detail: "Pendant la guerre civile syrienne, les Kurdes de Syrie mettent en place une administration autonome dans le Nord-Est, souvent appelée Rojava. Les Forces démocratiques syriennes (FDS), coalition à dominante kurde mais aussi arabe et assyrienne, sont créées en octobre 2015 avec le soutien des États-Unis et jouent un rôle central dans la défaite territoriale de l'État islamique, notamment à Kobané (2014–2015) et Raqqa (2017). La Turquie les considère comme une extension du PKK." },
    { title: "25 septembre 2017 : le référendum d'indépendance", detail: "Dans la Région du Kurdistan d'Irak, environ 92,7 % des votants se prononcent pour l'indépendance. Bagdad juge le scrutin illégal ; l'armée irakienne reprend ensuite Kirkouk et d'autres territoires disputés, et le président régional Massoud Barzani démissionne." },
    { title: "Décembre 2024 : la chute du régime Assad", detail: "En Syrie, le régime de Bachar al-Assad tombe et un gouvernement de transition dirigé par Ahmed al-Charaa se met en place. Le 10 mars 2025, les FDS acceptent le principe d'une intégration dans les institutions de l'État, mais sa mise en œuvre tarde." },
    { title: "2025 : le PKK annonce sa dissolution", detail: "Le 27 février 2025, Abdullah Öcalan, fondateur du PKK emprisonné depuis 1999, appelle l'organisation à se dissoudre et à déposer les armes. Le PKK déclare un cessez-le-feu le 1er mars, annonce en mai sa dissolution lors de son 12e congrès, et un groupe de combattants brûle ses armes dans le nord de l'Irak en juillet 2025." },
    { title: "Janvier 2026 : l'offensive syrienne et l'accord d'intégration", detail: "En janvier 2026, le gouvernement syrien lance une offensive contre les FDS dans le Nord-Est. Un cessez-le-feu en 14 points, négocié par l'envoyé américain Tom Barrack, est annoncé le 18 janvier : les FDS doivent être intégrées à l'État, et les gouvernorats de Raqqa et Deir ez-Zor, les camps de détenus de l'État islamique, les postes-frontières et les champs pétroliers passent sous contrôle de Damas." },
    { title: "10 août 2026 : la loi turque sur la réintégration", detail: "Le Parlement turc adopte par 468 voix sur 562 une loi encadrant le retour à la vie civile des combattants du PKK qui renoncent aux armes. Elle ne prévoit pas d'amnistie générale et ne tranche pas le sort d'Öcalan (France 24)." },
    { title: "25 août 2026 : la dissolution des FDS", detail: "À Damas, le commandant des FDS Mazloum Abdi annonce l'intégration des FDS dans l'État syrien et leur dissolution formelle. De nombreuses questions restent ouvertes, notamment le sort des combattantes des Unités de protection de la femme (YPJ) et de milliers de combattants non intégrés, ainsi que la reconnaissance constitutionnelle des droits linguistiques kurdes, réclamée par de nombreux Kurdes syriens." },
    { title: "Décembre 2026 : tensions entre Bagdad et Erbil", detail: "Plus de deux ans après les élections régionales du 20 octobre 2024, remportées par le PDK (39 sièges sur 100), le dixième gouvernement régional n'est toujours pas formé en raison de désaccords entre le PDK et l'UPK. Le 17 décembre 2026, le porte-parole du gouvernement irakien affirme qu'un accord est trouvé sur la remise de la production pétrolière et des recettes douanières de la Région, et que seul le déploiement de forces fédérales aux frontières reste en litige ; le gouvernement régional, de son côté, réclame 14,14 % du budget fédéral (Rudaw)." },
  ],
};

const PLACES = [
  { id: "diyarbakir", lat: 37.9144, lng: 40.2306, label: "Diyarbakır (Amed)", detail: "Turquie · l'une des plus grandes villes kurdes", category: "Turquie" },
  { id: "erbil", lat: 36.1911, lng: 44.0092, label: "Erbil (Hewlêr)", detail: "Irak · capitale de la Région du Kurdistan", category: "Irak" },
  { id: "sulaymaniyah", lat: 35.5572, lng: 45.4356, label: "Souleimaniye", detail: "Irak · grand centre culturel du sorani", category: "Irak" },
  { id: "kirkuk", lat: 35.4681, lng: 44.3922, label: "Kirkouk", detail: "Irak · ville pétrolière disputée, reprise par Bagdad en 2017", category: "Irak" },
  { id: "halabja", lat: 35.1778, lng: 45.9861, label: "Halabja", detail: "Irak · bombardée aux armes chimiques le 16 mars 1988", category: "Irak" },
  { id: "mahabad", lat: 36.7631, lng: 45.7222, label: "Mahabad", detail: "Iran · capitale de la république kurde de 1946", category: "Iran" },
  { id: "sanandaj", lat: 35.3144, lng: 46.9923, label: "Sanandaj (Sine)", detail: "Iran · chef-lieu de la province du Kurdistan", category: "Iran" },
  { id: "qamishli", lat: 37.0522, lng: 41.2314, label: "Qamichli (Qamişlo)", detail: "Syrie · principale ville kurde du Nord-Est", category: "Syrie" },
  { id: "kobani", lat: 36.8909, lng: 38.3535, label: "Kobané", detail: "Syrie · assiégée par l'État islamique en 2014–2015", category: "Syrie" },
];
