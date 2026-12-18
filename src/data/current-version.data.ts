import type { KnowledgeSection, VersionKnowledge } from "@/domains/galaxy-server/content/types"
import type {
  GameVersion,
  ServerSettingChange,
  VersionChangelog,
  VersionFeature,
  VersionInfo,
} from "@/domains/scum/version/types"
import type { LocalizedText, VerifiableContentMeta } from "@/shared/types"
import { localized as text } from "@/shared/utils/localized"
import { steamNewsSourceId } from "./steam-news"

export const VERSION_CHECKED_AT = "2026-12-18T00:00:00Z"

export const SCUM_OFFICIAL_RELEASE_DATE = "2025-06-17"

type FeatureInput = Pick<VersionFeature, "category" | "affectsGameplay" | "title" | "description"> & { key: string }

type ChangelogInput = Pick<VersionChangelog, "versionNumber" | "updateName" | "kind" | "publishedAt" | "newsGid"> & {
  features: FeatureInput[]
}

function changelog({ features, ...entry }: ChangelogInput): VersionChangelog {
  const sourceId = steamNewsSourceId(entry.newsGid)
  return {
    ...entry,
    versionId: `version-${entry.versionNumber}`,
    sourceId,
    features: features.map(({ key, ...feature }) => ({
      ...feature,
      id: `${entry.versionNumber}-${key}`,
      status: "verified",
      sourceIds: [sourceId],
    })),
  }
}

export const christmasUpdate = changelog({
  versionNumber: "1.3.6.4.182282",
  updateName: "SCUM - Christmas Update",
  kind: "minor",
  publishedAt: "2026-12-02",
  newsGid: "1851095567568875",
  features: [
    {
      key: "christmas-tree",
      category: "feature",
      affectsGameplay: true,
      title: text("크리스마스 이벤트 복귀", "Christmas event returns"),
      description: text(
        "기지용 크리스마스트리를 다시 제작할 수 있고, 섬 곳곳의 루트 컨테이너에서 찾은 장식으로 크리스마스이브까지 꾸밀 수 있습니다.",
        "The base Christmas tree is craftable again, and ornaments found in loot containers across the island can decorate it before Christmas Eve.",
      ),
    },
    {
      key: "spirit-of-christmas",
      category: "feature",
      affectsGameplay: true,
      title: text("Spirit of Christmas 방문", "Spirit of Christmas visits"),
      description: text(
        "빈 컨테이너를 여러 번 연속으로 뒤지면 Spirit of Christmas가 나타나 보상을 남길 수 있습니다.",
        "After too many empty containers in a row, the Spirit of Christmas may appear and leave something behind.",
      ),
    },
    {
      key: "halloween-wrap",
      category: "qol",
      affectsGameplay: false,
      title: text("핼러윈 이벤트 종료", "Halloween event concluded"),
      description: text("올해 핼러윈 이벤트가 이 업데이트로 마무리됐습니다.", "This update wraps up this year's Halloween event."),
    },
    {
      key: "dlc-delisted",
      category: "qol",
      affectsGameplay: false,
      title: text("Luis Moncada · Raymond Cruz DLC 판매 종료", "Luis Moncada and Raymond Cruz DLC delisted"),
      description: text(
        "라이선스 계약이 끝나 두 팩의 Steam 판매가 중단됐고, 이미 구매한 플레이어는 계속 사용할 수 있습니다.",
        "Both packs were removed from sale on Steam after their licensing ended; existing owners keep full access.",
      ),
    },
  ],
})

export const novemberUpdate = changelog({
  versionNumber: "1.3.6.0.177121",
  updateName: "SCUM - November Update",
  kind: "major",
  publishedAt: "2026-11-11",
  newsGid: "1849192144179278",
  features: [
    {
      key: "tattoos",
      category: "feature",
      affectsGameplay: false,
      title: text("문신 시스템 개편", "Tattoo system revamp"),
      description: text(
        "60종 이상의 문신과 얼굴·몸통·팔다리·손 등 확장된 부위 배치를 캐릭터 생성이나 안전지대 이발사 상인에서 고를 수 있습니다.",
        "More than 60 tattoo designs with expanded placement across face, torso, limbs and hands, chosen at character creation or the safe-zone barber trader.",
      ),
    },
    {
      key: "controller",
      category: "feature",
      affectsGameplay: true,
      title: text("컨트롤러 지원", "Controller support"),
      description: text(
        "전투, 운전, 낚시, 사진 촬영, 미니게임을 라디얼 메뉴와 버튼 조합으로 컨트롤러에서 플레이할 수 있습니다.",
        "Fight, drive, fish, take photos and play minigames on a controller with radial menus and button combinations.",
      ),
    },
    {
      key: "photo-mode",
      category: "feature",
      affectsGameplay: false,
      title: text("포토 모드 무료 개방", "Photo Mode free for everyone"),
      description: text(
        "모든 플레이어가 추가 비용 없이 P 키나 컨트롤러 라디얼 메뉴로 포토 모드를 열 수 있습니다.",
        "Every player can open Photo Mode at no extra cost with P or the controller radial menu.",
      ),
    },
    {
      key: "proton",
      category: "feature",
      affectsGameplay: true,
      title: text("Linux·Steam Deck 멀티플레이 공식 지원", "Official Linux and Steam Deck multiplayer"),
      description: text(
        "Proton을 통한 멀티플레이 서버 접속을 Linux, Steam Deck, Steam Machine에서 공식 지원합니다.",
        "Joining multiplayer servers through Proton is officially supported on Linux, Steam Deck and Steam Machine.",
      ),
    },
    {
      key: "no-wipe",
      category: "qol",
      affectsGameplay: true,
      title: text("2026년 공식 서버 추가 초기화 없음", "No further official wipes in 2026"),
      description: text(
        "이번 업데이트에는 초기화가 없고, 2026년 안에 공식 서버 초기화 계획도 없습니다.",
        "This update has no wipe, and no further official-server wipes are planned for 2026.",
      ),
    },
  ],
})

