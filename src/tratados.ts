// tratados.ts — core of ARA 1465 Space Law Notebook.
//
// An educational notebook over the five UN space treaties plus the
// (non-binding) Artemis Accords: key principles per instrument and a
// scenario checker that maps activity flags to the instruments and
// articles worth reading. It explains; it does not advise. This is
// educational material, NOT legal advice, and it does not replace a
// lawyer or an official body (see DISCLAIMER below, shown in the UI
// and in all three READMEs).

export type Lang = "en" | "pt" | "es";
export const LANGS: Lang[] = ["en", "pt", "es"];

export type Local = { en: string; pt: string; es: string };
export type LocalList = { en: string[]; pt: string[]; es: string[] };

export class ErroTratados extends Error {}

export const DISCLAIMER: Local = {
  en: "Educational material only — this is NOT legal advice and does not replace a lawyer, a court or an official body. Treaty summaries here are simplified; always read the official texts and check which states are actually parties.",
  pt: "Material apenas educacional — isto NÃO é aconselhamento jurídico e não substitui um advogado, um tribunal ou um órgão oficial. Os resumos de tratados aqui são simplificados; leia sempre os textos oficiais e confira quais Estados são de fato partes.",
  es: "Material solo educativo — esto NO es asesoramiento jurídico y no sustituye a un abogado, un tribunal ni un organismo oficial. Los resúmenes de tratados aquí son simplificados; lee siempre los textos oficiales y comprueba qué Estados son realmente partes.",
};

export interface Tratado {
  id: string;
  year: number;
  binding: boolean;
  name: Local;
  shortName: Local;
  focus: Local;
  principles: LocalList;
}

