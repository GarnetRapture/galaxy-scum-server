import type { GalaxySpecificTip, OnboardingStep } from "@/domains/scum/beginner/types"
import type { VerifiableContentMeta } from "@/shared/types"
import { GALAXY_SERVER } from "@/shared/types/constants"
import { localized } from "@/shared/utils/localized"
import { augustUpdate, julyUpdate, juneUpdate, octoberUpdate, VERSION_CHECKED_AT } from "./current-version.data"
import { scumSkillGroups } from "./scum-wiki-hub.data"
import { INITIAL_SOURCE_CHECKED_AT } from "./source-registry.data"

const GALAXY_SOURCE_ID = "source-galaxy-server-local-2026-07-05"
const STEAM_STORE_SOURCE_ID = "source-scum-steam-store"
const WIKI_SOURCE_ID = "source-scum-wiki-gg"

function onboardingMeta(
  sourceIds: string[],
  knowledgeScope: VerifiableContentMeta["knowledgeScope"],
  checkedAt: string = VERSION_CHECKED_AT,
): VerifiableContentMeta {
  return {
    sourceIds,
    verificationStatus: "partial",
    knowledgeScope,
    freshness: "patch-sensitive",
    checkedAt,
    reviewBefore: "2027-01-18T00:00:00Z",
    reviewReason: localized("SCUM 패치와 갤럭시 공지 변경 여부 확인", "Check for SCUM patch and Galaxy notice changes"),
  }
}