export const halloweenUpdate = changelog({
  versionNumber: "1.3.5.0.172191",
  updateName: "SCUM - Halloween Update",
  kind: "major",
  publishedAt: "2026-10-28",
  newsGid: "1847920302231342",
  features: [
    {
      key: "halloween-quest",
      category: "feature",
      affectsGameplay: true,
      title: text("핼러윈 한정 퀘스트", "Limited Halloween quest"),
      description: text(
        "General Goods 상인에게 퀘스트를 받아 장식된 묘지의 카타콤 제단에서 게임 시간 00:00~04:00에 의식을 치르는 이벤트로, 11월 말까지 진행됐습니다.",
        "Taken from a General Goods trader, the ritual is performed at a catacomb altar between 00:00 and 04:00 in-game time; the event ran until the end of November.",
      ),
    },
    {
      key: "halloween-rewards",
      category: "feature",
      affectsGameplay: false,
      title: text("기지 장식 보상 4종", "4 base decoration rewards"),
      description: text(
        "Coffin Bed, Hanging Jack-o'-Lantern, Candleholders, Cooking Cauldron을 해금합니다.",
        "Unlocks the Coffin Bed, Hanging Jack-o'-Lantern, Candleholders and Cooking Cauldron.",
      ),
    },
    {
      key: "partial-wipe",
      category: "qol",
      affectsGameplay: true,
      title: text("공식 서버 부분 초기화와 병합", "Official partial wipe and merges"),
      description: text(
        "공식 서버에서 능력치·스킬·골드는 유지되고 기지·장비·보급품·Fame Points·퀘스트 진행도·현금은 초기화됐으며, 커뮤니티 서버는 영향이 없습니다.",
        "On official servers attributes, skills and gold were kept while bases, gear, supplies, Fame Points, quest progress and cash were reset; community servers were unaffected.",
      ),
    },
    {
      key: "hardcore-retired",
      category: "qol",
      affectsGameplay: false,
      title: text("공식 Hardcore 서버 종료", "Official Hardcore servers retired"),
      description: text(
        "공식 Hardcore 서버가 종료됐고, 이전된 캐릭터는 도착 서버의 규칙과 카메라 설정을 따릅니다.",
        "Official Hardcore servers were retired, and transferred characters now use their destination server's rules and camera settings.",
      ),
    },
  ],
})

export const octoberUpdate = changelog({
  versionNumber: "1.3.4.0.160241",
  updateName: "SCUM: INTO THE WILD - October Update",
  kind: "major",
  publishedAt: "2026-10-05",
  newsGid: "1845383656393545",
  features: [
    {
      key: "fishing-expanded",
      category: "feature",
      affectsGameplay: true,
      title: text("낚시 확장", "Fishing expanded"),
      description: text(
        "큰 물고기일수록 강하게 저항하고, HUD에서 줄 장력과 미끼 상태를 확인하며, 3단계 Fishing Quests와 서버 리더보드가 추가됐습니다.",
        "Bigger fish fight harder, the HUD shows line tension and bait condition, and three tiers of Fishing Quests plus a server leaderboard were added.",
      ),
    },
    {
      key: "birds",
      category: "feature",
      affectsGameplay: true,
      title: text("까마귀·갈매기 복귀", "Crows and seagulls return"),
      description: text(
        "내륙의 까마귀와 해안의 갈매기가 무리 지어 반응하고 소음에 날아올라 위치를 드러낼 수 있으며, 사냥해 고기와 깃털을 얻습니다.",
        "Crows inland and seagulls on the coast react in flocks and may take off at noise, giving away positions; they can be skinned for meat and feathers.",
      ),
    },
    {
      key: "mutant-clothing",
      category: "feature",
      affectsGameplay: true,
      title: text("변이 동물 의복", "Mutant animal clothing"),
      description: text("변이 동물 재료로 새 의복을 제작할 수 있습니다.", "New clothing can be crafted from mutant animal materials."),
    },
    {
      key: "apex-arena",
      category: "feature",
      affectsGameplay: false,
      title: text("Apex 데스매치 경기장", "Apex Deathmatch arena"),
      description: text(
        "TEC1 Research Facility의 Apex Hunt 경기장이 Events의 Deathmatch와 Team Deathmatch로 열렸습니다.",
        "The Apex Hunt arena in the TEC1 Research Facility opened for Deathmatch and Team Deathmatch through Events.",
      ),
    },
    {
      key: "dirt-rebalance",
      category: "qol",
      affectsGameplay: true,
      title: text("의복 오염 재조정", "Clothing dirt rebalance"),
      description: text(
        "의복 오염이 시간당 20%에서 5%로 느려졌고 30%부터 더러워 보이며, 찢김은 내구도 70% 미만에서만 나타납니다.",
        "Clothing now gets dirty at 5% per hour instead of 20%, looks dirty from 30%, and rips appear only below 70% durability.",
      ),
    },
    {
      key: "season-finale",
      category: "qol",
      affectsGameplay: false,
      title: text("Into the Wild 시즌 마무리", "Into the Wild season finale"),
      description: text("10월 업데이트로 Into the Wild 시즌이 마무리됐습니다.", "The October Update brought the Into the Wild season to a close."),
    },
  ],
})

