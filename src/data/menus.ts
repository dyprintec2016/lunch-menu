export type MenuId =
  | 'malatang'
  | 'tteokmanduguk'
  | 'bibimbap'
  | 'dakgalbi'
  | 'kalguksu'
  | 'donkatsu'
  | 'tteokbokki'
  | 'samgyeopsal'
  | 'jjajangmyeon'
  | 'ramyeon';

export interface LunchMenu {
  id: MenuId;
  name: string;
  emoji: string;
  category: string;
  mood: string;
  description: string;
  pairing: string;
  imageSrc?: string;
  accentBg: string;
  accentStroke: string;
}

export const LUNCH_MENUS: readonly LunchMenu[] = [
  {
    id: 'malatang',
    name: '마라탕',
    emoji: '🌶️',
    category: '중식',
    mood: '얼얼하고 중독적',
    description: '알싸한 마라 국물로 스트레스 해소!',
    pairing: '꿔바로우, 단무지',
    imageSrc: '/src/assets/images/food_malatang_1797939386873.jpg',
    accentBg: '#FEF0EC',
    accentStroke: '#C23B26',
  },
  {
    id: 'tteokmanduguk',
    name: '떡만두국',
    emoji: '🥟',
    category: '한식',
    mood: '따뜻하고 든든함',
    description: '따뜻한 국물에 떡과 만두가 듬뿍!',
    pairing: '배추김치, 깍두기',
    imageSrc: '/src/assets/images/food_tteokmanduguk_1797939388321.jpg',
    accentBg: '#F9F5EB',
    accentStroke: '#9A6B2F',
  },
  {
    id: 'bibimbap',
    name: '비빔밥',
    emoji: '🍚',
    category: '한식',
    mood: '균형 잡힌 식사',
    description: '신선한 나물로 균형 잡힌 한 끼!',
    pairing: '맑은 된장국, 백김치',
    imageSrc: '/src/assets/images/food_bibimbap_1797938705589.jpg',
    accentBg: '#EEF7F0',
    accentStroke: '#2E7D4F',
  },
  {
    id: 'dakgalbi',
    name: '닭갈비',
    emoji: '🍗',
    category: '한식',
    mood: '매콤달콤한 철판',
    description: '매콤한 닭갈비로 오후 힘 충전!',
    pairing: '막국수, 깻잎쌈',
    imageSrc: '/src/assets/images/food_dakgalbi_1797939387687.jpg',
    accentBg: '#FEF1EB',
    accentStroke: '#B83F22',
  },
  {
    id: 'kalguksu',
    name: '칼국수',
    emoji: '🍜',
    category: '면 요리',
    mood: '따뜻하고 담백함',
    description: '따뜻하고 쫄깃한 면 한 그릇!',
    pairing: '배추겉절이, 만두',
    imageSrc: '/src/assets/images/food_kalguksu_1797938707674.jpg',
    accentBg: '#F3F5F9',
    accentStroke: '#3F5678',
  },
  {
    id: 'donkatsu',
    name: '돈가스',
    emoji: '🍛',
    category: '일식',
    mood: '바삭한 식감',
    description: '바삭하고 든든한 실패 없는 메뉴!',
    pairing: '양배추 샐러드, 우동',
    imageSrc: '/src/assets/images/food_donkatsu_1797938708463.jpg',
    accentBg: '#FAF2E8',
    accentStroke: '#B46421',
  },
  {
    id: 'tteokbokki',
    name: '떡볶이',
    emoji: '🍢',
    category: '분식',
    mood: '매콤달콤 쫄깃함',
    description: '매콤달콤한 양념에 쫄깃한 떡!',
    pairing: '튀김 모둠, 어묵국물',
    imageSrc: '/src/assets/images/food_tteokbokki_1797939388471.jpg',
    accentBg: '#FEEFEC',
    accentStroke: '#C83A26',
  },
  {
    id: 'samgyeopsal',
    name: '삼겹살',
    emoji: '🥓',
    category: '한식',
    mood: '고소하고 푸짐함',
    description: '노릇하게 구운 고기로 기분 전환!',
    pairing: '된장찌개, 상추쌈',
    imageSrc: '/src/assets/images/food_samgyeopsal_1797939389763.jpg',
    accentBg: '#F8F1EA',
    accentStroke: '#8C4E2B',
  },
  {
    id: 'jjajangmyeon',
    name: '짜장면',
    emoji: '🍝',
    category: '중식',
    mood: '진한 감칠맛',
    description: '진한 소스에 기분 좋은 한 그릇!',
    pairing: '탕수육, 단무지',
    imageSrc: '/src/assets/images/food_jjajangmyeon_1797938853579.jpg',
    accentBg: '#F4F2F0',
    accentStroke: '#4A403A',
  },
  {
    id: 'ramyeon',
    name: '라면',
    emoji: '🍲',
    category: '분식',
    mood: '얼큰하고 간편함',
    description: '얼큰하고 꼬들꼬들한 면 한 그릇!',
    pairing: '김밥, 배추김치',
    imageSrc: '/src/assets/images/food_ramyeon_1797939390915.jpg',
    accentBg: '#FEF1ED',
    accentStroke: '#C63D24',
  },
] as const;
