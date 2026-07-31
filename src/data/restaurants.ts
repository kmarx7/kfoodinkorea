export type VerificationType = "official" | "platform" | "owner" | "unverified";
export type BusinessStatus = "open" | "closing-soon" | "temporary-closed";

export interface Menu {
  id: string;
  nameKo: string;
  nameLocal: string;
  description: string;
  price: number;
  vegan?: boolean;
  halal?: boolean;
  soldOut?: boolean;
  spicy?: boolean;
}

export interface Restaurant {
  id: string;
  nameKo: string;
  nameEn: string;
  nameLocal: string;
  country: string;
  region: string;
  flag: string;
  address: string;
  distanceKm: number;
  status: BusinessStatus;
  closesAt: string;
  operatorType: string;
  languages: string[];
  priceLevel: 1 | 2 | 3;
  image: string;
  imageAlt: string;
  heroMenu: string;
  summary: string;
  dietary: {
    halal: string;
    vegan: string;
  };
  verification: VerificationType;
  verificationLabel: string;
  verificationNote: string;
  certificationExpiring?: boolean;
  rating: number;
  reviewCount: number;
  coordinates: { x: number; y: number };
  menus: Menu[];
}

const images = {
  kebab:
    "https://images.unsplash.com/photo-1620167790054-de54f34308bb?auto=format&fit=crop&q=82&w=1600",
  ramen:
    "https://images.unsplash.com/photo-1711255357920-77ae0fef475b?auto=format&fit=crop&q=82&w=1600",
  ramenGreen:
    "https://images.unsplash.com/photo-1764158156827-0df193e9783c?auto=format&fit=crop&q=82&w=1600",
  pizza:
    "https://images.unsplash.com/photo-1660774658838-d90ea5aa940d?auto=format&fit=crop&q=82&w=1600",
  curry:
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=82&w=1600",
  asian:
    "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=82&w=1600",
};

function menus(
  id: string,
  country: string,
  items: Array<[string, string, number, Partial<Menu>?]>,
): Menu[] {
  return items.map(([nameKo, nameLocal, price, options], index) => ({
    id: `${id}-menu-${index + 1}`,
    nameKo,
    nameLocal,
    description: `${country}의 조리법과 향신료를 살린 대표 메뉴입니다.`,
    price,
    ...options,
  }));
}

