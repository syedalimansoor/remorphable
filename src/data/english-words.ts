export type MorphemeTag =
  | "BOUND"
  | "FREE"
  | "PREFIX"
  | "BASE"
  | "SUFFIX"
  | "INFLECTIONAL"
  | "DERIVATIONAL";

export type Morpheme = {
  spelling: string;
  pronunciation: string;
  definition: string;
  tags: MorphemeTag[];
  allomorphs?: { spelling: string; pronunciation: string }[];
  lexeme?: {
    name: string;
    members: { spelling: string; pronunciation: string }[];
  };
};

export type EnglishWord = {
  spelling: string;
  pronunciation: string;
  definition: string;
  partOfSpeech: string;
  morphemes: Morpheme[];
};

const freeBase = (
  spelling: string,
  pronunciation: string,
  definition: string,
  lexeme?: Morpheme["lexeme"],
): Morpheme => ({
  spelling,
  pronunciation,
  definition,
  tags: ["FREE", "BASE"],
  ...(lexeme ? { lexeme } : {}),
});

const boundBase = (
  spelling: string,
  pronunciation: string,
  definition: string,
): Morpheme => ({
  spelling,
  pronunciation,
  definition,
  tags: ["BOUND", "BASE"],
});

const prefix = (
  spelling: string,
  pronunciation: string,
  definition: string,
  allomorphs?: Morpheme["allomorphs"],
): Morpheme => ({
  spelling,
  pronunciation,
  definition,
  tags: ["BOUND", "PREFIX", "DERIVATIONAL"],
  ...(allomorphs ? { allomorphs } : {}),
});

const suffix = (
  spelling: string,
  pronunciation: string,
  definition: string,
  type: "INFLECTIONAL" | "DERIVATIONAL" = "DERIVATIONAL",
  allomorphs?: Morpheme["allomorphs"],
): Morpheme => ({
  spelling,
  pronunciation,
  definition,
  tags: ["BOUND", "SUFFIX", type],
  ...(allomorphs ? { allomorphs } : {}),
});

const negativePrefixAllomorphs = [
  { spelling: "in-", pronunciation: "/ɪn/" },
  { spelling: "im-", pronunciation: "/ɪm/" },
  { spelling: "il-", pronunciation: "/ɪl/" },
  { spelling: "ir-", pronunciation: "/ɪr/" },
];

const pluralAllomorphs = [
  { spelling: "-s", pronunciation: "/s/" },
  { spelling: "-s", pronunciation: "/z/" },
  { spelling: "-es", pronunciation: "/ɪz/" },
];

const pastAllomorphs = [
  { spelling: "-ed", pronunciation: "/t/" },
  { spelling: "-ed", pronunciation: "/d/" },
  { spelling: "-ed", pronunciation: "/ɪd/" },
];

const conAllomorphs = [
  { spelling: "con-", pronunciation: "/kən/" },
  { spelling: "com-", pronunciation: "/kəm/" },
  { spelling: "col-", pronunciation: "/kəl/" },
  { spelling: "cor-", pronunciation: "/kər/" },
  { spelling: "co-", pronunciation: "/koʊ/" },
];

const subAllomorphs = [
  { spelling: "sub-", pronunciation: "/sʌb/" },
  { spelling: "suc-", pronunciation: "/sək/" },
  { spelling: "suf-", pronunciation: "/sʌf/" },
  { spelling: "sup-", pronunciation: "/sʌp/" },
];

const ableAllomorphs = [
  { spelling: "-able", pronunciation: "/əbəl/" },
  { spelling: "-ible", pronunciation: "/əbəl/" },
];

const ionAllomorphs = [
  { spelling: "-tion", pronunciation: "/ʃən/" },
  { spelling: "-sion", pronunciation: "/ʒən/" },
];

