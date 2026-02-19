
export interface ProductOption {
  id: string;
  name: string;
  price: number;
  image: string;
  desc: string;
}

export interface ProductModel {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  basePrice: number;
  features: string[];
  options: ProductOption[];
}

export interface ProductCategory {
  id: string;
  name: string; // 로터리, 수직, 수평, 기타
  englishName: string; // Rotary, Vertical, Horizontal, Others
  description: string;
  image: string;
  models: ProductModel[];
}

export const productCategories: ProductCategory[] = [
  {
    id: "rotary",
    name: "로터리",
    englishName: "Rotary",
    description: "정밀한 회전 제어로 복잡한 공정을 단순화하는 로터리 시스템",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/sbQAHgFzAqkbZyQQ.png",
    models: [
      {
        id: "rotary-4p",
        name: "TB-ROT-4",
        tagline: "소형 로터리 포장기",
        description: "내용물 구분 없이 다양한 제품을 포장할 수 있는 소형 로터리 시스템입니다. 좁은 공간에서도 효율적인 작업이 가능합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/RhUwZfwfvEJkBSdG.png",
        basePrice: 35000000,
        features: ["소형 모델", "내용물 구분 없음", "최대 40bags/min", "전력 3KW"],
        options: []
      },
      {
        id: "rotary-6p",
        name: "TB-ROT-6",
        tagline: "중형 로터리 포장기",
        description: "생산성과 공간 효율의 균형을 맞춘 중형 모델입니다. 다양한 포장 규격을 지원합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
        basePrice: 57000000,
        features: ["중형 모델", "내용물 구분 없음", "고속 처리", "안정적인 구동"],
        options: []
      },
      {
        id: "rotary-8p",
        name: "TB-ROT-8",
        tagline: "대형 로터리 포장기",
        description: "대량 생산에 최적화된 대형 로터리 시스템입니다. 최고의 내구성과 처리 속도를 자랑합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
        basePrice: 75000000,
        features: ["대형 모델", "내용물 구분 없음", "최대 생산성", "정밀 제어"],
        options: []
      },
      {
        id: "rotary-ze240rpf",
        name: "TB-ROT-240RPF",
        tagline: "분말 전용 로터리",
        description: "미세 분말 포장에 특화된 로터리 시스템입니다. 분진 발생을 최소화하고 정량 충진을 보장합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/lHoNeChSUcMgQEIs.jpg",
        basePrice: 0,
        features: [
          "모델명: ZE-240RPF",
          "포장 폭: 80 ~ 240 mm",
          "포장 길이: 100 ~ 350 mm",
          "포장 속도: 분당 10 ~ 45봉",
          "충전 정밀도: ±1% (제품별 기준)",
          "전원 사양: 380V / 50·60Hz / 5KW",
          "공기 공급: 0.6 MPa"
        ],
        options: []    },
      {
        id: "rotary-ze240rpw",
        name: "TB-ROT-240RPW",
        tagline: "큰 알갱이 전용 로터리",
        description: "큰 알갱이 형태의 제품을 손상 없이 포장하는 시스템입니다. 과립, 견과류 등에 적합합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
        basePrice: 0,
        features: [
          "모델명: ZE-240RPW",
          "포장 가능 봉투 폭: 80–240 mm",
          "포장 가능 봉투 길이: 100–350 mm",
          "포장 속도: 10–45 bag/min",
          "충전 정밀도: ±1% (제품별 상이)",
          "전원: 380V, 50/60Hz, 5KW",
          "공기 압력: 0.6 MPa"
        ],
        options: []
      },
      {
        id: "rotary-ze240rpl",
        name: "TB-ROT-240RPL",
        tagline: "액상 전용 로터리",
        description: "액체 및 점성 제품을 위한 로터리 포장기입니다. 누수 없는 완벽한 실링을 제공합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
        basePrice: 0,
        features: [
          "모델명: ZE-240RPL",
          "포장 가능 봉투 폭: 80–240 mm",
          "포장 가능 봉투 길이: 100–350 mm",
          "포장 속도: 10–45 bag/min",
          "충전 정밀도: ±1% (제품별 상이)",
          "전원: 380V, 50/60Hz, 5KW",
          "공기 압력: 0.6 MPa"
        ],
        options: []
      }
    ]
  },
  {
    id: "vertical",
    name: "수직",
    englishName: "Vertical",
    description: "공간 효율을 극대화하는 수직 이송 및 가공 시스템",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/lHoNeChSUcMgQEIs.jpg",
    models: [
      {
        id: "vertical-gh140bf",
        name: "TB-VPF1-140F",
        tagline: "분말형 수직 포장기",
        description: "제일 작은 기본형 수직 포장기로, 분말 제품 포장에 최적화되어 있습니다. (15P)",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/IawLszUyxCarbBAt.jpg",
        basePrice: 0,
        features: [
          "모델명: GH140BF",
          "열 수: 단열 (Single Lane)",
          "충전 제품: 분말 (Powder)",
          "충전 범위: 최대 50ml",
          "충전 방식: 스크류(오거, Auger) 방식",
          "최대 생산 속도: 분당 35포 (35 bags/min)",
          "제대(포장) 크기: 길이 50~180mm / 폭 17~65mm",
          "필름 폭: 최대 140mm",
          "실링 방식: 배면실링 / 측면실링 (Stick Bag)",
          "전원 사양: 1N+PE / 50Hz / AC220V / 4KW",
          "공기 소모량: 0.8 MPa / 0.8㎥/min",
          "크기: 1385 × 918 × 2005 mm",
          "중량: 300 kg"
        ],
        options: []
      },
      {
        id: "vertical-gh140bk",
        name: "TB-VPF1-140K",
        tagline: "알갱이형 수직 포장기",
        description: "제일 작은 기본형 수직 포장기로, 알갱이 제품 포장에 최적화되어 있습니다. (15P)",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/dzOncksDrkywNGvx.jpg",
        basePrice: 0,
        features: [
          "모델명: GH140BK",
          "열 수: 단열 (Single Lane)",
          "충전 제품: 과립 (Granule)",
          "충전 범위: 최대 50ml",
          "충전 방식: 계량컵 방식 (Volumetric Cup)",
          "최대 생산 속도: 분당 35포 (35 bags/min)",
          "제대(포장) 크기: 길이 50~180mm / 폭 17~65mm",
          "필름 폭: 최대 140mm",
          "실링 방식: 배면실링 / 측면실링 (Stick Bag)",
          "전원 사양: 1N+PE / 50Hz / AC220V / 3KW",
          "공기 소모량: 0.8 MPa / 0.8㎥/min",
          "크기: 1385 × 918 × 2005 mm",
          "중량: 300 kg"
        ],
        options: []
      },
      {
        id: "vertical-gh140by",
        name: "TB-VPF1-140Y",
        tagline: "액상형 수직 포장기",
        description: "제일 작은 기본형 수직 포장기로, 액상 제품 포장에 최적화되어 있습니다. (15P)",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/ZceAuqNslsIMXcig.jpg",
        basePrice: 0,
        features: [
          "모델명: GH140BY",
          "열 수: 단열 (Single Lane)",
          "충전 제품: 액체 (Liquid)",
          "충전 범위: 최대 50ml",
          "충전 방식: 액체 펌프 방식 (Pump)",
          "최대 생산 속도: 분당 35포 (35 bags/min)",
          "제대(포장) 크기: 길이 50~180mm / 폭 17~65mm",
          "필름 폭: 최대 140mm",
          "실링 방식: 배면실링 / 측면실링 (Stick Bag)",
          "전원 사양: 1N+PE / 50Hz / AC220V / 3KW",
          "공기 소모량: 0.8 MPa / 0.8㎥/min",
          "크기: 1385 × 918 × 2005 mm",
          "중량: 300 kg"
        ],
        options: []
      }
    ]
  },
  {
    id: "horizontal",
    name: "수평",
    englishName: "Horizontal",
    description: "광범위한 작업 영역을 커버하는 고정밀 수평 가공 및 이송 시스템",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/ZgwUtYQjORoHQBro.jpg",
    models: [
      {
        id: "horizontal-bg250bd",
        name: "TB-HPF-250",
        tagline: "구형 기본 수평기",
        description: "검증된 성능의 구형 기본 수평 포장기입니다. 안정적인 작동을 보장합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/ZgwUtYQjORoHQBro.jpg",
        basePrice: 0,
        features: ["구형 기본 모델", "안정성", "내구성"],
        options: []
      },
      {
        id: "horizontal-bg1000",
        name: "TB-HPF-1000-350",
        tagline: "신형 기본 수평기",
        description: "최신 기술이 적용된 신형 기본 수평 포장기입니다. 향상된 효율과 편의성을 제공합니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/ZgwUtYQjORoHQBro.jpg",
        basePrice: 0,
        features: ["신형 기본 모델", "고효율", "사용자 편의성"],
        options: []
      }
    ]
  },
  {
    id: "others",
    name: "기타",
    englishName: "Others",
    description: "특수 목적 및 기타 다양한 포장 솔루션",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
    models: [
      {
        id: "others-ze160hpf",
        name: "TB-HDP-160HPF",
        tagline: "분말형 기타 포장기",
        description: "특수 목적용 분말 포장 솔루션입니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
        basePrice: 0,
        features: [
          "모델명: ZE-160HPF",
          "포장 가능 봉투 폭: 70–160 mm",
          "포장 가능 봉투 길이: 80–190 mm",
          "포장 속도: 10–40 bag/min",
          "충전 정밀도: ±1% (제품별 상이)",
          "전원: 220V, 50/60Hz, 4KW",
          "공기 압력: 0.6 MPa"
        ],
        options: []
      },
      {
        id: "others-ze160hpv",
        name: "TB-HDP-160HPV",
        tagline: "작은 알갱이형 기타 포장기",
        description: "작은 알갱이 제품을 위한 특수 포장 솔루션입니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
        basePrice: 0,
        features: [
          "모델명: ZE-160HPV",
          "포장 가능 봉투 폭: 70–160 mm",
          "포장 가능 봉투 길이: 80–190 mm",
          "포장 속도: 10–40 bag/min",
          "충전 정밀도: ±1% (제품별 상이)",
          "전원: 220V, 50/60Hz, 4KW",
          "공기 압력: 0.6 MPa"
        ],
        options: []
      },
      {
        id: "others-ze160hpl",
        name: "TB-HDP-160HPL",
        tagline: "액상형 기타 포장기",
        description: "액상 제품을 위한 특수 포장 솔루션입니다.",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg",
        basePrice: 0,
        features: [
          "모델명: ZE-160HPL",
          "포장 가능 봉투 폭: 70–160 mm",
          "포장 가능 봉투 길이: 80–190 mm",
          "포장 속도: 10–40 bag/min",
          "충전 정밀도: ±1% (제품별 상이)",
          "전원: 220V, 50/60Hz, 4KW",
          "공기 압력: 0.6 MPa"
        ],
        options: []
      },
      {
        id: "others-hmdh320sg",
        name: "TB-FFP-H320SG",
        tagline: "특수 포장기 (08P)",
        description: "다양한 요구사항을 충족하는 특수 포장기입니다. (08P)",
        image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/cPTfQVMoyXfpOdXk.png",
        basePrice: 0,
        features: [
          "모델명: HMD-H320SG (맞춤 제작 가능, 다대 연결 가능)",
          "포장 속도: 90–95 bag/min",
          "포장 대상 크기: 40–85 mm",
          "최대 필름 폭: 320 mm",
          "기계 크기: 2310 × 810 × 1700 mm",
          "전원: 1.8KW, 220V, 50Hz",
          "포장 재질: 클링 필름",
          "기계 중량: 260 kg"
        ],
        options: []
      }
    ]
  }
];