export const TRATADOS: Tratado[] = [
  {
    id: "outer-space-treaty",
    year: 1967,
    binding: true,
    name: {
      en: "Outer Space Treaty",
      pt: "Tratado do Espaço Exterior",
      es: "Tratado del Espacio Ultraterrestre",
    },
    shortName: { en: "Outer Space", pt: "Espaço Exterior", es: "Espacio Ultraterrestre" },
    focus: {
      en: "The constitution of space law: free use, no appropriation, state responsibility.",
      pt: "A constituição do direito espacial: uso livre, sem apropriação, responsabilidade dos Estados.",
      es: "La constitución del derecho espacial: uso libre, sin apropiación, responsabilidad de los Estados.",
    },
    principles: {
      en: [
        "Art. I — exploration and use of outer space are free for all states, for the benefit of all, without discrimination.",
        "Art. II — no national appropriation of outer space or celestial bodies, by sovereignty, use, occupation or any other means.",
        "Art. IV — no nuclear weapons or other weapons of mass destruction in orbit or on celestial bodies; the Moon and other celestial bodies are for peaceful purposes only.",
        "Art. V — astronauts are envoys of humankind; states must render all possible assistance in distress.",
        "Art. VI — states bear international responsibility for national activities, including private ones, which need authorization and continuing supervision.",
        "Art. VII — a launching state is internationally liable for damage caused by its space object.",
        "Art. VIII — the state of registry keeps jurisdiction and control over the object and its personnel; ownership is unaffected by being in space.",
        "Art. IX — due regard for others, avoid harmful contamination, and consult before activities that could cause potentially harmful interference.",
      ],
      pt: [
        "Art. I — a exploração e o uso do espaço exterior são livres para todos os Estados, em benefício de todos, sem discriminação.",
        "Art. II — nenhuma apropriação nacional do espaço exterior ou de corpos celestes, por soberania, uso, ocupação ou qualquer outro meio.",
        "Art. IV — nada de armas nucleares ou outras armas de destruição em massa em órbita ou em corpos celestes; a Lua e os demais corpos celestes são só para fins pacíficos.",
        "Art. V — astronautas são enviados da humanidade; os Estados devem prestar toda a assistência possível em caso de perigo.",
        "Art. VI — os Estados respondem internacionalmente pelas atividades nacionais, inclusive privadas, que exigem autorização e supervisão contínua.",
        "Art. VII — o Estado lançador é internacionalmente responsável pelos danos causados pelo seu objeto espacial.",
        "Art. VIII — o Estado de registro mantém jurisdição e controle sobre o objeto e seu pessoal; a propriedade não muda por estar no espaço.",
        "Art. IX — devido respeito pelos outros, evitar contaminação prejudicial e consultar antes de atividades que possam causar interferência potencialmente prejudicial.",
      ],
      es: [
        "Art. I — la exploración y el uso del espacio ultraterrestre son libres para todos los Estados, en beneficio de todos, sin discriminación.",
        "Art. II — ninguna apropiación nacional del espacio ultraterrestre ni de los cuerpos celestes, por soberanía, uso, ocupación ni ningún otro medio.",
        "Art. IV — nada de armas nucleares ni otras armas de destrucción masiva en órbita o en cuerpos celestes; la Luna y los demás cuerpos celestes son solo para fines pacíficos.",
        "Art. V — los astronautas son enviados de la humanidad; los Estados deben prestar toda la asistencia posible en caso de peligro.",
        "Art. VI — los Estados responden internacionalmente por las actividades nacionales, incluidas las privadas, que requieren autorización y supervisión continua.",
        "Art. VII — el Estado de lanzamiento es internacionalmente responsable de los daños causados por su objeto espacial.",
        "Art. VIII — el Estado de registro mantiene jurisdicción y control sobre el objeto y su personal; la propiedad no cambia por estar en el espacio.",
        "Art. IX — debido respeto por los demás, evitar la contaminación perjudicial y consultar antes de actividades que puedan causar interferencia potencialmente perjudicial.",
      ],
    },
  },
  {
    id: "rescue-agreement",
    year: 1968,
    binding: true,
    name: {
      en: "Rescue Agreement",
      pt: "Acordo de Salvamento",
      es: "Acuerdo de Salvamento",
    },
    shortName: { en: "Rescue", pt: "Salvamento", es: "Salvamento" },
    focus: {
      en: "Help astronauts in distress and return personnel and space objects safely.",
      pt: "Ajudar astronautas em perigo e devolver pessoal e objetos espaciais em segurança.",
      es: "Ayudar a astronautas en peligro y devolver personal y objetos espaciales en seguridad.",
    },
    principles: {
      en: [
        "Art. 1 — a state that learns of an accident, distress or emergency landing must notify the launching authority and the UN Secretary-General.",
        "Art. 2–3 — assist and rescue personnel in distress, whether they land in a state's territory, on the high seas or elsewhere outside any jurisdiction.",
        "Art. 4 — rescued personnel must be safely and promptly returned to the launching authority.",
        "Art. 5 — space objects and component parts found beyond the launching authority's territory are returned on request; hazardous objects get special notification and recovery help.",
      ],
      pt: [
        "Art. 1 — o Estado que souber de acidente, perigo ou pouso de emergência deve avisar a autoridade lançadora e o Secretário-Geral da ONU.",
        "Art. 2–3 — assistir e resgatar o pessoal em perigo, pouse ele no território de um Estado, em alto-mar ou fora de qualquer jurisdição.",
        "Art. 4 — o pessoal resgatado deve ser devolvido com segurança e prontidão à autoridade lançadora.",
        "Art. 5 — objetos espaciais e componentes achados fora do território da autoridade lançadora são devolvidos a pedido; objetos perigosos têm aviso e recuperação especiais.",
      ],
      es: [
        "Art. 1 — el Estado que sepa de un accidente, peligro o aterrizaje de emergencia debe avisar a la autoridad de lanzamiento y al Secretario General de la ONU.",
        "Art. 2–3 — asistir y rescatar al personal en peligro, aterrice en territorio de un Estado, en alta mar o fuera de toda jurisdicción.",
        "Art. 4 — el personal rescatado debe ser devuelto con seguridad y prontitud a la autoridad de lanzamiento.",
        "Art. 5 — los objetos espaciales y componentes hallados fuera del territorio de la autoridad de lanzamiento se devuelven a petición; los objetos peligrosos tienen aviso y recuperación especiales.",
      ],
    },
  },
  {
    id: "liability-convention",
    year: 1972,
    binding: true,
    name: {
      en: "Liability Convention",
      pt: "Convenção de Responsabilidade",
      es: "Convenio de Responsabilidad",
    },
    shortName: { en: "Liability", pt: "Responsabilidade", es: "Responsabilidad" },
    focus: {
      en: "Who pays when a space object causes damage — absolute on the surface, fault-based in space.",
      pt: "Quem paga quando um objeto espacial causa dano — absoluto na superfície, por culpa no espaço.",
      es: "Quién paga cuando un objeto espacial causa daños — absoluto en la superficie, por culpa en el espacio.",
    },
    principles: {
      en: [
        "Art. I — defines launching state (launches, procures the launch, or provides the territory/facility) and damage (loss of life, injury, property loss).",
        "Art. II — a launching state is absolutely liable for damage its object causes on the surface of the Earth or to aircraft in flight.",
        "Art. III — damage elsewhere (e.g. a collision in orbit) is fault-based: liable only if the fault of that state or its people is shown.",
        "Art. IV–V — joint launches mean joint and several liability; participants may apportion the burden among themselves.",
        "Art. XII — compensation aims to restore the claimant to the condition that would have existed if the damage had not occurred.",
        "Claims go state-to-state through diplomatic channels, with a Claims Commission if talks fail.",
      ],
      pt: [
        "Art. I — define Estado lançador (lança, encomenda o lançamento ou cede território/instalações) e dano (morte, lesão, perda patrimonial).",
        "Art. II — o Estado lançador responde de forma absoluta pelo dano que seu objeto causar na superfície da Terra ou a aeronave em voo.",
        "Art. III — dano em outro lugar (ex.: colisão em órbita) é por culpa: só responde se a culpa desse Estado ou de suas pessoas for demonstrada.",
        "Art. IV–V — lançamento conjunto gera responsabilidade solidária; os participantes podem repartir o ônus entre si.",
        "Art. XII — a indenização busca restaurar o reclamante à condição que existiria se o dano não tivesse ocorrido.",
        "As reclamações vão de Estado para Estado por via diplomática, com uma Comissão de Reclamações se as conversas falharem.",
      ],
      es: [
        "Art. I — define Estado de lanzamiento (lanza, encarga el lanzamiento o cede territorio/instalaciones) y daño (muerte, lesión, pérdida patrimonial).",
        "Art. II — el Estado de lanzamiento responde de forma absoluta por el daño que su objeto cause en la superficie de la Tierra o a una aeronave en vuelo.",
        "Art. III — el daño en otro lugar (p. ej., una colisión en órbita) es por culpa: solo responde si se demuestra la culpa de ese Estado o de su gente.",
        "Art. IV–V — el lanzamiento conjunto genera responsabilidad solidaria; los participantes pueden repartirse la carga.",
        "Art. XII — la indemnización busca restaurar al reclamante a la condición que existiría si el daño no hubiera ocurrido.",
        "Las reclamaciones van de Estado a Estado por vía diplomática, con una Comisión de Reclamaciones si las conversaciones fracasan.",
      ],
    },
  },
  {
    id: "registration-convention",
    year: 1975,
    binding: true,
    name: {
      en: "Registration Convention",
      pt: "Convenção de Registro",
      es: "Convenio de Registro",
    },
    shortName: { en: "Registration", pt: "Registro", es: "Registro" },
    focus: {
      en: "Every launched object goes on a national registry and into the UN register.",
      pt: "Todo objeto lançado entra num registro nacional e no registro da ONU.",
      es: "Todo objeto lanzado entra en un registro nacional y en el registro de la ONU.",
    },
    principles: {
      en: [
        "Art. II — the launching state registers the object in its own national registry and informs the UN Secretary-General; joint launches pick one registering state.",
        "Art. III — the UN keeps a public register of the information furnished.",
        "Art. IV — furnish: launching state(s), designator/registration number, date and territory or location of launch, basic orbital parameters and general function.",
        "Art. V — notify the UN when a registered object is no longer in Earth orbit.",
        "Art. VI — a state that cannot identify a harmful object may ask others, especially tracking-capable states, for help under equitable conditions.",
      ],
      pt: [
        "Art. II — o Estado lançador registra o objeto no seu registro nacional e informa o Secretário-Geral da ONU; lançamentos conjuntos escolhem um Estado registrante.",
        "Art. III — a ONU mantém um registro público das informações fornecidas.",
        "Art. IV — fornecer: Estado(s) lançador(es), designador/número de registro, data e território ou local do lançamento, parâmetros orbitais básicos e função geral.",
        "Art. V — avisar a ONU quando um objeto registrado não estiver mais em órbita da Terra.",
        "Art. VI — o Estado que não conseguir identificar um objeto prejudicial pode pedir ajuda aos outros, sobretudo aos com rastreamento, em condições equitativas.",
      ],
      es: [
        "Art. II — el Estado de lanzamiento registra el objeto en su registro nacional e informa al Secretario General de la ONU; los lanzamientos conjuntos eligen un Estado registrante.",
        "Art. III — la ONU mantiene un registro público de la información suministrada.",
        "Art. IV — suministrar: Estado(s) de lanzamiento, designador/número de registro, fecha y territorio o lugar del lanzamiento, parámetros orbitales básicos y función general.",
        "Art. V — avisar a la ONU cuando un objeto registrado ya no esté en órbita terrestre.",
        "Art. VI — el Estado que no pueda identificar un objeto perjudicial puede pedir ayuda a los demás, sobre todo a los que tienen rastreo, en condiciones equitativas.",
      ],
    },
  },
  {
    id: "moon-agreement",
    year: 1979,
    binding: true,
    name: {
      en: "Moon Agreement",
      pt: "Acordo da Lua",
      es: "Acuerdo sobre la Luna",
    },
    shortName: { en: "Moon", pt: "Lua", es: "Luna" },
    focus: {
      en: "The Moon as common heritage — binding, but with few parties and no major spacefaring state among them.",
      pt: "A Lua como patrimônio comum — vinculante, mas com poucas partes e nenhum grande Estado espacial entre elas.",
      es: "La Luna como patrimonio común — vinculante, pero con pocas partes y ningún gran Estado espacial entre ellas.",
    },
    principles: {
      en: [
        "Art. 3 — the Moon is used exclusively for peaceful purposes; no threat or use of force, no military bases or weapons testing.",
        "Art. 4 — exploration and use are the province of all humankind, with due regard to present and future generations and to the environment.",
        "Art. 7 — prevent disruption of the Moon's environment, whether by harmful contamination or adverse changes.",
        "Art. 11 — the Moon and its natural resources are the common heritage of humankind; no property rights over the surface, subsurface or resources in place; an international regime is promised when exploitation becomes feasible.",
        "Honest limit: only a small number of states are parties, and the major spacefaring nations are not — its practical reach is contested.",
      ],
      pt: [
        "Art. 3 — a Lua é usada exclusivamente para fins pacíficos; sem ameaça ou uso de força, sem bases militares nem testes de armas.",
        "Art. 4 — exploração e uso são província de toda a humanidade, com devido respeito às gerações presentes e futuras e ao meio ambiente.",
        "Art. 7 — evitar a perturbação do ambiente lunar, seja por contaminação prejudicial ou mudanças adversas.",
        "Art. 11 — a Lua e seus recursos naturais são patrimônio comum da humanidade; sem direitos de propriedade sobre superfície, subsolo ou recursos no local; promete-se um regime internacional quando a exploração for viável.",
        "Limite honesto: só um pequeno número de Estados é parte, e as grandes nações espaciais não são — seu alcance prático é contestado.",
      ],
      es: [
        "Art. 3 — la Luna se usa exclusivamente con fines pacíficos; sin amenaza ni uso de la fuerza, sin bases militares ni pruebas de armas.",
        "Art. 4 — la exploración y el uso son provincia de toda la humanidad, con debido respeto a las generaciones presentes y futuras y al medio ambiente.",
        "Art. 7 — evitar la perturbación del ambiente lunar, sea por contaminación perjudicial o cambios adversos.",
        "Art. 11 — la Luna y sus recursos naturales son patrimonio común de la humanidad; sin derechos de propiedad sobre la superficie, el subsuelo o los recursos en su sitio; se promete un régimen internacional cuando la explotación sea viable.",
        "Límite honesto: solo un pequeño número de Estados es parte, y las grandes naciones espaciales no lo son — su alcance práctico es discutido.",
      ],
    },
  },
  {
    id: "artemis-accords",
    year: 2020,
    binding: false,
    name: {
      en: "Artemis Accords",
      pt: "Acordos Artemis",
      es: "Acuerdos Artemis",
    },
    shortName: { en: "Artemis Accords", pt: "Acordos Artemis", es: "Acuerdos Artemis" },
    focus: {
      en: "Non-binding political commitments for civil exploration — principles, not a treaty.",
      pt: "Compromissos políticos não vinculantes para exploração civil — princípios, não um tratado.",
      es: "Compromisos políticos no vinculantes para la exploración civil — principios, no un tratado.",
    },
    principles: {
      en: [
        "Status — a set of non-binding political commitments signed from 2020 on; it creates no treaty obligations by itself.",
        "Peaceful purposes, transparency, interoperability and emergency assistance for personnel in distress.",
        "Registration of space objects, release of scientific data and preservation of outer-space heritage (historic landing sites).",
        "Space resources: extraction and use are affirmed as consistent with the Outer Space Treaty and not national appropriation — a reading other states dispute.",
        "Deconfliction through notified 'safety zones' around operations, plus orbital-debris mitigation and safe disposal.",
      ],
      pt: [
        "Natureza — um conjunto de compromissos políticos não vinculantes assinados a partir de 2020; por si só, não cria obrigações de tratado.",
        "Fins pacíficos, transparência, interoperabilidade e assistência de emergência a pessoal em perigo.",
        "Registro de objetos espaciais, divulgação de dados científicos e preservação do patrimônio espacial (locais históricos de pouso).",
        "Recursos espaciais: extração e uso são afirmados como compatíveis com o Tratado do Espaço Exterior e não apropriação nacional — leitura que outros Estados contestam.",
        "Desconflito por 'zonas de segurança' notificadas ao redor das operações, além de mitigação de detritos orbitais e descarte seguro.",
      ],
      es: [
        "Naturaleza — un conjunto de compromisos políticos no vinculantes firmados desde 2020; por sí solo, no crea obligaciones de tratado.",
        "Fines pacíficos, transparencia, interoperabilidad y asistencia de emergencia al personal en peligro.",
        "Registro de objetos espaciales, publicación de datos científicos y preservación del patrimonio espacial (sitios históricos de alunizaje).",
        "Recursos espaciales: la extracción y el uso se afirman compatibles con el Tratado del Espacio Ultraterrestre y no apropiación nacional — lectura que otros Estados discuten.",
        "Desconflicto mediante 'zonas de seguridad' notificadas alrededor de las operaciones, además de mitigación de desechos orbitales y eliminación segura.",
      ],
    },
  },
];