export const restaurants: Restaurant[] = [
  {
    id: "restaurant-001",
    nameKo: "논나 마리아",
    nameEn: "Nonna Maria",
    nameLocal: "Trattoria Nonna Maria",
    country: "이탈리아",
    region: "시칠리아",
    flag: "🇮🇹",
    address: "서울 용산구 녹사평대로 40길 31",
    distanceKm: 1.2,
    status: "open",
    closesAt: "22:00",
    operatorType: "현지인 셰프 운영",
    languages: ["한국어", "English", "Italiano"],
    priceLevel: 2,
    image: images.pizza,
    imageAlt: "토마토와 치즈를 올린 이탈리아 피자",
    heroMenu: "시칠리아 레몬 파스타",
    summary: "팔레르모 출신 마리아 셰프가 가족 레시피로 만드는 작은 트라토리아",
    dietary: { halal: "일부 메뉴", vegan: "비건 메뉴 5개" },
    verification: "platform",
    verificationLabel: "플랫폼 현장 확인",
    verificationNote: "운영자 신원과 주방 정보를 2026년 7월에 확인했습니다.",
    rating: 4.8,
    reviewCount: 126,
    coordinates: { x: 42, y: 33 },
    menus: menus("restaurant-001", "이탈리아", [
      ["시칠리아 레몬 파스타", "Pasta al limone", 19000, { vegan: true }],
      ["부라타 마르게리타", "Pizza Margherita", 21000, { vegan: false }],
      ["가지 카포나타", "Caponata siciliana", 12000, { vegan: true }],
      ["오늘의 티라미수", "Tiramisù del giorno", 9000],
    ]),
  },
  {
    id: "restaurant-002",
    nameKo: "사프란 테이블",
    nameEn: "Saffron Table",
    nameLocal: "केसर टेबल",
    country: "인도",
    region: "라자스탄",
    flag: "🇮🇳",
    address: "서울 마포구 동교로 27길 18",
    distanceKm: 2.8,
    status: "open",
    closesAt: "21:30",
    operatorType: "현지인 가족 운영",
    languages: ["한국어", "English", "हिन्दी"],
    priceLevel: 2,
    image: images.curry,
    imageAlt: "향신료와 허브를 곁들인 인도 커리",
    heroMenu: "달 바티 추르마",
    summary: "자이푸르 가족의 채식 커리와 탄두리 요리를 만나는 곳",
    dietary: { halal: "할랄 육류 사용", vegan: "비건 메뉴 8개" },
    verification: "official",
    verificationLabel: "공식 할랄 인증",
    verificationNote: "한국이슬람교 중앙회 인증 정보를 확인했습니다.",
    certificationExpiring: true,
    rating: 4.7,
    reviewCount: 203,
    coordinates: { x: 30, y: 45 },
    menus: menus("restaurant-002", "인도", [
      ["달 바티 추르마", "दाल बाटी चूरमा", 17000, { vegan: true }],
      ["팔락 파니르", "पालक पनीर", 16000],
      ["탄두리 치킨", "तंदूरी चिकन", 21000, { halal: true, spicy: true }],
      ["알루 고비", "आलू गोभी", 15000, { vegan: true }],
    ]),
  },
  {
    id: "restaurant-003",
    nameKo: "라호르 키친",
    nameEn: "Lahore Kitchen",
    nameLocal: "لاہور کچن",
    country: "파키스탄",
    region: "펀자브",
    flag: "🇵🇰",
    address: "서울 용산구 우사단로 10길 7",
    distanceKm: 3.1,
    status: "closing-soon",
    closesAt: "20:30",
    operatorType: "파키스탄인 셰프",
    languages: ["한국어", "English", "اردو"],
    priceLevel: 2,
    image: images.kebab,
    imageAlt: "납작빵과 구운 고기를 담은 케밥 플래터",
    heroMenu: "치킨 카라히",
    summary: "라호르식 강한 불맛과 향신료를 살린 할랄 가정식",
    dietary: { halal: "전 메뉴 할랄", vegan: "채식 메뉴 3개" },
    verification: "official",
    verificationLabel: "공식 할랄 인증",
    verificationNote: "유효한 할랄 인증서 원본을 플랫폼에서 확인했습니다.",
    rating: 4.9,
    reviewCount: 88,
    coordinates: { x: 52, y: 48 },
    menus: menus("restaurant-003", "파키스탄", [
      ["치킨 카라히", "چکن کڑاہی", 22000, { halal: true, spicy: true }],
      ["비프 니하리", "بیف نہاری", 19000, { halal: true }],
      ["달 차나", "دال چنا", 14000, { vegan: true }],
      ["시크 케밥", "سیخ کباب", 18000, { halal: true }],
    ]),
  },
  {
    id: "restaurant-004",
    nameKo: "서안 면관",
    nameEn: "Xi'an Noodle House",
    nameLocal: "西安面馆",
    country: "중국",
    region: "산시성",
    flag: "🇨🇳",
    address: "서울 광진구 아차산로 31길 12",
    distanceKm: 4.6,
    status: "open",
    closesAt: "23:00",
    operatorType: "현지인 부부 운영",
    languages: ["한국어", "中文"],
    priceLevel: 1,
    image: images.asian,
    imageAlt: "고기와 채소를 곁들인 아시아 면 요리",
    heroMenu: "유포면",
    summary: "매일 반죽해 넓게 뽑는 산시성식 비앙비앙면 전문점",
    dietary: { halal: "정보 미확인", vegan: "채식면 선택 가능" },
    verification: "owner",
    verificationLabel: "운영자 제공 정보",
    verificationNote: "매장 운영자가 직접 입력했으며 플랫폼 검토 전입니다.",
    rating: 4.6,
    reviewCount: 54,
    coordinates: { x: 70, y: 31 },
    menus: menus("restaurant-004", "중국", [
      ["유포면", "油泼面", 11000, { vegan: true, spicy: true }],
      ["비앙비앙 우육면", "牛肉𰻝𰻝面", 13000],
      ["양고기 물만두", "羊肉水饺", 10000],
      ["량피", "凉皮", 8000, { vegan: true, soldOut: true }],
    ]),
  },
  {
    id: "restaurant-005",
    nameKo: "키타노 라멘",
    nameEn: "Kitano Ramen",
    nameLocal: "北野ラーメン",
    country: "일본",
    region: "홋카이도",
    flag: "🇯🇵",
    address: "서울 성동구 연무장길 44",
    distanceKm: 5.0,
    status: "temporary-closed",
    closesAt: "임시휴무",
    operatorType: "삿포로 출신 셰프",
    languages: ["한국어", "日本語"],
    priceLevel: 2,
    image: images.ramen,
    imageAlt: "달걀과 파를 올린 따뜻한 일본 라멘",
    heroMenu: "삿포로 미소라멘",
    summary: "홋카이도 된장과 직접 뽑은 면으로 만드는 진한 미소라멘",
    dietary: { halal: "해당 없음", vegan: "비건 라멘 1개" },
    verification: "platform",
    verificationLabel: "플랫폼 현장 확인",
    verificationNote: "시설 보수로 8월 4일까지 임시휴무입니다.",
    rating: 4.7,
    reviewCount: 141,
    coordinates: { x: 63, y: 58 },
    menus: menus("restaurant-005", "일본", [
      ["삿포로 미소라멘", "札幌味噌ラーメン", 14000],
      ["쇼유 라멘", "醤油ラーメン", 13000],
      ["비건 탄탄멘", "ヴィーガン担々麺", 15000, { vegan: true, spicy: true }],
      ["자가제 교자", "自家製餃子", 7000, { soldOut: true }],
    ]),
  },
  {
    id: "restaurant-006",
    nameKo: "사마르칸트 블루",
    nameEn: "Samarkand Blue",
    nameLocal: "Samarqand Moviy",
    country: "우즈베키스탄",
    region: "사마르칸트",
    flag: "🇺🇿",
    address: "안산 단원구 다문화길 18",
    distanceKm: 31.2,
    status: "open",
    closesAt: "22:30",
    operatorType: "현지인 가족 운영",
    languages: ["한국어", "Oʻzbekcha", "Русский"],
    priceLevel: 2,
    image: images.kebab,
    imageAlt: "구운 고기와 밥을 함께 낸 중앙아시아 요리",
    heroMenu: "사마르칸트 플로프",
    summary: "커다란 카잔 솥에서 천천히 익히는 우즈베크 잔칫상",
    dietary: { halal: "전 메뉴 할랄", vegan: "샐러드류" },
    verification: "platform",
    verificationLabel: "플랫폼 서류 확인",
    verificationNote: "육류 납품서와 운영자 정보를 확인했습니다.",
    rating: 4.8,
    reviewCount: 67,
    coordinates: { x: 24, y: 61 },
    menus: menus("restaurant-006", "우즈베키스탄", [
      ["사마르칸트 플로프", "Samarqand palovi", 17000, { halal: true }],
      ["양고기 샤슬릭", "Qoʻy goʻshti shashlik", 16000, { halal: true }],
      ["라그만", "Lagʻmon", 15000, { halal: true }],
      ["아치추크 샐러드", "Achichuk", 7000, { vegan: true }],
    ]),
  },
  {
    id: "restaurant-007",
    nameKo: "울란바토르 키친",
    nameEn: "Ulaanbaatar Kitchen",
    nameLocal: "Улаанбаатар Гал Тогоо",
    country: "몽골",
    region: "울란바토르",
    flag: "🇲🇳",
    address: "서울 중구 을지로 16길 9",
    distanceKm: 2.4,
    status: "open",
    closesAt: "21:00",
    operatorType: "몽골인 운영",
    languages: ["한국어", "Монгол"],
    priceLevel: 1,
    image: images.asian,
    imageAlt: "고기와 채소를 볶아 낸 따뜻한 한 접시",
    heroMenu: "허르헉",
    summary: "초원식 고기 요리를 서울 도심에서 담백하게 풀어낸 식당",
    dietary: { halal: "정보 미확인", vegan: "해당 없음" },
    verification: "unverified",
    verificationLabel: "인증 정보 미확인",
    verificationNote: "식이·인증 자료가 아직 제출되지 않았습니다.",
    rating: 4.4,
    reviewCount: 39,
    coordinates: { x: 47, y: 67 },
    menus: menus("restaurant-007", "몽골", [
      ["허르헉", "Хорхог", 26000],
      ["초이완", "Цуйван", 12000],
      ["보즈", "Бууз", 9000],
      ["수테차", "Сүүтэй цай", 4000],
    ]),
  },
  {
    id: "restaurant-008",
    nameKo: "사이공 모닝",
    nameEn: "Saigon Morning",
    nameLocal: "Sài Gòn Buổi Sáng",
    country: "베트남",
    region: "호찌민",
    flag: "🇻🇳",
    address: "서울 관악구 관악로 14길 22",
    distanceKm: 6.7,
    status: "open",
    closesAt: "21:30",
    operatorType: "현지인 셰프 운영",
    languages: ["한국어", "Tiếng Việt"],
    priceLevel: 1,
    image: images.ramenGreen,
    imageAlt: "신선한 채소를 풍성하게 올린 쌀국수",
    heroMenu: "분보후에",
    summary: "아침마다 끓이는 맑은 육수와 직접 기른 허브가 중심인 베트남 식당",
    dietary: { halal: "일부 메뉴", vegan: "비건 쌀국수" },
    verification: "owner",
    verificationLabel: "운영자 제공 정보",
    verificationNote: "원재료 정보는 운영자가 제공했습니다.",
    rating: 4.6,
    reviewCount: 109,
    coordinates: { x: 35, y: 28 },
    menus: menus("restaurant-008", "베트남", [
      ["분보후에", "Bún bò Huế", 13000, { spicy: true }],
      ["소고기 쌀국수", "Phở bò", 12000],
      ["비건 쌀국수", "Phở chay", 12000, { vegan: true }],
      ["반미 티트", "Bánh mì thịt", 8500, { soldOut: true }],
    ]),
  },
  {
    id: "restaurant-009",
    nameKo: "반콕 나이트",
    nameEn: "Bangkok Night",
    nameLocal: "กรุงเทพไนท์",
    country: "태국",
    region: "이산",
    flag: "🇹🇭",
    address: "서울 영등포구 도림로 39길 11",
    distanceKm: 7.1,
    status: "open",
    closesAt: "00:00",
    operatorType: "이산 출신 셰프",
    languages: ["한국어", "ไทย", "English"],
    priceLevel: 2,
    image: images.asian,
    imageAlt: "허브와 고기를 볶아 낸 태국식 요리",
    heroMenu: "쏨땀 타이",
    summary: "맵기와 산미가 또렷한 태국 동북부 길거리 음식",
    dietary: { halal: "해당 없음", vegan: "조정 가능" },
    verification: "platform",
    verificationLabel: "플랫폼 현장 확인",
    verificationNote: "메뉴와 운영자 정보를 현장에서 확인했습니다.",
    rating: 4.7,
    reviewCount: 76,
    coordinates: { x: 75, y: 73 },
    menus: menus("restaurant-009", "태국", [
      ["쏨땀 타이", "ส้มตำไทย", 11000, { vegan: true, spicy: true }],
      ["가이양", "ไก่ย่าง", 18000],
      ["팟 카파오", "ผัดกะเพรา", 13000, { spicy: true }],
      ["카오니아오 마무앙", "ข้าวเหนียวมะม่วง", 9000, { vegan: true }],
    ]),
  },
  {
    id: "restaurant-010",
    nameKo: "히말라야 달밧",
    nameEn: "Himalaya Dal Bhat",
    nameLocal: "हिमालय दाल भात",
    country: "네팔",
    region: "포카라",
    flag: "🇳🇵",
    address: "서울 종로구 종로 12길 15",
    distanceKm: 1.9,
    status: "open",
    closesAt: "21:30",
    operatorType: "네팔인 가족 운영",
    languages: ["한국어", "नेपाली", "English"],
    priceLevel: 1,
    image: images.curry,
    imageAlt: "노란 달과 채소 커리를 함께 차린 네팔 식사",
    heroMenu: "네팔 가정식 달밧",
    summary: "매일 달라지는 반찬과 렌틸콩으로 차리는 포카라식 집밥",
    dietary: { halal: "할랄 닭고기", vegan: "비건 세트 가능" },
    verification: "official",
    verificationLabel: "공식 서류 확인",
    verificationNote: "할랄 육류 공급업체 증빙을 확인했습니다.",
    certificationExpiring: true,
    rating: 4.8,
    reviewCount: 94,
    coordinates: { x: 56, y: 21 },
    menus: menus("restaurant-010", "네팔", [
      ["네팔 가정식 달밧", "दाल भात", 15000, { vegan: true }],
      ["치킨 모모", "चिकन म:म:", 10000, { halal: true }],
      ["알루 타마", "आलु तामा", 13000, { vegan: true }],
      ["셀 로티", "सेल रोटी", 7000, { vegan: true }],
    ]),
  },
  {
    id: "restaurant-011",
    nameKo: "아나톨리아 오븐",
    nameEn: "Anatolia Oven",
    nameLocal: "Anadolu Fırını",
    country: "튀르키예",
    region: "가지안테프",
    flag: "🇹🇷",
    address: "서울 용산구 보광로 60길 14",
    distanceKm: 3.4,
    status: "closing-soon",
    closesAt: "21:00",
    operatorType: "현지인 베이커 운영",
    languages: ["한국어", "Türkçe", "English"],
    priceLevel: 2,
    image: images.kebab,
    imageAlt: "빵과 구운 채소를 곁들인 튀르키예 케밥",
    heroMenu: "아다나 케밥",
    summary: "참나무 화덕과 직접 굽는 피데가 있는 아나톨리아 식탁",
    dietary: { halal: "전 메뉴 할랄", vegan: "메제 6종" },
    verification: "official",
    verificationLabel: "공식 할랄 인증",
    verificationNote: "2027년 2월까지 유효한 인증을 확인했습니다.",
    rating: 4.9,
    reviewCount: 178,
    coordinates: { x: 67, y: 42 },
    menus: menus("restaurant-011", "튀르키예", [
      ["아다나 케밥", "Adana kebabı", 22000, { halal: true, spicy: true }],
      ["크이말르 피데", "Kıymalı pide", 17000, { halal: true }],
      ["이맘 바일드", "İmam bayıldı", 13000, { vegan: true }],
      ["바클라바", "Baklava", 9000],
    ]),
  },
  {
    id: "restaurant-012",
    nameKo: "뭄바이 티핀",
    nameEn: "Mumbai Tiffin",
    nameLocal: "मुंबई टिफिन",
    country: "인도",
    region: "마하라슈트라",
    flag: "🇮🇳",
    address: "안산 단원구 원곡로 27",
    distanceKm: 30.8,
    status: "open",
    closesAt: "22:00",
    operatorType: "현지인 부부 운영",
    languages: ["한국어", "मराठी", "हिन्दी"],
    priceLevel: 1,
    image: images.curry,
    imageAlt: "여러 향신료 커리를 담은 인도식 한상",
    heroMenu: "바다 파브",
    summary: "뭄바이의 빠르고 활기찬 티핀 문화를 안산에서 만나는 곳",
    dietary: { halal: "정보 미확인", vegan: "비건 메뉴 7개" },
    verification: "unverified",
    verificationLabel: "인증 정보 미확인",
    verificationNote: "할랄 관련 증빙이 아직 등록되지 않았습니다.",
    rating: 4.5,
    reviewCount: 45,
    coordinates: { x: 18, y: 38 },
    menus: menus("restaurant-012", "인도", [
      ["바다 파브", "वडा पाव", 8000, { vegan: true, spicy: true }],
      ["파브 바지", "पाव भाजी", 11000, { vegan: true }],
      ["치킨 비리야니", "चिकन बिरयानी", 15000],
      ["마살라 도사", "मसाला डोसा", 12000, { vegan: true, soldOut: true }],
    ]),
  },
];