export const augustUpdate = changelog({
  versionNumber: "1.3.3.0.144566",
  updateName: "SCUM: INTO THE WILD - August Update",
  kind: "major",
  publishedAt: "2026-08-25",
  newsGid: "1841579228678472",
  features: [
    {
      key: "research-facility",
      category: "feature",
      affectsGameplay: true,
      title: text("TEC1 Research Facility", "TEC1 Research Facility"),
      description: text(
        "섬의 지하 벙커 입구 3곳이 같은 구조의 연구 시설로 이어지며, Research Facility Keycard 1장으로 그룹 전체가 입장하고 키카드는 사용 시 소모되며 일정 시간 뒤 만료됩니다.",
        "Three converted bunker entrances lead to identical underground facilities; one Research Facility Keycard admits a whole group, is consumed on use and expires after a limited time.",
      ),
    },
    {
      key: "purge",
      category: "feature",
      affectsGameplay: true,
      title: text("10분 퍼지", "Ten-minute purge"),
      description: text(
        "입장하면 10분 퍼지가 시작되고 카운트다운이 끝날 때 안에 남은 죄수는 제거되며, 루트는 회차마다 새로 생성됩니다.",
        "Starting a run begins a ten-minute purge; anyone still inside when it ends is terminated, and loot refreshes every run.",
      ),
    },
    {
      key: "apex-hunt",
      category: "feature",
      affectsGameplay: true,
      title: text("변이 곰과 Apex Hunt", "Mutant bears and Apex Hunt"),
      description: text(
        "Master Hunter 퀘스트에 변이 야생동물 Tier 3 사냥과, 시설 안의 변이 곰을 모두 처치하는 Tier 4 Apex Hunt가 추가됐습니다.",
        "The Master Hunter line gained Tier 3 mutant hunts and Apex Hunt, a Tier 4 quest to eliminate every mutant bear in the facility.",
      ),
    },
    {
      key: "heatless-cooking",
      category: "feature",
      affectsGameplay: true,
      title: text("불 없는 요리", "Heatless cooking"),
      description: text(
        "요리 메뉴의 Hands 옵션으로 장비 없이 샐러드와 샌드위치 같은 간단한 식사를 만들 수 있습니다.",
        "The new Hands option in the cooking menu makes salads, sandwiches and other simple meals without equipment.",
      ),
    },
    {
      key: "food-effects",
      category: "feature",
      affectsGameplay: true,
      title: text("음식 효과 개편", "Food Effects overhaul"),
      description: text(
        "소화에 드는 에너지부터 피로·부상·질병 대응까지 식단이 생존에 더 큰 영향을 줍니다.",
        "Diet now matters more, from the energy spent digesting food to how a prisoner handles exhaustion, injuries and sickness.",
      ),
    },
    {
      key: "cloning-sickness",
      category: "feature",
      affectsGameplay: true,
      title: text("Cloning Sickness", "Cloning Sickness"),
      description: text(
        "반복해서 부활하면 일시적인 상태 이상이 붙고, 회복 전에 다시 죽으면 더 심해집니다.",
        "Repeated respawning applies a temporary condition that worsens if you die again before recovering.",
      ),
    },
  ],
})

export const julyUpdate = changelog({
  versionNumber: "1.3.2.0.134527",
  updateName: "SCUM: INTO THE WILD - July Update",
  kind: "major",
  publishedAt: "2026-07-20",
  newsGid: "1838407329265744",
  features: [
    {
      key: "conditioning-facility",
      category: "feature",
      affectsGameplay: false,
      title: text("TEC1 Conditioning Facility 튜토리얼", "TEC1 Conditioning Facility tutorial"),
      description: text(
        "메인 메뉴 TUTORIAL에서 들어가는 독립 훈련 시설로 이동·은신·제작·첫 퍼펫 전투·치료를 연습하며, 기존 인트로 시네마틱은 제거됐습니다.",
        "A standalone training complex entered from TUTORIAL in the main menu covers movement, stealth, crafting, a first puppet, treatment and combat; the old intro cinematic was removed.",
      ),
    },
    {
      key: "island-tutorials",
      category: "qol",
      affectsGameplay: false,
      title: text("섬 튜토리얼 개편", "Island tutorials reworked"),
      description: text(
        "Tutorials 탭에서 Survival, Crafting, Metabolism, Economy, Base Building, Hunting을 순서 제한 없이 고릅니다.",
        "The Tutorials tab offers Survival, Crafting, Metabolism, Economy, Base Building and Hunting with no fixed order.",
      ),
    },
    {
      key: "master-hunter",
      category: "feature",
      affectsGameplay: true,
      title: text("Master Hunter와 변이 동물", "Master Hunter and mutant animals"),
      description: text(
        "섬 특정 지역에 더 강한 변이 사슴·멧돼지·늑대가 나타나고, Hunter's Grotto의 Master Hunter가 상위 퀘스트와 전용 보상을 줍니다.",
        "Tougher mutant deer, boar and wolves appear in specific locations, and the Master Hunter at the Hunter's Grotto offers tougher quests with exclusive rewards.",
      ),
    },
    {
      key: "eighty-players",
      category: "qol",
      affectsGameplay: true,
      title: text("공식 서버 최대 80명", "Official servers up to 80 players"),
      description: text("공식 서버가 최대 80명까지 지원합니다.", "Official servers now support up to 80 players."),
    },
    {
      key: "season-extended",
      category: "qol",
      affectsGameplay: false,
      title: text("Into the Wild 시즌 연장", "Into the Wild season extended"),
      description: text(
        "5~7월로 계획했던 시즌이 8월과 9월까지 이어집니다.",
        "The season planned for May to July continues through August and September.",
      ),
    },
  ],
})

