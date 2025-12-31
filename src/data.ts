export interface Question {
  id: number;
  question: string;
  a: { text: string; type: "E" | "I" | "S" | "N" | "T" | "F" | "P" | "J" };
  b: { text: string; type: "E" | "I" | "S" | "N" | "T" | "F" | "P" | "J" };
}

export interface Result {
  id: string;
  name: string;
  desc: string;
  match: string;
  mbti: string;
  image: string;
}

export const questions: Question[] = [
  { id: 1, question: "새로운 사람들과의 만남이 예정되어 있을 때 당신은?", a: { text: "새로운 인연은 언제나 설렌다", type: "E" }, b: { text: "기력이 벌써 빨리는 기분이다", type: "I" } },
  { id: 2, question: "처음 본 사람이 당신에게 길을 물어본다면?", a: { text: "친절하고 상세하게 알려준다", type: "E" }, b: { text: "핵심만 빠르게 말하고 자리를 뜬다", type: "I" } },
  { id: 3, question: "당신의 가방 속 정돈 상태는?", a: { text: "무엇이 어디 있는지 정확히 안다", type: "J" }, b: { text: "필요한 걸 찾으려면 한참 뒤져야 한다", type: "P" } },
  { id: 4, question: "친구가 갑자기 울면서 전화를 했다면?", a: { text: "무슨 일이야? 왜 울어? (원인 파악)", type: "T" }, b: { text: "많이 힘들었구나.. (일단 공감)", type: "F" } },
  { id: 5, question: "길을 가다 예쁜 꽃을 발견했을 때?", a: { text: "그냥 '꽃이 피었네' 하고 지나간다", type: "S" }, b: { text: "누군가에게 선물해주고 싶다는 상상을 한다", type: "N" } },
  { id: 6, question: "여행 계획을 세울 때 당신은?", a: { text: "시간 단위로 일정을 짠다", type: "J" }, b: { text: "비행기 표만 끊고 일단 떠난다", type: "P" } },
  { id: 7, question: "당신의 말투는 주로?", a: { text: "단호하고 논리적인 편", type: "T" }, b: { text: "부드럽고 감정적인 편", type: "F" } },
  { id: 8, question: "나를 표현하는 단어는?", a: { text: "현실적이고 실용적인", type: "S" }, b: { text: "창의적이고 이상적인", type: "N" } },
  { id: 9, question: "주말 저녁, 갑작스러운 번개 모임 제안에?", a: { text: "그래! 어디서 볼까?", type: "E" }, b: { text: "미안, 오늘은 좀 쉬고 싶어", type: "I" } },
  { id: 10, question: "업무나 숙제를 할 때 당신은?", a: { text: "미리미리 끝내야 마음이 편하다", type: "J" }, b: { text: "마감 직전의 스릴을 즐긴다", type: "P" } },
  { id: 11, question: "드라마를 볼 때 당신은?", a: { text: "내용의 개연성을 따진다", type: "T" }, b: { text: "주인공의 감정에 몰입해 눈물을 흘린다", type: "F" } },
  { id: 12, question: "나의 미래에 대해 생각할 때?", a: { text: "구체적인 자산 계획이나 커리어 등을 생각한다", type: "S" }, b: { text: "자유롭게 살아가는 내 모습을 꿈꾼다", type: "N" } }
];

export const results: Result[] = [
  { id: "ESTJ", name: "청량한 시트러스 향", desc: "깔끔하고 시원시원한 당신! 리더십이 넘치며 첫인상부터 신뢰감을 주는 타입이에요.", match: "우디 향", mbti: "ESTJ", image: "/images/ESTJ.png" },
  { id: "ISTJ", name: "단정한 비누 향", desc: "차분하고 깨끗한 느낌! 정직하고 책임감 있는 모습이 상대방에게 편안함을 줍니다.", match: "블랙티 향", mbti: "ISTJ", image: "/images/ISTJ.png" },
  { id: "ENFP", name: "달콤한 바닐라 향", desc: "어디서든 밝게 빛나는 당신! 다정하고 친근한 매력으로 주변 사람들을 행복하게 만들어요.", match: "페퍼민트 향", mbti: "ENFP", image: "/images/ENFP.png" },
  { id: "INFP", name: "은은한 라벤더 향", desc: "몽글몽글한 감성의 소유자. 조용하지만 깊은 내면의 따뜻함이 향기처럼 번져나가요.", match: "머스크 향", mbti: "INFP", image: "/images/INFP.png" },
  { id: "ENTP", name: "톡 쏘는 페퍼민트 향", desc: "지루함은 못 참아! 톡톡 튀는 아이디어와 솔직한 매력이 상대방의 정신을 번쩍 들게 하네요.", match: "시더우드 향", mbti: "ENTP", image: "/images/ENTP.png" },
  { id: "INTP", name: "신비로운 인센스 향", desc: "독특하고 지적인 분위기. 쉽게 다가가기 어렵지만 알수록 깊은 매력에 빠져들게 됩니다.", match: "아쿠아 향", mbti: "INTP", image: "/images/INTP.png" },
  { id: "ESFP", name: "화려한 장미 향", desc: "주인공은 나야 나! 사람들의 시선을 한몸에 받는 화려하고 사교적인 첫인상을 가졌어요.", match: "비누 향", mbti: "ESFP", image: "/images/ESFP.png" },
  { id: "ISFP", name: "포근한 머스크 향", desc: "따뜻하고 부드러운 인상. 상대방의 말을 잘 들어주며 조용히 곁을 지켜주는 든든한 사람이에요.", match: "라벤더 향", mbti: "ISFP", image: "/images/ISFP.png" },
  { id: "ENTJ", name: "단단한 시더우드 향", desc: "카리스마 있고 주관이 뚜렷한 사람. 당신의 확신 있는 모습에 사람들은 강한 매력을 느껴요.", match: "시트러스 향", mbti: "ENTJ", image: "/images/ENTJ.png" },
  { id: "INFJ", name: "깊은 블랙티 향", desc: "우아하고 세련된 분위기. 상대방의 마음을 꿰뚫어 보는 듯한 깊은 눈빛이 인상적이에요.", match: "시더우드 향", mbti: "INFJ", image: "/images/INFJ.png" },
  { id: "ESFJ", name: "상큼한 베리 향", desc: "모두를 챙기는 따뜻한 마음씨. 당신의 밝은 에너지는 주변을 금방 환하게 만듭니다.", match: "샌달우드 향", mbti: "ESFJ", image: "/images/ESFJ.png" },
  { id: "ISFJ", name: "차분한 샌달우드 향", desc: "안정감 있고 배려심 넘치는 타입. 당신의 사려 깊은 행동은 첫 만남부터 신뢰를 쌓게 해요.", match: "베리 향", mbti: "ISFJ", image: "/images/ISFJ.png" }
];