export const FLAGS = [
  "launch",
  "debris",
  "asteroidMining",
  "crewInDanger",
  "thirdPartyDamage",
  "objectRegistration",
  "weaponsInOrbit",
  "celestialClaim",
] as const;
export type Flag = (typeof FLAGS)[number];

export type Relevance = "core" | "related";

interface Regra {
  flag: Flag;
  treatyId: string;
  article: string;
  relevance: Relevance;
  note: Local;
}

const REGRAS: Regra[] = [
  // launch
  { flag: "launch", treatyId: "outer-space-treaty", article: "Art. VI–VII", relevance: "core", note: {
    en: "The launching state is responsible for the activity (even if a company flies it) and liable for damage the object causes.",
    pt: "O Estado lançador responde pela atividade (mesmo se quem voa é uma empresa) e pelos danos que o objeto causar.",
    es: "El Estado de lanzamiento responde por la actividad (aunque quien vuele sea una empresa) y por los daños que cause el objeto." } },
  { flag: "launch", treatyId: "registration-convention", article: "Art. II + IV", relevance: "core", note: {
    en: "A launch triggers registration: national registry plus the information furnished to the UN register.",
    pt: "Um lançamento dispara o registro: registro nacional mais as informações enviadas ao registro da ONU.",
    es: "Un lanzamiento activa el registro: registro nacional más la información enviada al registro de la ONU." } },
  { flag: "launch", treatyId: "liability-convention", article: "Art. I–II", relevance: "related", note: {
    en: "'Launching state' is defined broadly — launching, procuring, or providing territory/facility all count.",
    pt: "'Estado lançador' é definido de forma ampla — lançar, encomendar ou ceder território/instalações, tudo conta.",
    es: "'Estado de lanzamiento' se define ampliamente — lanzar, encargar o ceder territorio/instalaciones, todo cuenta." } },
  // debris
  { flag: "debris", treatyId: "outer-space-treaty", article: "Art. IX", relevance: "core", note: {
    en: "Due regard and harmful-contamination language is the treaty hook most often cited for debris-creating activities; consultations may be requested.",
    pt: "O devido respeito e a contaminação prejudicial são o gancho do tratado mais citado para atividades que geram detritos; consultas podem ser pedidas.",
    es: "El debido respeto y la contaminación perjudicial son el gancho del tratado más citado para actividades que generan desechos; pueden pedirse consultas." } },
  { flag: "debris", treatyId: "liability-convention", article: "Art. III", relevance: "related", note: {
    en: "If debris damages another object in orbit, liability is fault-based — debris alone is not automatically compensated.",
    pt: "Se detritos danificarem outro objeto em órbita, a responsabilidade é por culpa — detrito sozinho não gera indenização automática.",
    es: "Si los desechos dañan otro objeto en órbita, la responsabilidad es por culpa — el desecho solo no genera indemnización automática." } },
  { flag: "debris", treatyId: "artemis-accords", article: "§12", relevance: "related", note: {
    en: "Signatories commit (non-binding) to debris mitigation and safe, timely disposal of spacecraft.",
    pt: "Signatários se comprometem (sem vínculo) com mitigação de detritos e descarte seguro e oportuno de espaçonaves.",
    es: "Los firmantes se comprometen (sin vínculo) con la mitigación de desechos y la eliminación segura y oportuna de naves." } },
  // asteroidMining
  { flag: "asteroidMining", treatyId: "outer-space-treaty", article: "Art. I–II", relevance: "core", note: {
    en: "Use is free, appropriation is banned: whether extracted resources can be owned is the central, still-debated question.",
    pt: "O uso é livre, a apropriação é proibida: se recursos extraídos podem ter dono é a pergunta central, ainda debatida.",
    es: "El uso es libre, la apropiación está prohibida: si los recursos extraídos pueden tener dueño es la pregunta central, aún debatida." } },
  { flag: "asteroidMining", treatyId: "moon-agreement", article: "Art. 11", relevance: "related", note: {
    en: "For the Moon, resources are common heritage with no property in place — but few states are parties, and asteroids are not its focus.",
    pt: "Para a Lua, os recursos são patrimônio comum, sem propriedade no local — mas poucos Estados são partes, e asteroides não são o foco.",
    es: "Para la Luna, los recursos son patrimonio común, sin propiedad en su sitio — pero pocos Estados son partes, y los asteroides no son su foco." } },
  { flag: "asteroidMining", treatyId: "artemis-accords", article: "§10", relevance: "related", note: {
    en: "Signatories affirm extraction/use is consistent with the Outer Space Treaty and not appropriation — others disagree.",
    pt: "Signatários afirmam que extração/uso é compatível com o Tratado do Espaço Exterior e não é apropriação — outros discordam.",
    es: "Los firmantes afirman que la extracción/uso es compatible con el Tratado del Espacio Ultraterrestre y no es apropiación — otros discrepan." } },
  // crewInDanger
  { flag: "crewInDanger", treatyId: "rescue-agreement", article: "Art. 1–4", relevance: "core", note: {
    en: "Notify, assist and rescue, then return personnel safely and promptly — the core duties for crew in distress.",
    pt: "Avisar, assistir e resgatar, depois devolver o pessoal com segurança e prontidão — os deveres centrais para tripulação em perigo.",
    es: "Avisar, asistir y rescatar, luego devolver al personal con seguridad y prontitud — los deberes centrales para tripulación en peligro." } },
  { flag: "crewInDanger", treatyId: "outer-space-treaty", article: "Art. V", relevance: "core", note: {
    en: "Astronauts are envoys of humankind: all possible assistance in accident, distress or emergency landing.",
    pt: "Astronautas são enviados da humanidade: toda a assistência possível em acidente, perigo ou pouso de emergência.",
    es: "Los astronautas son enviados de la humanidad: toda la asistencia posible en accidente, peligro o aterrizaje de emergencia." } },
  { flag: "crewInDanger", treatyId: "artemis-accords", article: "§6", relevance: "related", note: {
    en: "Signatories commit (non-binding) to emergency assistance for personnel in distress in outer space.",
    pt: "Signatários se comprometem (sem vínculo) com assistência de emergência a pessoal em perigo no espaço exterior.",
    es: "Los firmantes se comprometen (sin vínculo) con asistencia de emergencia al personal en peligro en el espacio ultraterrestre." } },
  // thirdPartyDamage
  { flag: "thirdPartyDamage", treatyId: "liability-convention", article: "Art. II–III + XII", relevance: "core", note: {
    en: "Absolute liability for surface/aircraft damage, fault-based in space; compensation aims to restore the prior condition.",
    pt: "Responsabilidade absoluta por dano na superfície/aeronave, por culpa no espaço; a indenização busca restaurar a condição anterior.",
    es: "Responsabilidad absoluta por daño en superficie/aeronave, por culpa en el espacio; la indemnización busca restaurar la condición anterior." } },
  { flag: "thirdPartyDamage", treatyId: "outer-space-treaty", article: "Art. VII", relevance: "core", note: {
    en: "The launching state is internationally liable for damage to another state party or its persons by its object or components.",
    pt: "O Estado lançador é internacionalmente responsável por dano a outro Estado parte ou suas pessoas causado por seu objeto ou componentes.",
    es: "El Estado de lanzamiento es internacionalmente responsable del daño a otro Estado parte o sus personas causado por su objeto o componentes." } },
  { flag: "thirdPartyDamage", treatyId: "registration-convention", article: "Art. VI", relevance: "related", note: {
    en: "Identifying whose object caused the harm can start with registry data and tracking help from other states.",
    pt: "Identificar de quem é o objeto que causou o dano pode começar pelos dados de registro e ajuda de rastreamento de outros Estados.",
    es: "Identificar de quién es el objeto que causó el daño puede empezar por los datos de registro y la ayuda de rastreo de otros Estados." } },
  // objectRegistration
  { flag: "objectRegistration", treatyId: "registration-convention", article: "Art. II–V", relevance: "core", note: {
    en: "Register nationally, furnish launch/orbital/function data to the UN, and notify when the object leaves Earth orbit.",
    pt: "Registrar nacionalmente, enviar dados de lançamento/órbita/função à ONU e avisar quando o objeto sair da órbita da Terra.",
    es: "Registrar nacionalmente, enviar datos de lanzamiento/órbita/función a la ONU y avisar cuando el objeto salga de la órbita terrestre." } },
  { flag: "objectRegistration", treatyId: "outer-space-treaty", article: "Art. VIII", relevance: "core", note: {
    en: "Registry carries jurisdiction and control over the object and personnel while in space or on a celestial body.",
    pt: "O registro carrega jurisdição e controle sobre o objeto e o pessoal enquanto no espaço ou num corpo celeste.",
    es: "El registro conlleva jurisdicción y control sobre el objeto y el personal mientras estén en el espacio o en un cuerpo celeste." } },
  { flag: "objectRegistration", treatyId: "artemis-accords", article: "§7", relevance: "related", note: {
    en: "Signatories affirm registration under the Registration Convention as part of safe, transparent operations.",
    pt: "Signatários afirmam o registro pela Convenção de Registro como parte de operações seguras e transparentes.",
    es: "Los firmantes afirman el registro según el Convenio de Registro como parte de operaciones seguras y transparentes." } },
  // weaponsInOrbit
  { flag: "weaponsInOrbit", treatyId: "outer-space-treaty", article: "Art. IV", relevance: "core", note: {
    en: "Nuclear weapons and other weapons of mass destruction in orbit or stationed in space are expressly banned; conventional weapons are the contested gap.",
    pt: "Armas nucleares e outras armas de destruição em massa em órbita ou estacionadas no espaço são expressamente proibidas; armas convencionais são a lacuna contestada.",
    es: "Las armas nucleares y otras armas de destrucción masiva en órbita o estacionadas en el espacio están expresamente prohibidas; las armas convencionales son el vacío discutido." } },
  { flag: "weaponsInOrbit", treatyId: "moon-agreement", article: "Art. 3", relevance: "related", note: {
    en: "On the Moon the ban is broader for parties: no threat/use of force, military bases, fortifications or weapons testing.",
    pt: "Na Lua, a proibição é mais ampla para as partes: sem ameaça/uso de força, bases militares, fortificações ou testes de armas.",
    es: "En la Luna, la prohibición es más amplia para las partes: sin amenaza/uso de la fuerza, bases militares, fortificaciones ni pruebas de armas." } },
  // celestialClaim
  { flag: "celestialClaim", treatyId: "outer-space-treaty", article: "Art. II", relevance: "core", note: {
    en: "Claiming sovereignty or ownership over a celestial body or part of it runs straight into the non-appropriation rule.",
    pt: "Reivindicar soberania ou propriedade sobre um corpo celeste ou parte dele bate de frente na regra da não apropriação.",
    es: "Reivindicar soberanía o propiedad sobre un cuerpo celeste o parte de él choca de frente con la regla de no apropiación." } },
  { flag: "celestialClaim", treatyId: "moon-agreement", article: "Art. 11", relevance: "related", note: {
    en: "For parties, no property over the Moon's surface/subsurface or resources in place — common heritage instead.",
    pt: "Para as partes, nada de propriedade sobre superfície/subsolo da Lua ou recursos no local — patrimônio comum em vez disso.",
    es: "Para las partes, nada de propiedad sobre la superficie/subsuelo de la Luna ni recursos en su sitio — patrimonio común en su lugar." } },
  { flag: "celestialClaim", treatyId: "artemis-accords", article: "§10–11", relevance: "related", note: {
    en: "Safety zones are deconfliction notices, explicitly not sovereignty or exclusionary appropriation in the Accords' own terms.",
    pt: "Zonas de segurança são avisos de desconflito, explicitamente não soberania nem apropriação excludente nos termos dos próprios Acordos.",
    es: "Las zonas de seguridad son avisos de desconflicto, explícitamente no soberanía ni apropiación excluyente en los términos de los propios Acuerdos." } },
];