export const juneUpdate = changelog({
  versionNumber: "1.3.1.0.125621",
  updateName: "SCUM: INTO THE WILD - June Update",
  kind: "major",
  publishedAt: "2026-06-30",
  newsGid: "1836506165562633",
  features: [
    {
      key: "free-roaming-animals",
      category: "feature",
      affectsGameplay: true,
      title: text("자유 배회 랜드 동물 복귀", "Free-roaming land animals return"),
      description: text(
        "동물이 생물군계 개체군과 시간대에 따라 오픈월드에 존재하고, 거리·시야·플레이어 활동에 따라 가벼운 상태와 완전 활성 상태를 오가며, 사냥 미니게임은 제거됐습니다.",
        "Animals exist in the open world through biome populations and time of day, switch between lighter and fully active states by distance, visibility and player activity, and the hunting minigame was removed.",
      ),
    },
    {
      key: "carcass-predators",
      category: "feature",
      affectsGameplay: true,
      title: text("포식자와 사체", "Predators and carcasses"),
      description: text(
        "먹잇감과 포식자가 같은 지역을 공유하고, 남겨 둔 사체는 근처 포식자를 끌어들일 수 있습니다.",
        "Prey and predators share the same areas, and a carcass left behind can draw nearby predators.",
      ),
    },
    {
      key: "anniversary-quest",
      category: "feature",
      affectsGameplay: true,
      title: text("SCUM 1.0 기념 퀘스트 (종료)", "SCUM 1.0 Anniversary quest (ended)"),
      description: text(
        "Hunter 상인에게서 시작해 Carbon Hunter Ironpaw 무기 스킨 레시피를 얻는 한정 퀘스트로, 7월 31일에 종료됐습니다.",
        "A limited quest started at the Hunter trader that rewarded the Carbon Hunter Ironpaw weapon skin recipe; it ended on July 31.",
      ),
    },
    {
      key: "trophy-fish",
      category: "feature",
      affectsGameplay: false,
      title: text("트로피 물고기 벽걸이", "Trophy fish wall mounts"),
      description: text(
        "일부 낚시 지점의 희귀 트로피 Carp, Tuna, Catfish, Pike, Dentex의 머리를 나무 판자와 날붙이로 벽걸이 장식으로 만듭니다.",
        "Rare trophy Carp, Tuna, Catfish, Pike and Dentex from select spots yield a head that becomes a wall mount with a wooden plank and a sharp tool.",
      ),
    },
    {
      key: "improvised-cooking",
      category: "feature",
      affectsGameplay: true,
      title: text("즉흥 요리 4종", "4 improvised recipes"),
      description: text(
        "Improvised Pasta Dish, Rice Dish, Soup, Stew를 요리책 없이 기본으로 만들 수 있고, 선택 재료로 품질을 높입니다.",
        "Improvised Pasta Dish, Rice Dish, Soup and Stew are available by default without a cooking book, with optional ingredients to improve them.",
      ),
    },
    {
      key: "tombstones",
      category: "feature",
      affectsGameplay: false,
      title: text("커스텀 묘비", "Custom tombstones"),
      description: text(
        "돌과 망치로 만드는 묘비에 F 키로 글을 새길 수 있고, 관리하지 않으면 기본 30일 뒤 부패합니다.",
        "Tombstones built from stones and any hammer take player text with F, and decay after 30 days unattended by default.",
      ),
    },
  ],
})

