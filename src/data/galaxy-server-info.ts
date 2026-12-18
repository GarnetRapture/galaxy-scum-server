import type { ServerInfoSection } from "@/domains/galaxy-server/server-info/types"
import type { VerifiableContentMeta } from "@/shared/types"
import { localized } from "@/shared/utils/localized"
import { INITIAL_SOURCE_CHECKED_AT } from "./source-registry.data"

const serverInfoMeta: VerifiableContentMeta = {
  sourceIds: ["source-galaxy-server-local-2026-07-05", "source-galaxy-discord-current-notice"],
  verificationStatus: "server-local-only",
  knowledgeScope: "server-local-policy",
  freshness: "patch-sensitive",
  checkedAt: INITIAL_SOURCE_CHECKED_AT,
  reviewBefore: "2027-01-18T00:00:00Z",
  reviewReason: localized("디스코드 공지와 서버 운영 정책 변경 여부 확인", "Check for Discord notice and server policy changes"),
}

export const galaxyServerInfo: ServerInfoSection = {
  welcomePack: {
    description: localized("모든 신규 유저에게 시작 아이템을 지급합니다.", "Every new player receives starter items."),
    items: [
      localized("기본 도구", "Basic tools"),
      localized("기본 음식과 물", "Basic food and water"),
      localized("의약품", "Medical supplies"),
      localized("건설 재료", "Building materials"),
    ],
    meta: serverInfoMeta,
  },
  vehicleRental: {
    description: localized("디스코드 문의를 기준으로 차량을 지원합니다.", "Vehicles are provided through Discord support requests."),
    process: localized("디스코드 문의 채널에서 신청합니다.", "Apply in the Discord support channel."),
    returnPolicy: localized("새 차량을 살 때만 반납합니다.", "Return the rental only when you buy a new vehicle."),
    meta: serverInfoMeta,
  },
  newbieCare: {
    description: localized("신규 유저의 서버 적응을 돕습니다.", "Helps new players settle into the server."),
    duration: localized("약 15분", "About 15 minutes"),
    topics: [
      localized("게임 기본 설명", "Game basics"),
      localized("생존 팁", "Survival tips"),
      localized("서버 규칙", "Server rules"),
      localized("커뮤니티 안내", "Community guide"),
    ],
    process: localized("디스코드에서 신청합니다.", "Apply on Discord."),
    meta: serverInfoMeta,
  },

  discordChannels: [
    { id: "notice", name: localized("공지사항", "Announcements"), purpose: localized("서버 공식 안내", "Official server notices") },
    { id: "newbie-questions", name: localized("뉴비질문", "Newbie questions"), purpose: localized("신규 유저 질문", "Questions from new players") },
    { id: "events", name: localized("이벤트", "Events"), purpose: localized("주간·월간 이벤트 안내", "Weekly and monthly event notices") },
    { id: "general", name: localized("일반채팅", "General chat"), purpose: localized("자유로운 대화", "Open conversation") },
    { id: "game-tips", name: localized("게임팁", "Game tips"), purpose: localized("게임 정보 공유", "Sharing game knowledge") },
  ],
  notice: {
    responsibilities: [
      localized("뉴비 케어 제공", "Provides newbie care"),
      localized("차량 지원 안내", "Guides vehicle support"),
      localized("서버 규칙 안내", "Explains server rules"),
      localized("이벤트 공지", "Announces events"),
      localized("커뮤니티 안내", "Guides the community"),
    ],
    contactMethod: localized("디스코드 DM 또는 멘션", "Discord DM or mention"),
  },
  ruleGroups: [
    {
      id: "pve",
      category: localized("PVE 규칙", "PVE rules"),
      rules: [
        localized("플레이어 간 전투 금지", "No player-versus-player combat"),
        localized("다른 플레이어 기지 파괴 금지", "No destroying other players' bases"),
        localized("다른 플레이어 자원 무단 수집 금지", "No taking other players' resources without permission"),
      ],
    },
    {
      id: "community",
      category: localized("커뮤니티 규칙", "Community rules"),
      rules: [
        localized("존중하는 태도 유지", "Stay respectful"),
        localized("혐오 발언 금지", "No hate speech"),
        localized("스팸 금지", "No spam"),
        localized("한국어 사용 권장", "Korean is the preferred language"),
      ],
    },
    {
      id: "server-notice",
      category: localized("서버 공지", "Server notices"),
      rules: [
        localized("서버 공지를 따릅니다", "Follow the server notices"),
        localized("부정 행위는 엄격히 처벌합니다", "Cheating is strictly punished"),
        localized("계정 공유 금지", "No account sharing"),
      ],
    },
  ],

  farmingAreas: [
    {
      id: "starter",
      level: "starter",
      locations: [localized("해변", "Beach"), localized("시작 지역", "Starting area")],
      description: localized("초보자에게 맞는 안전한 파밍 구역", "A safe loot zone suited to newcomers"),
      rewards: [localized("기본 자원", "Basic resources"), localized("음식", "Food")],
      recommendation: localized("신규 유저 필수 방문", "A must for new players"),
      danger: 1,
    },
    {
      id: "beginner",
      level: "beginner",
      locations: [localized("농장", "Farms"), localized("시골 마을", "Rural villages")],
      description: localized("초급 플레이어를 위한 균형 잡힌 구역", "A balanced zone for early players"),
      rewards: [localized("나무", "Wood"), localized("돌", "Stone"), localized("곡물", "Grain")],
      recommendation: localized("1~3일차 플레이어", "Players on days 1–3"),
      danger: 2,
    },
    {
      id: "intermediate",
      level: "intermediate",
      locations: [localized("도시", "Cities"), localized("마을", "Towns")],
      description: localized("좋은 아이템과 위험이 함께 있는 구역", "Better items come with more danger"),
      rewards: [localized("전자제품", "Electronics"), localized("총기", "Firearms"), localized("탄약", "Ammo")],
      recommendation: localized("1주일 이상 플레이한 유저", "Players with a week or more"),
      danger: 3,
    },
    {
      id: "advanced",
      level: "advanced",
      locations: [localized("벙커", "Bunkers"), localized("드라이버 파밍지", "Screwdriver zones")],
      description: localized("강한 적과 희귀 아이템", "Tough enemies and rare items"),
      rewards: [localized("고급 무기", "High-tier weapons"), localized("기술 부품", "Tech parts")],
      recommendation: localized("10일 이상 경험자", "Players with 10+ days"),
      danger: 4,
    },
    {
      id: "endgame",
      level: "endgame",
      locations: [localized("원전", "Nuclear plant"), localized("폐쇄 시설", "Sealed facilities")],
      description: localized("최고 난이도이며 팀플레이를 권장합니다", "Top difficulty; team play recommended"),
      rewards: [localized("최고급 기술 아이템", "Top-tier tech items")],
      recommendation: localized("30일 이상 경험자", "Players with 30+ days"),
      danger: 5,
    },
  ],

  joinProcess: [
    {
      id: "buy",
      title: localized("Steam에서 SCUM 구매", "Buy SCUM on Steam"),
      description: localized("Steam에서 SCUM을 검색해 구매합니다.", "Search for SCUM on Steam and buy it."),
    },
    {
      id: "find-server",
      title: localized("갤럭시 서버 찾기", "Find Galaxy Server"),
      description: localized("서버 목록에서 KOR_PVE 또는 갤럭시를 검색합니다.", "Search the server list for KOR_PVE or 갤럭시."),
    },
    {
      id: "create-character",
      title: localized("캐릭터 생성", "Create a character"),
      description: localized("외형을 정하고 스폰 위치를 고릅니다.", "Customise your look and choose a spawn location."),
    },
    {
      id: "welcome-pack",
      title: localized("웰컴팩 수령", "Claim the welcome pack"),
      description: localized("게임 메뉴에서 Welcome Pack을 받습니다.", "Claim the Welcome Pack from the game menu."),
    },
    {
      id: "join-discord",
      title: localized("디스코드 가입", "Join Discord"),
      description: localized("갤럭시 서버 디스코드에 가입하고 자기소개를 남깁니다.", "Join the Galaxy Server Discord and introduce yourself."),
    },
    {
      id: "newbie-care",
      title: localized("뉴비 케어 신청 (선택)", "Request newbie care (optional)"),
      description: localized("디스코드 문의 채널에서 신규 유저 지원을 신청합니다.", "Request newcomer support in the Discord support channel."),
    },
  ],
  meta: serverInfoMeta,
}