export function normalizarLang(v: unknown): Lang {
  if (v === undefined || v === null || v === "") return "en";
  if (v === "en" || v === "pt" || v === "es") return v;
  if (v === "pt-BR" || v === "pt_BR") return "pt";
  throw new ErroTratados(`lang must be one of: en, pt, es (got ${JSON.stringify(v)})`);
}

export interface Achado {
  flag: Flag;
  treatyId: string;
  treaty: string;
  year: number;
  binding: boolean;
  article: string;
  relevance: Relevance;
  note: string;
}

export interface Avaliacao {
  lang: Lang;
  flags: Flag[];
  findings: Achado[];
  summary: {
    flagCount: number;
    findingCount: number;
    coreCount: number;
    treatiesInvolved: string[];
    bindingInvolved: number;
    nonBindingInvolved: number;
  };
  disclaimer: string;
}

function extrairFlags(entrada: unknown): Flag[] {
  if (entrada === null || typeof entrada !== "object" || Array.isArray(entrada)) {
    throw new ErroTratados('input must be a JSON object like {"flags":["launch","debris"]}');
  }
  const obj = entrada as Record<string, unknown>;
  let brutas: unknown[] = [];
  if (Array.isArray(obj.flags)) {
    brutas = obj.flags;
  } else if (obj.activities && typeof obj.activities === "object" && !Array.isArray(obj.activities)) {
    brutas = Object.entries(obj.activities as Record<string, unknown>)
      .filter(([, v]) => v === true)
      .map(([k]) => k);
  } else if (obj.flags !== undefined || obj.activities !== undefined) {
    throw new ErroTratados('"flags" must be an array of flag names (or "activities" an object of booleans)');
  }
  const validas = new Set<string>(FLAGS);
  const escolhidas = new Set<Flag>();
  for (const f of brutas) {
    if (typeof f !== "string" || !validas.has(f)) {
      throw new ErroTratados(`unknown flag ${JSON.stringify(f)} — valid flags: ${FLAGS.join(", ")}`);
    }
    escolhidas.add(f as Flag);
  }
  // Canonical order, duplicates removed.
  return FLAGS.filter((f) => escolhidas.has(f));
}