export const versionHistory: VersionChangelog[] = [
  christmasUpdate,
  changelog({
    versionNumber: "1.3.6.3.180352",
    updateName: "Hotfix - 1.3.6.3.180352",
    kind: "hotfix",
    publishedAt: "2026-11-23",
    newsGid: "1849827110441452",
    features: [
      {
        key: "drone-prompts",
        category: "bugfix",
        affectsGameplay: false,
        title: text("드론 모드 상호작용 안내 복구", "Drone mode prompts restored"),
        description: text(
          "드론 모드에서 상호작용 안내가 사라지던 문제를 고쳤으며, 주로 서버 관리자에게 영향이 있었습니다.",
          "Fixed missing interaction prompts in drone mode, which mostly affected server admins.",
        ),
      },
      {
        key: "scrape-damage",
        category: "bugfix",
        affectsGameplay: true,
        title: text("차량 긁힘 피해 수정", "Vehicle scraping damage fixed"),
        description: text(
          "맵 오브젝트에 긁힐 때 차량 피해가 과하게 들어가던 문제를 고쳤습니다.",
          "Fixed vehicles taking too much damage when scraping against map objects.",
        ),
      },
    ],
  }),
  changelog({
    versionNumber: "1.3.6.2.179673",
    updateName: "Hotfix - 1.3.6.2.179673",
    kind: "hotfix",
    publishedAt: "2026-11-19",
    newsGid: "1849827110429170",
    features: [
      {
        key: "collision-damage",
        category: "bugfix",
        affectsGameplay: true,
        title: text("차량 충돌 피해 일관성 개선", "Consistent vehicle collision damage"),
        description: text(
          "충돌 피해가 들쭉날쭉하거나 범퍼 같은 부품을 무시하던 문제를 고쳤습니다.",
          "Fixed collision damage being applied inconsistently or bypassing parts such as bumpers.",
        ),
      },
      {
        key: "base-foliage",
        category: "bugfix",
        affectsGameplay: true,
        title: text("기지 풀 재생성 수정", "Base foliage regrowth fixed"),
        description: text(
          "기지 건축물이 제거한 풀이 멀리 다녀오면 일부 다시 나타나던 문제를 고쳤습니다.",
          "Fixed foliage removed by base building partially reappearing after travelling away and returning.",
        ),
      },
      {
        key: "reel-dupe",
        category: "bugfix",
        affectsGameplay: true,
        title: text("낚싯대 부착물 복제 차단", "Fishing reel duplication closed"),
        description: text(
          "홀스터에 넣은 낚싯대에서 릴을 옮겨 부착물을 복제하던 익스플로잇을 막았습니다.",
          "Closed an exploit that duplicated fishing rod attachments by moving the reel from a holstered rod.",
        ),
      },
    ],
  }),
  changelog({
    versionNumber: "1.3.6.1.177547",
    updateName: "Hotfix - 1.3.6.1.177547",
    kind: "hotfix",
    publishedAt: "2026-11-12",
    newsGid: "1849192144183645",
    features: [
      {
        key: "vehicle-rollback",
        category: "bugfix",
        affectsGameplay: true,
        title: text("차량 네트워크 예측 롤백", "Vehicle network prediction rolled back"),
        description: text(
          "11월 업데이트의 차량 네트워크 변경을 되돌려 의도치 않은 차량 움직임을 해결했습니다.",
          "Reverted the November Update vehicle networking change to stop unintended vehicle movement.",
        ),
      },
      {
        key: "controller-template",
        category: "bugfix",
        affectsGameplay: false,
        title: text("Steam 기본 컨트롤러 템플릿 수정", "Steam controller template corrected"),
        description: text(
          "일부 컨트롤러가 자동으로 동작하지 않던 기본 템플릿을 고쳤고, 채팅 색상과 키릴 문자 가독성도 개선했습니다.",
          "Corrected the default template that stopped some controllers working automatically, restored chat colours and improved Cyrillic readability.",
        ),
      },
    ],
  }),
  novemberUpdate,
  changelog({
    versionNumber: "1.3.5.2.172724+172352",
    updateName: "Hotfix - 1.3.5.2.172724+172352",
    kind: "hotfix",
    publishedAt: "2026-10-30",
    newsGid: "1847920302238257",
    features: [
      {
        key: "zone-block",
        category: "bugfix",
        affectsGameplay: true,
        title: text("존 설정 Block 차량 피해 수정", "Zone Block vehicle damage fixed"),
        description: text(
          "존 설정이 Block이어도 차량이 충돌 피해를 받던 문제를 고쳤습니다.",
          "Fixed vehicles still taking collision damage when the zone settings were set to Block.",
        ),
      },
      {
        key: "disco-collision",
        category: "bugfix",
        affectsGameplay: true,
        title: text("Zelena Milja 디스코 사격 차단 수정", "Zelena Milja disco collision fixed"),
        description: text(
          "디스코 내부의 보이지 않는 충돌체가 사격을 막던 문제를 고쳤습니다.",
          "Fixed invisible collision inside the Zelena Milja disco blocking shots.",
        ),
      },
    ],
  }),
  halloweenUpdate,
  changelog({
    versionNumber: "1.3.4.2.161892",
    updateName: "Hotfix - 1.3.4.2.161892",
    kind: "hotfix",
    publishedAt: "2026-10-08",
    newsGid: "1846018067929819",
    features: [
      {
        key: "radioactive-carp",
        category: "bugfix",
        affectsGameplay: true,
        title: text("Radioactive Carp 경제 익스플로잇 수정", "Radioactive Carp economy exploit fixed"),
        description: text(
          "Radioactive Carp 가공 시 Depleted Uranium이 과다하게 나와 경제에 영향을 주던 문제를 고쳤습니다.",
          "Fixed Radioactive Carp processing yielding excessive Depleted Uranium and distorting the economy.",
        ),
      },
      {
        key: "river-catfish",
        category: "bugfix",
        affectsGameplay: true,
        title: text("강에서도 메기 낚시", "Catfish in rivers"),
        description: text("메기가 호수뿐 아니라 강에서도 잡히도록 고쳤습니다.", "Catfish can now be caught in rivers as well as lakes."),
      },
    ],
  }),
  changelog({
    versionNumber: "1.3.4.1.161318",
    updateName: "Hotfix - 1.3.4.1.161318",
    kind: "hotfix",
    publishedAt: "2026-10-07",
    newsGid: "1846018067926231",
    features: [
      {
        key: "fov-hitch",
        category: "bugfix",
        affectsGameplay: true,
        title: text("조준 시야각 프레임 끊김 수정", "Field-of-view hitches fixed"),
        description: text(
          "조준을 포함한 시야각 변경 때 생기던 끊김과 프레임 저하를 고쳤습니다.",
          "Fixed hitches and frame drops when the field of view changed, including when aiming down sights.",
        ),
      },
      {
        key: "angler-waders",
        category: "qol",
        affectsGameplay: false,
        title: text("Angler Waders 색상 정정", "Angler Waders colour corrected"),
        description: text(
          "DLC에는 노란색, 모든 플레이어에게는 초록색 Waders가 제공되도록 바로잡았습니다.",
          "The pack now includes the yellow waders while the green version is available to all players.",
        ),
      },
    ],
  }),
  octoberUpdate,
  changelog({
    versionNumber: "1.3.3.4.149664",
    updateName: "Hotfix - 1.3.3.4.149664",
    kind: "hotfix",
    publishedAt: "2026-09-11",
    newsGid: "1843481262694397",
    features: [
      {
        key: "quest-progress-reapply",
        category: "bugfix",
        affectsGameplay: true,
        title: text("퀘스트 진행도 수정 재적용", "Quest progress fix reapplied"),
        description: text(
          "이전 수정이 적용되지 않은 플레이어를 검사해 다시 적용했으며, 삭제되거나 되돌려진 진행도는 없습니다.",
          "Checks whether the previous fix applied and reapplies it where needed; no quest progress was deleted or reverted.",
        ),
      },
    ],
  }),
  changelog({
    versionNumber: "1.3.3.3.148720",
    updateName: "Hotfix - 1.3.3.3.148720",
    kind: "hotfix",
    publishedAt: "2026-09-09",
    newsGid: "1843481262688693",
    features: [
      {
        key: "quest-progress-load",
        category: "bugfix",
        affectsGameplay: true,
        title: text("퀘스트 진행도 로딩 오류 수정", "Quest progress loading fixed"),
        description: text(
          "직전 핫픽스 뒤 일부 플레이어의 퀘스트 진행도가 표시되지 않던 문제를 고쳤으며, 손실된 진행도는 없습니다.",
          "Fixed quest progress failing to load for some players after the previous hotfix; no progress was lost.",
        ),
      },
    ],
  }),
  changelog({
    versionNumber: "1.3.3.2.148381",
    updateName: "Hotfix - 1.3.3.2.148381",
    kind: "hotfix",
    publishedAt: "2026-09-08",
    newsGid: "1842846814455759",
    features: [
      {
        key: "nutrient-absorption",
        category: "qol",
        affectsGameplay: true,
        title: text("영양 흡수율 상향", "Nutrient absorption raised"),
        description: text(
          "단백질·탄수화물·지방·비타민·미네랄을 포함한 모든 음식의 영양 흡수 속도를 높였습니다.",
          "Raised the absorption rate of all food nutrients, including proteins, carbohydrates, fats, vitamins and minerals.",
        ),
      },
      {
        key: "sit-exploit",
        category: "bugfix",
        affectsGameplay: true,
        title: text("앉기 감정 표현 무한 스태미나 차단", "Sit emote stamina exploit closed"),
        description: text(
          "Sit 감정 표현을 반복해 스태미나를 무한히 얻던 익스플로잇을 막았습니다.",
          "Closed an exploit that granted infinite stamina by repeatedly using the Sit emote.",
        ),
      },
    ],
  }),
  changelog({
    versionNumber: "1.3.3.1.145413",
    updateName: "Hotfix - 1.3.3.1.145413",
    kind: "hotfix",
    publishedAt: "2026-08-27",
    newsGid: "1842212951300434",
    features: [
      {
        key: "crash-reporter",
        category: "qol",
        affectsGameplay: false,
        title: text("새 크래시 리포터", "New crash reporter"),
        description: text(
          "충돌 뒤 정보를 보내는 새 크래시 리포터가 추가됐고, 서버 크래시 리포트는 자동 제출됩니다.",
          "A new crash reporter lets players submit details after a crash, and server crash reports are sent automatically.",
        ),
      },
      {
        key: "apex-fixes",
        category: "bugfix",
        affectsGameplay: true,
        title: text("Apex 변이 곰과 퀘스트 수정", "Apex bear and quest fixes"),
        description: text(
          "Apex Mutant Bear의 끼임과 어그로 고정, 서버 재시작 시 Apex Hunt 진행 초기화를 고쳤습니다.",
          "Fixed the Apex Mutant Bear getting stuck or staying aggroed, and Apex Hunt progress resetting on server restart.",
        ),
      },
    ],
  }),
  augustUpdate,
  changelog({
    versionNumber: "1.3.2.2.137892",
    updateName: "Hotfix - 1.3.2.2.137892",
    kind: "hotfix",
    publishedAt: "2026-07-30",
    newsGid: "1839676055885336",
    features: [
      {
        key: "keycard-exploit",
        category: "bugfix",
        affectsGameplay: true,
        title: text("경찰서 키카드 무한 파밍 차단", "Police-station Keycard exploit closed"),
        description: text(
          "경찰서에서 키카드를 무한히 파밍해 서버 전체 공급을 고갈시키던 익스플로잇을 막았습니다.",
          "Closed an exploit that farmed police-station Keycards indefinitely and drained the server's global supply.",
        ),
      },
      {
        key: "master-hunter-unlock",
        category: "qol",
        affectsGameplay: true,
        title: text("Master Hunter 해금 조건 완화", "Master Hunter unlock eased"),
        description: text(
          "일반 Hunter 상인 퀘스트를 먼저 완료하지 않아도 Master Hunter 퀘스트를 받을 수 있습니다.",
          "Master Hunter quests no longer require completing a regular Hunter trader quest first.",
        ),
      },
    ],
  }),
  changelog({
    versionNumber: "1.3.2.1.135487",
    updateName: "Hotfix - 1.3.2.1.135487",
    kind: "hotfix",
    publishedAt: "2026-07-22",
    newsGid: "1839041357024026",
    features: [
      {
        key: "crash-fixes",
        category: "bugfix",
        affectsGameplay: false,
        title: text("서버·클라이언트 충돌 수정", "Server and client crash fixes"),
        description: text(
          "접속 직후 종료 시 서버 충돌, 마지막 한입 클라이언트 충돌, 고속 주행 중 충돌을 손봤습니다.",
          "Addressed a server crash on early disconnect, a last-bite client crash and crashes when driving at high speed.",
        ),
      },
    ],
  }),
  julyUpdate,
  changelog({
    versionNumber: "1.3.1.1.128880",
    updateName: "Hotfix - 1.3.1.1.128880",
    kind: "hotfix",
    publishedAt: "2026-07-08",
    newsGid: "1836506165580739",
    features: [
      {
        key: "animal-density",
        category: "qol",
        affectsGameplay: true,
        title: text("월드 동물 수 감소", "Fewer animals in the world"),
        description: text(
          "AnimalGlobalDensityMultiplier를 1.0에서 0.5로, MaxNonVirtualAnimalsInWorld를 800에서 500으로 낮췄습니다.",
          "Lowered AnimalGlobalDensityMultiplier from 1.0 to 0.5 and MaxNonVirtualAnimalsInWorld from 800 to 500.",
        ),
      },
      {
        key: "flags-per-person",
        category: "qol",
        affectsGameplay: true,
        title: text("1인당 최대 깃발 100개", "Up to 100 flags per person"),
        description: text("1인당 최대 깃발 수 상한을 100으로 올렸습니다.", "Raised the maximum number of flags per person to 100."),
      },
      {
        key: "hunting-fixes",
        category: "bugfix",
        affectsGameplay: true,
        title: text("사냥 버그 수정", "Hunting fixes"),
        description: text(
          "대구경 헤드샷 피해 누락, 조준경 원거리 LoD, 콘크리트 도로 발자국 문제를 고쳤습니다.",
          "Fixed missing large-calibre headshot damage, far-LoD animals through scopes and tracks on cement roads.",
        ),
      },
    ],
  }),
  juneUpdate,
]

