import cups from "@/assets/memory_cups.jpg.asset.json";
import fireworks from "@/assets/memory_fireworks.jpg.asset.json";
import hands from "@/assets/memory_hands.jpg.asset.json";
import rain from "@/assets/memory_rain.jpg.asset.json";
import sparklers from "@/assets/memory_sparklers.jpg.asset.json";
import song from "@/assets/our_song.mp3.asset.json";

/** Everything the gift says and shows. Swap these values for the real texts, photos and song. */
export const gift = {
  year: 2027,
  password: "2027",
  passwordHint: "السنة التي سنبدأها معاً",
  title: "حكايتنا",
  recipient: "𝓱💞𝓫♥️💍",
  sender: "عمرو",
  letterTitle: "إلى من جعلت أيامي أجمل",
  letter: [
    "في آخر ليلة من هذا العام، أردتُ أن أتوقف لحظة وأقول لكِ: شكراً.",
    "شكراً لأنكِ كنتِ الأمان حين ضاقت بي الأيام، والضحكة حين أثقلتني الهموم، والسند الذي لم يتأخر يوماً. كل تفصيلة صغيرة بيننا صارت ذكرى أعتزّ بها، وكل لحظة قضيناها معاً علّمتني أن السعادة الحقيقية ببساطة هي وجودكِ.",
    "أتمنى أن يحمل العام الجديد لكِ كل ما تمنّيتِه من نجاح وراحة بال وفرح لا ينتهي، وأن نبدأه يداً بيد كما وعدنا.",
    "كل عام وأنتِ أجمل ما في حياتي، وكل عام وحكايتنا تكبر.",
  ],
  song: {
    title: "لحن حكايتنا",
    artist: "مقطوعة بيانو هادئة",
    url: song.url,
  },
  memories: [
    { src: hands.url, caption: "يدكِ في يدي… وكفى" },
    { src: fireworks.url, caption: "في حضنكِ تبدأ الدنيا" },
    { src: rain.url, caption: "مطر، ومظلة واحدة، ونحن" },
    { src: cups.url, caption: "قهوتان وحديث لا ينتهي" },
    { src: sparklers.url, caption: "أجمل الذكريات معكِ" },
  ],
  wish: "وعدٌ مني: عامٌ مليء بالطمأنينة والنجاح، وسفرة جميلة نصنع فيها ذكريات جديدة سوياً ✨",
  finalWord:
    "كل عام وأنتِ بخير يا أغلى الناس. أسأل الله أن يجعل عامكِ القادم بدايةً لأجمل أيام حياتكِ، وأن تتحقق فيه كل أحلامكِ، وأن أكون دائماً بجانبكِ في كل خطوة.",
  reasons: [
    "لأن وجودكِ جعل هذا العام أجمل وأهدأ بكثير",
    "على كل ضحكة صادقة جمعتنا",
    "لوقوفكِ بجانبي في الأيام الصعبة قبل السهلة",
    "لأنكِ تمنحينني الطمأنينة بكلمة واحدة",
    "ولأنني معكِ أصير نسخةً أفضل من نفسي",
  ],
} as const;

export type Memory = (typeof gift.memories)[number];