export const onboardingSteps: OnboardingStep[] = [
  {
    id: "getting-started",
    step: 0,
    title: localized("게임 시작하기", "Getting started"),
    duration: localized("설치", "Install"),
    objectives: [
      localized("Steam에서 SCUM을 구매하고 설치합니다.", "Buy and install SCUM on Steam."),
      localized("서버 목록에서 KOR_PVE로 갤럭시 서버를 찾습니다.", "Find Galaxy Server by searching KOR_PVE in the server list."),
      localized("캐릭터를 만들고 스폰 위치를 고릅니다.", "Create a character and pick a spawn location."),
    ],
    sections: [
      {
        heading: localized("서버 선택", "Choosing the server"),
        items: [
          localized("서버 목록에서 갤럭시 또는 KOR_를 검색합니다.", "Search the server list for 갤럭시 or KOR_."),
          localized(`정확한 방제: ${GALAXY_SERVER.ROOM_TITLE}`, `Exact room title: ${GALAXY_SERVER.ROOM_TITLE}`),
        ],
      },
      {
        heading: localized("튜토리얼", "Tutorial"),
        items: [
          localized(
            "메인 메뉴의 TUTORIAL에서 TEC1 Conditioning Facility로 들어가 이동·은신·제작·치료·전투를 먼저 연습할 수 있습니다.",
            "Select TUTORIAL from the main menu to practise movement, stealth, crafting, treatment and combat in the TEC1 Conditioning Facility first.",
          ),
        ],
      },
      {
        heading: localized("캐릭터 생성", "Character creation"),
        items: [
          localized("New Character를 선택합니다.", "Select New Character."),
          localized("외형을 정합니다.", "Customise the appearance."),
          localized("스폰 위치를 고르며, 해변이나 도시를 권장합니다.", "Pick a spawn location; the beach or a city is recommended."),
        ],
      },
    ],
    tips: [
      localized("첫 시작은 해변이나 도시에서 하는 것이 안전합니다.", "Starting on the beach or in a city is the safest first spawn."),
      localized("캐릭터를 만들고 월드에 들어가면 이 단계가 끝납니다.", "This step ends once your character enters the world."),
    ],
    meta: onboardingMeta([GALAXY_SOURCE_ID, julyUpdate.sourceId], "beginner-guide"),
  },
  {
    id: "first-30-minutes",
    step: 1,
    title: localized("첫 30분 생존", "First 30 minutes"),
    duration: localized("첫날", "Day 1"),
    objectives: [
      localized("배고픔, 목마름, 피로 상태를 확인합니다.", "Check your hunger, thirst and fatigue."),
      localized("깨끗한 물을 찾습니다.", "Find clean water."),
      localized("음식을 찾습니다.", "Find food."),
      localized("피난처를 찾습니다.", "Find shelter."),
    ],
    sections: [
      {
        heading: localized("상태 확인", "Checking your status"),
        items: [
          localized(
            "화면 하단 좌측에서 배고픔(음식 아이콘), 목마름(물 아이콘), 피로(별 아이콘) 게이지를 확인합니다.",
            "Check the hunger (food icon), thirst (water icon) and fatigue (star icon) gauges at the bottom left of the screen.",
          ),
        ],
      },
      {
        heading: localized("1순위: 깨끗한 물", "Priority 1: clean water"),
        items: [
          localized("호수나 강으로 이동합니다.", "Head to a lake or river."),
          localized("물통을 찾아 물을 담습니다.", "Find a water container and fill it."),
          localized("물을 끓여서 안전하게 마십니다.", "Boil water before drinking it."),
        ],
      },
      {
        heading: localized("2순위: 음식", "Priority 2: food"),
        items: [
          localized("농가 근처에서 곡물과 채소를 모읍니다.", "Gather grain and vegetables around farmhouses."),
          localized("베리와 과일을 채집합니다.", "Forage berries and fruit."),
          localized(
            "동물 사체에서 고기를 얻되, 사체가 근처 포식자를 끌어들일 수 있으니 오래 머물지 않습니다.",
            "Harvest meat from carcasses, but don't linger since a carcass can draw nearby predators.",
          ),
        ],
      },
      {
        heading: localized("3순위: 첫날 밤 전 피난처", "Priority 3: shelter before the first night"),
        items: [
          localized("버려진 집이나 건물을 찾습니다.", "Find an abandoned house or building."),
          localized("불을 피울 재료를 모읍니다.", "Collect materials to start a fire."),
        ],
      },
      {
        heading: localized("첫 밤 버티기", "Surviving the first night"),
        items: [
          localized("집 안에 들어가 자리를 잡습니다.", "Get inside a house and settle in."),
          localized("불 가까이에 있으면 체력 회복이 빨라집니다.", "Health recovers faster near a fire."),
          localized("문을 닫아 좀비 침입을 막습니다.", "Close the doors to keep zombies out."),
        ],
      },
    ],
    tips: [
      localized("물을 가장 먼저 챙기세요.", "Put water first."),
      localized("밤이 되기 전에 반드시 안전한 장소를 찾으세요.", "Find a safe place before night falls."),
      localized("처음에는 좀비와 싸우지 마세요.", "Avoid fighting zombies at first."),
    ],
    meta: onboardingMeta([STEAM_STORE_SOURCE_ID, juneUpdate.sourceId], "beginner-guide"),
  },
  {
    id: "settling-in",
    step: 2,
    title: localized("초기 정착", "Settling in"),
    duration: localized("1~3일", "Days 1–3"),
    objectives: [
      localized("웰컴팩을 받습니다.", "Claim the welcome pack."),
      localized("캠프파이어를 설치합니다.", "Build a campfire."),
      localized("기본 자원을 모읍니다.", "Gather basic resources."),
    ],
    sections: [
      {
        heading: localized("웰컴팩 수령 (갤럭시 서버 전용)", "Welcome pack (Galaxy Server only)"),
        items: [
          localized("게임 메뉴에서 웰컴팩(Welcome Pack) 항목을 찾아 기본 아이템을 받습니다.", "Find the Welcome Pack entry in the game menu and claim the starter items."),
        ],
      },
      {
        heading: localized("웰컴팩 구성", "Welcome pack contents"),
        items: [
          localized("기본 도구 (나이프, 도끼, 망치)", "Basic tools (knife, axe, hammer)"),
          localized("기본 음식과 물", "Basic food and water"),
          localized("기본 의약품", "Basic medical supplies"),
          localized("기본 건설 재료", "Basic building materials"),
        ],
      },
      {
        heading: localized("캠프파이어와 요리", "Campfire and cooking"),
        items: [
          localized("나뭇가지와 건초를 모읍니다.", "Collect sticks and hay."),
          localized("평탄한 지면에 캠프파이어를 설치합니다.", "Place the campfire on flat ground."),
          localized("물을 끓이고 음식을 조리합니다.", "Boil water and cook food."),
          localized(
            "6월 업데이트 이후 즉흥 요리 4종은 요리책 없이 만들 수 있습니다.",
            "Since the June Update, 4 improvised recipes need no cooking book.",
          ),
          localized(
            "8월 업데이트 이후 요리 메뉴의 Hands로 장비 없이 샐러드와 샌드위치를 만들 수 있습니다.",
            "Since the August Update, the Hands option makes salads and sandwiches without equipment.",
          ),
        ],
      },
      {
        heading: localized("기본 자원 (우선순위)", "Basic resources by priority"),
        items: [
          localized("나뭇가지 (연료와 건설재)", "Sticks (fuel and building)"),
          localized("돌 (도구와 건설)", "Stones (tools and building)"),
          localized("천 조각 (붕대와 옷)", "Rags (bandages and clothing)"),
          localized("감자와 곡물 (음식)", "Potatoes and grain (food)"),
          localized("약초 (치료)", "Herbs (treatment)"),
        ],
      },
    ],
    tips: [
      localized("웰컴팩은 갤럭시 서버만의 혜택입니다.", "The welcome pack is a Galaxy Server perk."),
      localized("캠프파이어 근처에서 쉬면 체력 회복이 빨라집니다.", "Resting near a campfire speeds up recovery."),
      localized("나뭇가지는 계속 필요하니 자주 모으세요.", "You will keep needing sticks, so gather them often."),
    ],
    meta: onboardingMeta([GALAXY_SOURCE_ID, juneUpdate.sourceId, augustUpdate.sourceId], "beginner-guide"),
  },
  {
    id: "learning-basics",
    step: 3,
    title: localized("초급 기술 습득", "Learning the basics"),
    duration: localized("3~7일", "Days 3–7"),
    objectives: [
      localized("스킬 체계를 이해합니다.", "Understand the skill system."),
      localized("첫 번째 도구를 만듭니다.", "Craft your first tool."),
      localized("기본 집을 짓습니다.", "Build a basic shelter."),
    ],
    sections: [
      {
        heading: localized("능력치별 스킬 (Scum Wiki 기준)", "Skills by attribute (Scum Wiki)"),
        items: scumSkillGroups,
      },
      {
        heading: localized("스킬 성장", "Skill growth"),
        items: [
          localized("관련 행동을 할 때마다 해당 스킬 경험치가 쌓입니다.", "Each related action adds experience to its skill."),
          localized("스킬 레벨이 오를수록 더 나은 아이템을 만들 수 있습니다.", "Higher skill levels let you craft better items."),
        ],
      },
      {
        heading: localized("첫 번째 도구: 돌 도끼", "First tool: stone axe"),
        items: [
          localized("재료: 나뭇가지 2개, 돌 1개", "Materials: 2 sticks, 1 stone"),
          localized("인벤토리의 제작 메뉴에서 만듭니다.", "Craft it from the inventory crafting menu."),
          localized("나무를 베고 좀비를 상대할 때 씁니다.", "Use it to chop wood and fight zombies."),
        ],
      },
      {
        heading: localized("기본 집 짓기", "Building a basic shelter"),
        items: [
          localized("안전하고 물과 가까운 위치를 고릅니다.", "Pick a safe spot close to water."),
          localized("기초(Foundation)를 놓습니다.", "Lay a Foundation."),
          localized("벽(Wall)을 세웁니다.", "Raise Walls."),
          localized("문(Door)을 답니다.", "Fit a Door."),
          localized("창(Window)을 만듭니다.", "Add Windows."),
          localized("침대(Bed)를 만들어 저장 지점을 정합니다.", "Build a Bed to set your save point."),
          localized(
            "갤럭시에서는 도로와 파밍지에서 떨어진 곳에만 짓고, 기지 밖 건축물은 금지입니다.",
            "On Galaxy, build only away from roads and loot zones; structures outside the base are forbidden.",
          ),
        ],
      },
    ],
    tips: [
      localized("스킬 경험치는 그 스킬을 쓰는 행동으로 오릅니다.", "Skill experience rises through actions that use the skill."),
      localized("집을 지으면 진행이 훨씬 편해집니다.", "A shelter makes progress much easier."),
      localized("침대는 저장 지점이므로 꼭 만드세요.", "A bed is your save point, so build one."),
    ],
    meta: onboardingMeta([WIKI_SOURCE_ID, GALAXY_SOURCE_ID, STEAM_STORE_SOURCE_ID], "beginner-guide"),
  },
  {
    id: "deeper-survival",
    step: 4,
    title: localized("생존의 깊이", "Deeper survival"),
    duration: localized("1주일 이상", "Week 1+"),
    objectives: [
      localized("신진대사 체계를 이해합니다.", "Understand metabolism."),
      localized("부상과 질병을 관리합니다.", "Manage injuries and illness."),
      localized("더 나은 도구를 만듭니다.", "Craft better tools."),
    ],
    sections: [
      {
        heading: localized("신진대사", "Metabolism"),
        items: [
          localized("Hunger (배고픔): 음식을 먹어 채웁니다.", "Hunger: refill it by eating."),
          localized("Thirst (목마름): 깨끗한 물을 마십니다.", "Thirst: drink clean water."),
          localized("Fatigue (피로): 잠을 자 회복합니다.", "Fatigue: recover by sleeping."),
          localized("Health (체력): 부상을 치료합니다.", "Health: treat your injuries."),
          localized("각 게이지가 낮아지면 최대 체력이 줄어듭니다.", "Low gauges reduce your maximum health."),
          localized(
            "8월 업데이트 이후 식단이 소화 에너지와 피로·부상·질병 대응에 더 큰 영향을 주므로 고르게 먹습니다.",
            "Since the August Update, diet weighs more on digestion energy and on handling exhaustion, injuries and sickness, so eat a balanced diet.",
          ),
        ],
      },
      {
        heading: localized("부상 관리", "Treating injuries"),
        items: [
          localized("베인 상처: 붕대로 치료합니다.", "Cuts: treat them with bandages."),
          localized("골절: 부목을 씁니다.", "Fractures: use a splint."),
          localized("질병: 약으로 치료합니다.", "Illness: treat it with medicine."),
        ],
      },
      {
        heading: localized("향상된 도구", "Better tools"),
        items: [
          localized("철 도끼 (더 효율적)", "Iron axe (more efficient)"),
          localized("화살 (사냥 시작)", "Arrows (start hunting)"),
          localized("가죽 갑옷 (보호)", "Leather armour (protection)"),
        ],
      },
    ],
    tips: [
      localized("게이지를 너무 낮게 두면 질병에 걸릴 수 있습니다.", "Letting gauges drop too low can make you sick."),
      localized("상태를 자주 확인하세요.", "Check your status often."),
      localized("부상은 빨리 치료할수록 좋습니다.", "Treat injuries as early as possible."),
    ],
    meta: onboardingMeta([STEAM_STORE_SOURCE_ID, augustUpdate.sourceId], "beginner-guide"),
  },
  {
    id: "intermediate",
    step: 5,
    title: localized("중급 활동", "Intermediate activities"),
    duration: localized("2주일 이상", "Week 2+"),
    objectives: [
      localized("사냥과 낚시를 시작합니다.", "Start hunting and fishing."),
      localized("갤럭시 서버에서 차량 지원을 신청합니다.", "Request vehicle support on Galaxy Server."),
      localized("중급 건설을 시작합니다.", "Start intermediate building."),
    ],
    sections: [
      {
        heading: localized("사냥", "Hunting"),
        items: [
          localized("활이나 총으로 동물을 사냥합니다.", "Hunt animals with a bow or a gun."),
          localized(
            "동물은 생물군계 개체군과 시간대에 따라 오픈월드에 나타나며, 사냥 미니게임 없이 직접 추적해 잡습니다.",
            "Animals roam the open world by biome population and time of day, and you track them down directly with no hunting minigame.",
          ),
          localized(
            "Hunter's Grotto의 Master Hunter가 변이 동물을 대상으로 한 상위 퀘스트를 줍니다.",
            "The Master Hunter at the Hunter's Grotto offers higher-tier quests that target mutant animals.",
          ),
        ],
      },
      {
        heading: localized("낚시", "Fishing"),
        items: [
          localized("낚싯대로 물고기를 잡아 식량을 늘립니다.", "Catch fish with a rod to widen your food supply."),
          localized(
            "큰 물고기일수록 강하게 저항하니 HUD에서 줄 장력과 미끼 상태를 확인합니다.",
            "Bigger fish fight harder, so watch line tension and bait condition on the HUD.",
          ),
          localized("3단계 Fishing Quests와 서버 리더보드가 있습니다.", "Three tiers of Fishing Quests and a server leaderboard are available."),
        ],
      },
      {
        heading: localized("차량 지원 (갤럭시 서버)", "Vehicle support (Galaxy Server)"),
        items: [
          localized("디스코드 문의 채널에서 차량 지원을 신청합니다.", "Request vehicle support in the Discord support channel."),
          localized("차량을 받으면 이동과 운반이 빨라지고 먼 파밍지에 갈 수 있습니다.", "A vehicle speeds up travel and hauling and opens distant loot zones."),
          localized(
            "갤럭시에서는 10일마다 시동을 걸고 움직여야 차량이 삭제되지 않습니다.",
            "On Galaxy, start and move the vehicle every 10 days so it is not deleted.",
          ),
        ],
      },
      {
        heading: localized("중급 건설", "Intermediate building"),
        items: [
          localized("더 큰 집을 짓습니다.", "Build a larger base."),
          localized("저장소를 설치합니다.", "Add storage."),
          localized("벽을 강화합니다.", "Reinforce the walls."),
        ],
      },
    ],
    tips: [
      localized("차량이 있으면 이동이 훨씬 효율적입니다.", "A vehicle makes travel far more efficient."),
      localized("관련 스킬은 사냥을 자주 할수록 오릅니다.", "Related skills rise the more you hunt."),
      localized("디스코드 문의 채널을 활용하세요.", "Use the Discord support channel."),
    ],
    meta: onboardingMeta([GALAXY_SOURCE_ID, juneUpdate.sourceId, julyUpdate.sourceId, octoberUpdate.sourceId], "beginner-guide"),
  },
  {
    id: "advanced",
    step: 6,
    title: localized("고급 콘텐츠", "Advanced content"),
    duration: localized("3주일 이상", "Week 3+"),
    objectives: [
      localized("벙커를 탐험합니다.", "Explore bunkers."),
      localized("고급 파밍지에 도전합니다.", "Take on high-tier loot zones."),
      localized("엔드게임을 준비합니다.", "Prepare for the endgame."),
    ],
    sections: [
      {
        heading: localized("변이 동물과 연구 시설", "Mutant animals and the research facility"),
        items: [
          localized("섬 특정 지역에 더 강한 변이 사슴·멧돼지·늑대가 나타납니다.", "Tougher mutant deer, boar and wolves appear in specific locations."),
          localized(
            "TEC1 Research Facility는 Research Facility Keycard 1장으로 그룹 전체가 들어가는 지하 시설이며, 10분 퍼지가 끝나기 전에 빠져나와야 합니다.",
            "The TEC1 Research Facility admits a whole group with one Research Facility Keycard, and you must get out before the ten-minute purge ends.",
          ),
        ],
      },
      {
        heading: localized("벙커 (Abandoned Bunker)", "Abandoned Bunker"),
        items: [
          localized("위치: 맵 곳곳의 폐쇄된 군사 시설", "Location: sealed military sites across the map"),
          localized("보상: 고급 무기, 탄약, 전자제품", "Rewards: high-tier weapons, ammo and electronics"),
          localized("위험도: 높음", "Danger: high"),
          localized("필요: 자물쇠 해제 스킬", "Requires: lockpicking skill"),
          localized("갤럭시에서는 벙커 안쪽 브레너 사격과 참마도 사용이 금지입니다.", "On Galaxy, shooting Brenner inside bunkers and katana use are forbidden."),
        ],
      },
      {
        heading: localized("원전 (Power Plant)", "Power Plant"),
        items: [
          localized("위치: 맵의 발전소 지역", "Location: the power plant area"),
          localized("보상: 기술 아이템과 희귀 부품", "Rewards: tech items and rare parts"),
          localized("위험도: 매우 높음", "Danger: very high"),
          localized("필요: 방사능 방호 장비", "Requires: radiation protection gear"),
          localized("갤럭시에서는 원전 빠루 사용과 옥상 비행기 주차가 금지입니다.", "On Galaxy, crowbars at the nuclear plant and parking aircraft on its roof are forbidden."),
        ],
      },
      {
        heading: localized("드라이버 파밍지", "Screwdriver loot zones"),
        items: [
          localized("용도: 자물쇠를 여는 도구를 확보합니다.", "Purpose: secure tools for opening locks."),
          localized("중요성: 벙커 진입에 필요합니다.", "Importance: needed to enter bunkers."),
          localized("갤럭시에서는 40드라이버 파밍지를 한 턴에 한 곳만 씁니다.", "On Galaxy, use only one 40-screwdriver zone per rotation."),
        ],
      },
      {
        heading: localized("주말 이벤트", "Weekend events"),
        items: [
          localized("디스코드 공지사항을 확인합니다.", "Check the Discord announcements."),
          localized("이벤트에 참여합니다.", "Join the events."),
          localized("추가 경험치와 보상을 얻습니다.", "Earn extra experience and rewards."),
        ],
      },
    ],
    tips: [
      localized("고급 파밍지는 위험하지만 보상이 큽니다.", "High-tier loot zones are dangerous but rewarding."),
      localized("팀원과 함께 도전하면 더 안전합니다.", "Going in with your squad is safer."),
      localized("주말 이벤트는 빠르게 끝나니 놓치지 마세요.", "Weekend events end quickly, so don't miss them."),
    ],
    meta: onboardingMeta([GALAXY_SOURCE_ID, julyUpdate.sourceId, augustUpdate.sourceId], "beginner-guide"),
  },
]