const juneHotfixSourceId = steamNewsSourceId("1836506165580739")

export const serverSettingChanges: ServerSettingChange[] = [
  {
    id: "animals-allowed",
    label: "Animals Allowed in World",
    variable: "scum.AreAnimalsAllowedInWorld",
    value: "True",
    range: null,
    location: "World → HUNTING",
    introducedIn: juneUpdate.versionNumber,
    note: text("월드의 자유 배회 동물을 켜거나 끕니다.", "Enables or disables free-roaming animals in the world."),
    sourceIds: [juneUpdate.sourceId],
  },
  {
    id: "animal-density",
    label: "Animal Global Density Multiplier",
    variable: "scum.AnimalGlobalDensityMultiplier",
    value: "0.5",
    range: "0–25",
    location: "World → HUNTING",
    introducedIn: juneUpdate.versionNumber,
    note: text(
      "전체 동물 밀도 상한 배율이며, 1.3.1.1 핫픽스에서 1.0에서 0.5로 바뀌었습니다.",
      "Global animal density cap multiplier; hotfix 1.3.1.1 changed it from 1.0 to 0.5.",
    ),
    sourceIds: [juneUpdate.sourceId, juneHotfixSourceId],
  },
  {
    id: "max-non-virtual-animals",
    label: "Maximum Non-Virtual Animals in World",
    variable: "scum.MaxNonVirtualAnimalsInWorld",
    value: "500",
    range: "0–2500",
    location: "World → HUNTING",
    introducedIn: juneUpdate.versionNumber,
    note: text(
      "동시에 존재하는 비가상 동물의 최대 수이며, 1.3.1.1 핫픽스에서 800에서 500으로 바뀌었습니다.",
      "Maximum non-virtual animals present at once; hotfix 1.3.1.1 changed it from 800 to 500.",
    ),
    sourceIds: [juneUpdate.sourceId, juneHotfixSourceId],
  },
  {
    id: "animal-prevalence",
    label: "Animal Population Representation Multipliers",
    variable: "scum.<Animal>PrevalenceMultiplier",
    value: "1",
    range: "0–100",
    location: "World → HUNTING",
    introducedIn: juneUpdate.versionNumber,
    note: text(
      "생물군계 안에서 곰·멧돼지·닭·사슴·당나귀·염소·말·토끼·늑대의 등장 비중을 조절합니다.",
      "Controls how strongly bears, boars, chickens, deer, donkeys, goats, horses, rabbits and wolves appear within a biome.",
    ),
    sourceIds: [juneUpdate.sourceId],
  },
  {
    id: "flags-per-prisoner",
    label: "Maximum Flags Per Prisoner",
    variable: "scum.NumberOfAllowedFlagsPerPlayer",
    value: "10",
    range: "1–30",
    location: "Features → BASE BUILDING",
    introducedIn: juneUpdate.versionNumber,
    note: text(
      "죄수 1명이 동시에 가질 수 있는 깃발 수로 scum.AllowMultipleFlagsPerPlayer가 켜져 있어야 동작하며, 1.3.1.1 핫픽스 공지는 1인당 최대 깃발 수를 100으로 올렸다고 밝혔습니다.",
      "Flags one prisoner can own at a time, requiring scum.AllowMultipleFlagsPerPlayer; the 1.3.1.1 hotfix notes state the per-person maximum was raised to 100.",
    ),
    sourceIds: [juneUpdate.sourceId, juneHotfixSourceId],
  },
  {
    id: "tombstones-per-squad",
    label: "Maximum Tombstones Per Squad",
    variable: "scum.TombstoneMaxAmountPerSquad",
    value: "3",
    range: "0–100",
    location: "Features → BASE BUILDING",
    introducedIn: juneUpdate.versionNumber,
    note: text(
      "스쿼드별 묘비 건설 수 상한이며, 공식 서버는 기본값 3을 씁니다.",
      "Per-squad tombstone limit; official servers use the default of 3.",
    ),
    sourceIds: [juneUpdate.sourceId],
  },
  {
    id: "cloning-sickness",
    label: "Cloning Sickness Enabled",
    variable: "scum.CloningSicknessEnabled",
    value: "True",
    range: null,
    location: "Respawn → RESPAWN",
    introducedIn: augustUpdate.versionNumber,
    note: text("반복 부활 시 Cloning Sickness를 적용할지 정합니다.", "Enables or disables the Cloning Sickness system."),
    sourceIds: [augustUpdate.sourceId],
  },
  {
    id: "research-keycards",
    label: "Maximum Research Facility Keycards",
    variable: "scum.MaxAllowedApexFacilityKeycards",
    value: "4",
    range: null,
    location: "World → BUNKERS",
    introducedIn: augustUpdate.versionNumber,
    note: text(
      "경찰서와 방사능 지역 전체에서 찾을 수 있는 연구 시설 키카드의 총수입니다.",
      "Total Research Facility Keycards that can be found across Police Stations and Radiation Zones.",
    ),
    sourceIds: [augustUpdate.sourceId],
  },
  {
    id: "research-keycards-police",
    label: "Maximum Keycards in Police Stations",
    variable: "scum.MaxAllowedApexFacilityKeycards_PoliceStation",
    value: "3",
    range: null,
    location: "World → BUNKERS",
    introducedIn: augustUpdate.versionNumber,
    note: text("경찰서에서 찾을 수 있는 키카드 수입니다.", "Keycards that can be found in Police Stations."),
    sourceIds: [augustUpdate.sourceId],
  },
  {
    id: "research-keycards-radiation",
    label: "Maximum Keycards in Radiation Zones",
    variable: "scum.MaxAllowedApexFacilityKeycards_RadiationZone",
    value: "1",
    range: null,
    location: "World → BUNKERS",
    introducedIn: augustUpdate.versionNumber,
    note: text("방사능 지역에서 찾을 수 있는 키카드 수입니다.", "Keycards that can be found in Radiation Zones."),
    sourceIds: [augustUpdate.sourceId],
  },
]