export const countries = Array.from(
  new Map(restaurants.map((restaurant) => [restaurant.country, restaurant.flag])).entries(),
).map(([name, flag]) => ({ name, flag }));

export const featuredRestaurants = restaurants.slice(0, 6);

export function getRestaurant(id: string) {
  return restaurants.find((restaurant) => restaurant.id === id);
}

export const reviewQueue = [
  {
    id: "review-001",
    restaurant: "아나톨리아 오븐",
    owner: "Emre Kaya",
    type: "신규 매장",
    submittedAt: "2026.07.30",
    risk: "보통",
    status: "검수 대기",
  },
  {
    id: "review-002",
    restaurant: "히말라야 달밧",
    owner: "Suman Gurung",
    type: "인증 갱신",
    submittedAt: "2026.07.29",
    risk: "높음",
    status: "만료 임박",
  },
  {
    id: "review-003",
    restaurant: "사이공 모닝",
    owner: "Linh Nguyễn",
    type: "메뉴 변경",
    submittedAt: "2026.07.28",
    risk: "낮음",
    status: "검수 대기",
  },
  {
    id: "review-004",
    restaurant: "서안 면관",
    owner: "Li Wei",
    type: "식이 정보",
    submittedAt: "2026.07.27",
    risk: "보통",
    status: "보완 요청",
  },
];