export const englishWords: EnglishWord[] = [
  {
      spelling: "automobile",
      pronunciation: "/ˈɔːtəmobiːl/",
      definition: "a road vehicle powered by an engine",
      partOfSpeech: "noun",
      morphemes: [boundBase("auto-", "/ɔːtə/", "self"), boundBase("-mobile", "/moʊbiːl/", "able to move")],
    },
  {
      spelling: "kindness",
      pronunciation: "/ˈkaɪndnəs/",
      definition: "the quality of being kind",
      partOfSpeech: "noun",
      morphemes: [freeBase("kind", "/kaɪnd/", "caring and considerate"), suffix("-ness", "/nəs/", "forms a noun meaning a state or quality")],
    },
  {
      spelling: "haircut",
      pronunciation: "/ˈhɛrkʌt/",
      definition: "the style or act of cutting hair",
      partOfSpeech: "noun",
      morphemes: [freeBase("hair", "/hɛr/", "strands growing on the head"), freeBase("cut", "/kʌt/", "to divide or trim")],
    },
  {
      spelling: "unhappy",
      pronunciation: "/ʌnˈhæpi/",
      definition: "not happy",
      partOfSpeech: "adjective",
      morphemes: [prefix("un-", "/ʌn/", "not; opposite of"), freeBase("happy", "/ˈhæpi/", "feeling or showing pleasure")],
    },
  {
      spelling: "understand",
      pronunciation: "/ˌʌndərˈstænd/",
      definition: "to know the meaning or nature of something",
      partOfSpeech: "verb",
      morphemes: [freeBase("under", "/ˈʌndər/", "beneath or below"), freeBase("stand", "/stænd/", "to remain upright")],
    },
  {
      spelling: "support",
      pronunciation: "/səˈpɔːrt/",
      definition: "to hold up or provide assistance",
      partOfSpeech: "verb",
      morphemes: [prefix("sup-", "/sʌp/", "under; below", subAllomorphs), freeBase("port", "/pɔːrt/", "to carry")],
    },
  {
      spelling: "misjudge",
      pronunciation: "/mɪsˈdʒʌdʒ/",
      definition: "to judge wrongly",
      partOfSpeech: "verb",
      morphemes: [prefix("mis-", "/mɪs/", "wrongly; badly"), freeBase("judge", "/dʒʌdʒ/", "to form an opinion")],
    },
  {
      spelling: "biology",
      pronunciation: "/baɪˈɑːlədʒi/",
      definition: "the study of living organisms",
      partOfSpeech: "noun",
      morphemes: [boundBase("bio-", "/baɪoʊ/", "life"), boundBase("-logy", "/lədʒi/", "study of")],
    },
  {
      spelling: "softly",
      pronunciation: "/ˈsɔːftli/",
      definition: "in a gentle or quiet manner",
      partOfSpeech: "adverb",
      morphemes: [freeBase("soft", "/sɔːft/", "gentle or not hard"), suffix("-ly", "/li/", "forms an adverb meaning in a manner")],
    },
  {
      spelling: "loved",
      pronunciation: "/lʌvd/",
      definition: "felt affection for someone or something",
      partOfSpeech: "verb",
      morphemes: [freeBase("love", "/lʌv/", "to feel deep affection"), suffix("-ed", "/d/", "marks past tense or a past participle", "INFLECTIONAL", pastAllomorphs)],
    },
  {
      spelling: "correct",
      pronunciation: "/kəˈrɛkt/",
      definition: "to make free of errors",
      partOfSpeech: "verb",
      morphemes: [prefix("cor-", "/kər/", "together; completely", conAllomorphs), freeBase("rect", "/rɛkt/", "to make right")],
    },
  {
      spelling: "ideas",
      pronunciation: "/aɪˈdɪəz/",
      definition: "more than one idea",
      partOfSpeech: "noun",
      morphemes: [freeBase("idea", "/aɪˈdɪə/", "a thought or suggestion"), suffix("-s", "/z/", "marks a plural noun", "INFLECTIONAL", pluralAllomorphs)],
    },
  {
      spelling: "cow",
      pronunciation: "/kaʊ/",
      definition: "a fully grown female of cattle",
      partOfSpeech: "noun",
      morphemes: [freeBase("cow", "/kaʊ/", "a fully grown female of cattle", { name: "CATTLE", members: [{ spelling: "cow", pronunciation: "/kaʊ/" }, { spelling: "cattle", pronunciation: "/ˈkætəl/" }] })],
    },
  {
      spelling: "decision",
      pronunciation: "/dɪˈsɪʒən/",
      definition: "a conclusion or choice reached after thought",
      partOfSpeech: "noun",
      morphemes: [freeBase("decide", "/dɪˈsaɪd/", "to make a choice"), suffix("-sion", "/ʒən/", "forms a noun for an act or result", "DERIVATIONAL", ionAllomorphs)],
    },
  {
      spelling: "compress",
      pronunciation: "/kəmˈprɛs/",
      definition: "to press into a smaller space",
      partOfSpeech: "verb",
      morphemes: [prefix("com-", "/kəm/", "together; with", conAllomorphs), freeBase("press", "/prɛs/", "to apply pressure")],
    },
  {
      spelling: "bookcase",
      pronunciation: "/ˈbʊkkeɪs/",
      definition: "a piece of furniture with shelves for books",
      partOfSpeech: "noun",
      morphemes: [freeBase("book", "/bʊk/", "written or printed pages"), freeBase("case", "/keɪs/", "a container or enclosure")],
    },
  {
      spelling: "telephone",
      pronunciation: "/ˈtɛləfoʊn/",
      definition: "a device for communicating by voice at a distance",
      partOfSpeech: "noun",
      morphemes: [boundBase("tele-", "/tɛlə/", "distance"), boundBase("-phone", "/foʊn/", "sound or voice")],
    },
  {
      spelling: "rebuild",
      pronunciation: "/riːˈbɪld/",
      definition: "to build again",
      partOfSpeech: "verb",
      morphemes: [prefix("re-", "/riː/", "again; back"), freeBase("build", "/bɪld/", "to construct")],
    },
  {
      spelling: "I",
      pronunciation: "/aɪ/",
      definition: "the person speaking",
      partOfSpeech: "pronoun",
      morphemes: [freeBase("I", "/aɪ/", "the person speaking", { name: "PERSON", members: [{ spelling: "I", pronunciation: "/aɪ/" }, { spelling: "me", pronunciation: "/miː/" }, { spelling: "we", pronunciation: "/wiː/" }, { spelling: "us", pronunciation: "/ʌs/" }] })],
    },
  {
      spelling: "succeed",
      pronunciation: "/səkˈsiːd/",
      definition: "to achieve a desired result",
      partOfSpeech: "verb",
      morphemes: [prefix("suc-", "/sək/", "under; after", subAllomorphs), freeBase("ceed", "/siːd/", "to go or come")],
    },
  {
      spelling: "visible",
      pronunciation: "/ˈvɪzəbəl/",
      definition: "able to be seen",
      partOfSpeech: "adjective",
      morphemes: [freeBase("vis", "/vɪz/", "to see"), suffix("-ible", "/əbəl/", "able or suitable to be", "DERIVATIONAL", ableAllomorphs)],
    },
  {
      spelling: "breakfast",
      pronunciation: "/ˈbrɛkfəst/",
      definition: "the first meal of the day",
      partOfSpeech: "noun",
      morphemes: [freeBase("break", "/breɪk/", "to separate or end"), freeBase("fast", "/fæst/", "a period without food")],
    },
  {
      spelling: "suffer",
      pronunciation: "/ˈsʌfər/",
      definition: "to experience pain or hardship",
      partOfSpeech: "verb",
      morphemes: [prefix("suf-", "/sʌf/", "under; below", subAllomorphs), freeBase("fer", "/fər/", "to carry or bear")],
    },
  {
      spelling: "preheat",
      pronunciation: "/priːˈhiːt/",
      definition: "to heat before use or cooking",
      partOfSpeech: "verb",
      morphemes: [prefix("pre-", "/priː/", "before"), freeBase("heat", "/hiːt/", "to make warm or hot")],
    },
  {
      spelling: "collect",
      pronunciation: "/kəˈlɛkt/",
      definition: "to bring together",
      partOfSpeech: "verb",
      morphemes: [prefix("col-", "/kəl/", "together; with", conAllomorphs), freeBase("lect", "/lɛkt/", "to gather")],
    },
  {
      spelling: "far",
      pronunciation: "/fɑːr/",
      definition: "at a great distance",
      partOfSpeech: "adjective",
      morphemes: [freeBase("far", "/fɑːr/", "at a great distance", { name: "FAR", members: [{ spelling: "far", pronunciation: "/fɑːr/" }, { spelling: "further", pronunciation: "/ˈfərðər/" }, { spelling: "farther", pronunciation: "/ˈfɑːrðər/" }] })],
    },
  {
      spelling: "geography",
      pronunciation: "/dʒiˈɑːgrəfi/",
      definition: "the study of Earth's physical features",
      partOfSpeech: "noun",
      morphemes: [boundBase("geo-", "/dʒiːoʊ/", "Earth"), boundBase("-graphy", "/grəfi/", "writing or recording")],
    },
  {
      spelling: "bad",
      pronunciation: "/bæd/",
      definition: "of poor quality or undesirable",
      partOfSpeech: "adjective",
      morphemes: [freeBase("bad", "/bæd/", "of poor quality or undesirable", { name: "BAD", members: [{ spelling: "bad", pronunciation: "/bæd/" }, { spelling: "worse", pronunciation: "/wərs/" }, { spelling: "worst", pronunciation: "/wərst/" }] })],
    },
  {
      spelling: "psychopath",
      pronunciation: "/ˈsaɪkəpæθ/",
      definition: "a person with severe antisocial or violent traits",
      partOfSpeech: "noun",
      morphemes: [boundBase("psycho-", "/saɪkoʊ/", "mind"), boundBase("-path", "/pæθ/", "suffering or disorder")],
    },
  {
      spelling: "walks",
      pronunciation: "/wɔːks/",
      definition: "moves on foot",
      partOfSpeech: "verb",
      morphemes: [freeBase("walk", "/wɔːk/", "to move on foot"), suffix("-s", "/s/", "marks third-person singular present", "INFLECTIONAL", pluralAllomorphs)],
    },
  {
      spelling: "person",
      pronunciation: "/ˈpərsən/",
      definition: "an individual human being",
      partOfSpeech: "noun",
      morphemes: [freeBase("person", "/ˈpərsən/", "an individual human being", { name: "PERSON", members: [{ spelling: "person", pronunciation: "/ˈpərsən/" }, { spelling: "people", pronunciation: "/ˈpiːpəl/" }] })],
    },
  {
      spelling: "taller",
      pronunciation: "/ˈtɔːlər/",
      definition: "having greater height",
      partOfSpeech: "adjective",
      morphemes: [freeBase("tall", "/tɔːl/", "having great height"), suffix("-er", "/ər/", "forms the comparative", "INFLECTIONAL")],
    },
  {
      spelling: "contain",
      pronunciation: "/kənˈteɪn/",
      definition: "to hold or include",
      partOfSpeech: "verb",
      morphemes: [prefix("con-", "/kən/", "together; with", conAllomorphs), freeBase("tain", "/teɪn/", "to hold")],
    },
  {
      spelling: "washable",
      pronunciation: "/ˈwɑːʃəbəl/",
      definition: "able to be washed",
      partOfSpeech: "adjective",
      morphemes: [freeBase("wash", "/wɑːʃ/", "to clean with liquid"), suffix("-able", "/əbəl/", "able or suitable to be", "DERIVATIONAL", ableAllomorphs)],
    },
  {
      spelling: "be",
      pronunciation: "/biː/",
      definition: "to exist or have a specified state",
      partOfSpeech: "verb",
      morphemes: [freeBase("be", "/biː/", "to exist or have a specified state", { name: "BE", members: [{ spelling: "be", pronunciation: "/biː/" }, { spelling: "am", pronunciation: "/æm/" }, { spelling: "is", pronunciation: "/ɪz/" }, { spelling: "are", pronunciation: "/ɑːr/" }, { spelling: "was", pronunciation: "/wʌz/" }, { spelling: "were", pronunciation: "/wər/" }] })],
    },
  {
      spelling: "apologize",
      pronunciation: "/əˈpɑːlədʒaɪz/",
      definition: "to express regret for a wrong",
      partOfSpeech: "verb",
      morphemes: [freeBase("apolog", "/əˈpɑːlədʒ/", "to express regret"), suffix("-ize", "/aɪz/", "forms a verb meaning to make or become")],
    },
  {
      spelling: "irregular",
      pronunciation: "/ɪˈrɛgjələr/",
      definition: "not regular or consistent",
      partOfSpeech: "adjective",
      morphemes: [prefix("ir-", "/ɪr/", "not; a form of the negative prefix", negativePrefixAllomorphs), freeBase("regular", "/ˈrɛgjələr/", "following a pattern or rule")],
    },
  {
      spelling: "enable",
      pronunciation: "/ɪˈneɪbəl/",
      definition: "to make able or possible",
      partOfSpeech: "verb",
      morphemes: [prefix("en-", "/ɪn/", "to cause to be"), freeBase("able", "/ˈeɪbəl/", "having the ability")],
    },
  {
      spelling: "empower",
      pronunciation: "/ɪmˈpaʊər/",
      definition: "to give someone power or authority",
      partOfSpeech: "verb",
      morphemes: [prefix("em-", "/ɪm/", "to cause to be; to put into"), freeBase("power", "/ˈpaʊər/", "the ability to act or influence")],
    },
  {
      spelling: "pens",
      pronunciation: "/pɛnz/",
      definition: "more than one pen",
      partOfSpeech: "noun",
      morphemes: [freeBase("pen", "/pɛn/", "a writing instrument"), suffix("-s", "/z/", "marks a plural noun", "INFLECTIONAL", pluralAllomorphs)],
    },
  {
      spelling: "peaceful",
      pronunciation: "/ˈpiːsfəl/",
      definition: "quiet and free from conflict",
      partOfSpeech: "adjective",
      morphemes: [freeBase("peace", "/piːs/", "a state of calm or no conflict"), suffix("-ful", "/fəl/", "full of; characterized by")],
    },
  {
      spelling: "needed",
      pronunciation: "/ˈniːdɪd/",
      definition: "required or was necessary",
      partOfSpeech: "verb",
      morphemes: [freeBase("need", "/niːd/", "to require something"), suffix("-ed", "/ɪd/", "marks past tense or a past participle", "INFLECTIONAL", pastAllomorphs)],
    },
  {
      spelling: "illegal",
      pronunciation: "/ɪˈliːɡəl/",
      definition: "not allowed by law",
      partOfSpeech: "adjective",
      morphemes: [prefix("il-", "/ɪl/", "not; a form of the negative prefix", negativePrefixAllomorphs), freeBase("legal", "/ˈliːɡəl/", "permitted by law")],
    },
  {
      spelling: "highway",
      pronunciation: "/ˈhaɪweɪ/",
      definition: "a main public road",
      partOfSpeech: "noun",
      morphemes: [freeBase("high", "/haɪ/", "at a great height"), freeBase("way", "/weɪ/", "a route or road")],
    },
  {
      spelling: "impossible",
      pronunciation: "/ɪmˈpɑːsəbəl/",
      definition: "not able to happen or be done",
      partOfSpeech: "adjective",
      morphemes: [prefix("im-", "/ɪm/", "not; a form of the negative prefix", negativePrefixAllomorphs), freeBase("possible", "/ˈpɑːsəbəl/", "able to happen or be done")],
    },
  {
      spelling: "cats",
      pronunciation: "/kæts/",
      definition: "more than one cat",
      partOfSpeech: "noun",
      morphemes: [freeBase("cat", "/kæt/", "a small domesticated feline"), suffix("-s", "/s/", "marks a plural noun", "INFLECTIONAL", pluralAllomorphs)],
    },
  {
      spelling: "disagree",
      pronunciation: "/ˌdɪsəˈɡriː/",
      definition: "to have or express a different opinion",
      partOfSpeech: "verb",
      morphemes: [prefix("dis-", "/dɪs/", "not; opposite of"), freeBase("agree", "/əˈɡriː/", "to have the same opinion")],
    },
  {
      spelling: "sunflower",
      pronunciation: "/ˈsʌnflaʊər/",
      definition: "a tall plant with a large yellow flower head",
      partOfSpeech: "noun",
      morphemes: [freeBase("sun", "/sʌn/", "the star that gives Earth light"), freeBase("flower", "/ˈflaʊər/", "the reproductive part of a plant")],
    },
  {
      spelling: "inactive",
      pronunciation: "/ɪnˈæktɪv/",
      definition: "not active",
      partOfSpeech: "adjective",
      morphemes: [prefix("in-", "/ɪn/", "not; a form of the negative prefix", negativePrefixAllomorphs), freeBase("active", "/ˈæktɪv/", "engaged in action")],
    },
  {
      spelling: "subway",
      pronunciation: "/ˈsʌbweɪ/",
      definition: "an underground urban railway",
      partOfSpeech: "noun",
      morphemes: [prefix("sub-", "/sʌb/", "under; below", subAllomorphs), freeBase("way", "/weɪ/", "a route")],
    },
  {
      spelling: "creation",
      pronunciation: "/kriːˈeɪʃən/",
      definition: "the act or process of creating",
      partOfSpeech: "noun",
      morphemes: [freeBase("create", "/kriːˈeɪt/", "to bring something into existence"), suffix("-tion", "/ʃən/", "forms a noun for an act or process", "DERIVATIONAL", ionAllomorphs)],
    },
  {
      spelling: "coexist",
      pronunciation: "/ˌkoʊɪɡˈzɪst/",
      definition: "to exist together",
      partOfSpeech: "verb",
      morphemes: [prefix("co-", "/koʊ/", "together; with", conAllomorphs), freeBase("exist", "/ɪɡˈzɪst/", "to have being")],
    },
  {
      spelling: "eaten",
      pronunciation: "/ˈiːtən/",
      definition: "consumed as food",
      partOfSpeech: "verb",
      morphemes: [freeBase("eat", "/iːt/", "to consume food"), suffix("-en", "/ən/", "marks a past participle", "INFLECTIONAL")],
    },
  {
      spelling: "eating",
      pronunciation: "/ˈiːtɪŋ/",
      definition: "taking food into the mouth and swallowing it",
      partOfSpeech: "verb",
      morphemes: [freeBase("eat", "/iːt/", "to consume food"), suffix("-ing", "/ɪŋ/", "marks progressive aspect", "INFLECTIONAL")],
    },
  {
      spelling: "went",
      pronunciation: "/wɛnt/",
      definition: "past tense of go",
      partOfSpeech: "verb",
      morphemes: [freeBase("went", "/wɛnt/", "past tense of go", { name: "GO", members: [{ spelling: "go", pronunciation: "/goʊ/" }, { spelling: "went", pronunciation: "/wɛnt/" }] })],
    },
  {
      spelling: "go",
      pronunciation: "/goʊ/",
      definition: "to move or travel",
      partOfSpeech: "verb",
      morphemes: [freeBase("go", "/goʊ/", "to move or travel", { name: "GO", members: [{ spelling: "go", pronunciation: "/goʊ/" }, { spelling: "went", pronunciation: "/wɛnt/" }] })],
    },
  {
      spelling: "fastest",
      pronunciation: "/ˈfæstəst/",
      definition: "moving or occurring at the greatest speed",
      partOfSpeech: "adjective",
      morphemes: [freeBase("fast", "/fæst/", "moving or occurring quickly"), suffix("-est", "/əst/", "forms the superlative", "INFLECTIONAL")],
    },
  {
      spelling: "jumped",
      pronunciation: "/dʒʌmpt/",
      definition: "moved suddenly off the ground",
      partOfSpeech: "verb",
      morphemes: [freeBase("jump", "/dʒʌmp/", "to leap off the ground"), suffix("-ed", "/t/", "marks past tense or a past participle", "INFLECTIONAL", pastAllomorphs)],
    },
  {
      spelling: "dishes",
      pronunciation: "/ˈdɪʃɪz/",
      definition: "more than one dish",
      partOfSpeech: "noun",
      morphemes: [freeBase("dish", "/dɪʃ/", "a plate or serving container"), suffix("-es", "/ɪz/", "marks a plural noun", "INFLECTIONAL", pluralAllomorphs)],
    },
  {
      spelling: "undo",
      pronunciation: "/ʌnˈduː/",
      definition: "to reverse or cancel an action",
      partOfSpeech: "verb",
      morphemes: [prefix("un-", "/ʌn/", "reverse; remove"), freeBase("do", "/duː/", "to perform an action")],
    }

];