function highlight(id: string, update: VersionChangelog, title: LocalizedText, summary: LocalizedText): KnowledgeSection {
  return {
    id,
    title,
    summary,
    points: update.features.map((feature) => feature.description),
    sourceIds: [update.sourceId],
  }
}

function featureTitles(update: VersionChangelog, category: VersionFeature["category"]): LocalizedText[] {
  return update.features.filter((feature) => feature.category === category).map((feature) => feature.title)
}

const currentVersionMeta: VerifiableContentMeta = {
  sourceIds: [christmasUpdate.sourceId, "source-scum-steam-store"],
  verificationStatus: "verified",
  knowledgeScope: "official-game-system",
  freshness: "current",
  checkedAt: VERSION_CHECKED_AT,
  reviewBefore: "2027-01-18T00:00:00Z",
  reviewReason: text("월 1회 Steam News 업데이트 확인", "Monthly Steam News update check"),
}

export const currentVersion: GameVersion = {
  id: christmasUpdate.versionId,
  versionNumber: christmasUpdate.versionNumber,
  updateName: christmasUpdate.updateName,
  releaseDate: christmasUpdate.publishedAt,
  officialReleaseDate: SCUM_OFFICIAL_RELEASE_DATE,
  features: featureTitles(christmasUpdate, "feature"),
  bugFixes: featureTitles(christmasUpdate, "bugfix"),
  qolImprovements: featureTitles(christmasUpdate, "qol"),
  meta: currentVersionMeta,
}