/** Map scenario flags to the instruments/articles worth reading. */
export function avaliar(entrada: unknown, langBruto?: unknown): Avaliacao {
  const obj = (entrada ?? {}) as Record<string, unknown>;
  const lang = normalizarLang(langBruto ?? obj.lang);
  const flags = extrairFlags(entrada);
  const porId = new Map(TRATADOS.map((t) => [t.id, t]));
  const findings: Achado[] = REGRAS.filter((r) => flags.includes(r.flag)).map((r) => {
    const t = porId.get(r.treatyId)!;
    return {
      flag: r.flag,
      treatyId: t.id,
      treaty: t.name[lang],
      year: t.year,
      binding: t.binding,
      article: r.article,
      relevance: r.relevance,
      note: r.note[lang],
    };
  });
  findings.sort((a, b) =>
    a.year - b.year ||
    (a.relevance === b.relevance ? 0 : a.relevance === "core" ? -1 : 1) ||
    FLAGS.indexOf(a.flag) - FLAGS.indexOf(b.flag));
  const involved = [...new Set(findings.map((f) => f.treatyId))];
  return {
    lang,
    flags,
    findings,
    summary: {
      flagCount: flags.length,
      findingCount: findings.length,
      coreCount: findings.filter((f) => f.relevance === "core").length,
      treatiesInvolved: involved,
      bindingInvolved: involved.filter((id) => porId.get(id)!.binding).length,
      nonBindingInvolved: involved.filter((id) => !porId.get(id)!.binding).length,
    },
    disclaimer: DISCLAIMER[lang],
  };
}

export function tratadoPorId(id: string): Tratado | undefined {
  return TRATADOS.find((t) => t.id === id);
}
