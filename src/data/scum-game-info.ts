import type { GameOverview } from "@/domains/scum/game/types"
import { localized } from "@/shared/utils/localized"
import { juneUpdate, SCUM_OFFICIAL_RELEASE_DATE, VERSION_CHECKED_AT } from "./current-version.data"

export const scumGameOverview: GameOverview = {
  title: "SCUM",
  developer: "Gamepires",
  publisher: "Gamepires",
  platform: localized("PC (Steam, Windows)", "PC (Steam, Windows)"),
  genre: localized("오픈월드 생존", "Open-world survival"),
  releaseDate: SCUM_OFFICIAL_RELEASE_DATE,
  description: localized(
    "SCUM은 깊이 있는 캐릭터 커스터마이징이 어떤 죄수가 될지를 정하는 오픈월드 생존 게임입니다. 적대적인 섬에서 루팅·제작·사냥·건설·전투로 버텨야 하며, 모든 선택이 운명을 바꿀 수 있습니다.",
    "SCUM is an open-world survival game where deep character customisation decides the prisoner you become. Loot, craft, hunt, build and fight to outlast a hostile island where every choice can change your fate.",
  ),
  coreMechanics: [
    {
      id: "survival",
      name: localized("생존", "Survival"),
      description: localized("배고픔, 목마름, 피로, 체력 게이지를 관리합니다.", "Manage hunger, thirst, fatigue and health."),
      importance: "essential",
    },
    {
      id: "metabolism",
      name: localized("신진대사", "Metabolism"),
      description: localized("칼로리, 단백질, 지방, 탄수화물을 관리합니다.", "Manage calories, protein, fat and carbohydrates."),
      importance: "essential",
    },
    {
      id: "illness",
      name: localized("질병", "Illness"),
      description: localized("감염, 독, 질병을 치료하고 예방합니다.", "Treat and prevent infection, poisoning and disease."),
      importance: "important",
    },
    {
      id: "skills",
      name: localized("스킬", "Skills"),
      description: localized(
        "Strength, Constitution, Dexterity, Intelligence 능력치에 속한 스킬이 해당 행동으로 성장합니다.",
        "Skills under Strength, Constitution, Dexterity and Intelligence grow through the actions that use them.",
      ),
      importance: "important",
    },
    {
      id: "base-building",
      name: localized("기지 건설", "Base building"),
      description: localized("영역을 확보하고 건물을 지어 방어합니다.", "Claim an area, build structures and defend them."),
      importance: "important",
    },
    {
      id: "vehicles",
      name: localized("차량", "Vehicles"),
      description: localized("차량을 확보하고 수리하며 연료를 관리합니다.", "Acquire, repair and fuel vehicles."),
      importance: "optional",
    },
  ],

  locations: [
    {
      id: "beach",
      name: localized("시작 지역 (해변)", "Starting area (beach)"),
      tier: localized("뉴비 친화", "Newcomer friendly"),
      description: localized("초보자에게 맞는 안전한 해변 파밍 구역", "A safe beach loot zone for newcomers"),
      resources: [localized("물", "Water"), localized("음식", "Food"), localized("목재", "Wood"), localized("돌", "Stone")],
      threats: [localized("약한 좀비", "Weak zombies"), localized("동물", "Animals")],
      danger: 1,
    },
    {
      id: "farmland",
      name: localized("농장 지역", "Farmland"),
      tier: localized("초급 파밍", "Early looting"),
      description: localized("농경지와 시골 건물이 있는 지역", "Fields and rural buildings"),
      resources: [localized("곡물", "Grain"), localized("채소", "Vegetables"), localized("육류", "Meat")],
      threats: [localized("좀비", "Zombies"), localized("동물", "Animals")],
      danger: 2,
    },
    {
      id: "city",
      name: localized("도시 지역", "Cities"),
      tier: localized("중급 파밍", "Mid-tier looting"),
      description: localized("건물과 자동차, 좋은 아이템이 많은 지역", "Dense buildings, cars and better items"),
      resources: [localized("전자제품", "Electronics"), localized("총기", "Firearms"), localized("탄약", "Ammo"), localized("의약품", "Medicine")],
      threats: [localized("강한 좀비", "Stronger zombies")],
      danger: 3,
    },
    {
      id: "bunker",
      name: localized("벙커 (폐쇄된 군사 시설)", "Bunkers (sealed military sites)"),
      tier: localized("고급 파밍", "High-tier looting"),
      description: localized("방사능이 있는 높은 난이도의 지하 군사 시설", "High-difficulty underground military sites with radiation"),
      resources: [localized("고급 무기", "High-tier weapons"), localized("탄약", "Ammo"), localized("기술 장비", "Tech gear")],
      threats: [localized("정예 좀비", "Elite zombies")],
      danger: 4,
    },
    {
      id: "power-plant",
      name: localized("원전 (발전소)", "Nuclear power plant"),
      tier: localized("엔드게임", "Endgame"),
      description: localized("최고 난이도의 방사능 파밍 구역", "The hardest radiation loot zone"),
      resources: [localized("희귀 기술 부품", "Rare tech parts")],
      threats: [localized("방사능 좀비", "Irradiated zombies")],
      danger: 5,
    },
  ],
  weaponTypes: [
    {
      id: "melee",
      category: localized("근접 무기", "Melee"),
      examples: [localized("대검", "Greatsword"), localized("곡괭이", "Pickaxe"), localized("도끼", "Axe"), localized("나이프", "Knife")],
    },
    {
      id: "ranged",
      category: localized("원거리 무기", "Ranged"),
      examples: [localized("활", "Bow"), localized("석궁", "Crossbow"), localized("권총", "Handgun"), localized("소총", "Rifle"), localized("샷건", "Shotgun")],
    },
    {
      id: "explosives",
      category: localized("폭발물", "Explosives"),
      examples: [localized("수류탄", "Grenade"), localized("휴대용 폭탄", "Improvised explosive")],
    },
  ],
  animals: [
    localized("곰", "Bear"),
    localized("멧돼지", "Boar"),
    localized("닭", "Chicken"),
    localized("사슴", "Deer"),
    localized("당나귀", "Donkey"),
    localized("염소", "Goat"),
    localized("말", "Horse"),
    localized("토끼", "Rabbit"),
    localized("늑대", "Wolf"),
  ],
  meta: {
    sourceIds: ["source-scum-steam-store", "source-scum-wiki-gg", juneUpdate.sourceId],
    verificationStatus: "partial",
    knowledgeScope: "official-game-system",
    freshness: "patch-sensitive",
    checkedAt: VERSION_CHECKED_AT,
    reviewBefore: "2027-01-18T00:00:00Z",
    reviewReason: localized("다음 SCUM 업데이트 이후 시스템 변경 여부 확인", "Check system changes after the next SCUM update"),
  },
}