const galaxyTipMeta = onboardingMeta([GALAXY_SOURCE_ID], "server-local-policy", INITIAL_SOURCE_CHECKED_AT)

export const galaxySpecificTips: GalaxySpecificTip[] = [
  {
    id: "welcome-pack",
    category: localized("웰컴팩", "Welcome pack"),
    tips: [
      localized("게임 메뉴에서 웰컴팩을 꼭 받으세요.", "Make sure to claim the welcome pack from the game menu."),
      localized("웰컴팩 아이템은 초기 생존에 매우 중요합니다.", "Welcome pack items matter a lot for early survival."),
      localized("웰컴팩을 받은 뒤 로그아웃했다가 다시 로그인하면 안 됩니다.", "Do not log out and back in after claiming the welcome pack."),
    ],
    meta: galaxyTipMeta,
  },
  {
    id: "vehicle-rental",
    category: localized("차량 렌트", "Vehicle rental"),
    tips: [
      localized("디스코드 문의 채널에서 차량 지원을 신청하세요.", "Request vehicle support in the Discord support channel."),
      localized("차량은 무료로 제공됩니다.", "Vehicles are provided free of charge."),
      localized("새 차량을 살 때만 기존 차량을 반납하면 됩니다.", "Return the rental only when you buy a new vehicle."),
    ],
    meta: galaxyTipMeta,
  },
  {
    id: "newbie-care",
    category: localized("뉴비 케어", "Newbie care"),
    tips: [
      localized("신규 유저 지원으로 기본 적응 흐름을 안내받을 수 있습니다.", "Newcomer support walks you through the basics."),
      localized("디스코드에서 뉴비 케어를 신청하세요.", "Request newbie care on Discord."),
      localized("게임에 적응할 때까지 지원합니다.", "Support continues until you settle in."),
    ],
    meta: galaxyTipMeta,
  },
  {
    id: "discord",
    category: localized("디스코드", "Discord"),
    tips: [
      localized("모든 운영 업무는 디스코드에서 처리합니다.", "All server administration runs through Discord."),
      localized("질문은 #뉴비질문 채널에 남기세요.", "Post questions in the #뉴비질문 channel."),
      localized("주말 이벤트는 #이벤트 채널에 공지됩니다.", "Weekend events are announced in the #이벤트 channel."),
    ],
    meta: galaxyTipMeta,
  },
  {
    id: "experience-event",
    category: localized("경험치 이벤트", "Experience event"),
    tips: [
      localized("경험치 이벤트 기간에 스킬을 올리면 빠르게 성장합니다.", "Raising skills during an experience event speeds up growth."),
      localized("신규 유저는 이 기간을 최대한 활용하세요.", "New players should make the most of it."),
      localized("진행 여부는 디스코드 공지에서 확인하세요.", "Check the Discord announcements for whether one is running."),
    ],
    meta: galaxyTipMeta,
  },
]