export const versionKnowledge: VersionKnowledge = {
  version: currentVersion.versionNumber,
  title: text(currentVersion.updateName, currentVersion.updateName),
  releaseDate: currentVersion.releaseDate,
  checkedAt: VERSION_CHECKED_AT,
  highlights: [
    highlight(
      "christmas",
      christmasUpdate,
      text("크리스마스 업데이트", "Christmas Update"),
      text(
        "2026년 12월 2일에 배포된 현재 라이브 버전으로, 크리스마스 이벤트가 돌아왔습니다.",
        "The current live build, released on 2 December 2026, brings the Christmas event back.",
      ),
    ),
    highlight(
      "november",
      novemberUpdate,
      text("11월 업데이트", "November Update"),
      text(
        "문신, 컨트롤러, 포토 모드, Linux 멀티플레이가 함께 들어온 최신 메이저 업데이트입니다.",
        "The latest major update brought tattoos, controller support, Photo Mode and Linux multiplayer together.",
      ),
    ),
    highlight(
      "halloween",
      halloweenUpdate,
      text("핼러윈 업데이트", "Halloween Update"),
      text(
        "한정 퀘스트와 함께 공식 서버 병합과 부분 초기화가 진행됐습니다.",
        "A limited quest arrived alongside official server merges and a partial wipe.",
      ),
    ),
    highlight(
      "into-the-wild-finale",
      octoberUpdate,
      text("10월 업데이트: Into the Wild 피날레", "October Update: Into the Wild finale"),
      text(
        "낚시 확장, 새 조류, 변이 동물 의복으로 시즌을 마무리했습니다.",
        "Expanded fishing, returning birds and mutant clothing closed out the season.",
      ),
    ),
    highlight(
      "research-facility",
      augustUpdate,
      text("8월 업데이트: TEC1 Research Facility", "August Update: TEC1 Research Facility"),
      text(
        "지하 연구 시설, 변이 곰 사냥, 식단 개편, Cloning Sickness가 추가됐습니다.",
        "An underground facility, mutant bear hunts, a diet overhaul and Cloning Sickness were added.",
      ),
    ),
    highlight(
      "conditioning-facility",
      julyUpdate,
      text("7월 업데이트: Conditioning Facility", "July Update: Conditioning Facility"),
      text(
        "새 튜토리얼 시설과 Master Hunter, 변이 동물이 등장했습니다.",
        "A new tutorial facility, the Master Hunter and mutant animals arrived.",
      ),
    ),
    highlight(
      "wildlife",
      juneUpdate,
      text("6월 업데이트: 자유 배회 동물", "June Update: free-roaming animals"),
      text(
        "동물이 오픈월드로 돌아오며 Into the Wild 시즌의 사냥 기반이 만들어졌습니다.",
        "Animals returned to the open world, laying the hunting foundation of the Into the Wild season.",
      ),
    ),
    {
      id: "server-controls",
      title: text("서버 설정 변화", "Server setting changes"),
      summary: text("2026년 패치로 추가되거나 바뀐 주요 서버 설정입니다.", "Key server settings added or changed by the 2026 patches."),
      points: serverSettingChanges.map((setting) => text(`${setting.label}: ${setting.note.ko}`, `${setting.label}: ${setting.note.en}`)),
      sourceIds: [...new Set(serverSettingChanges.flatMap((setting) => setting.sourceIds))],
    },
  ],
}

export const versionInfo: VersionInfo = {
  current: currentVersion,
  history: versionHistory,
  serverSettings: serverSettingChanges,
}

export const latestMajorUpdate: VersionChangelog = novemberUpdate
