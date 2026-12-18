---
name: galaxy-content
description: The essential gates and actions of SCUM and Galaxy content work in the Galaxy SCUM web app — the owner of each content kind, the source registry that every fact cites, bilingual LocalizedText, verification status, time-bound facts, and the files one SCUM version change must update together. Load before any change to src/data, src/domains, src/i18n/locales copy, README facts, or docs/research.
---

# galaxy-content

Every fact the site shows has one owner file, one registered source, and both a Korean and an English form. SCUM game facts and Galaxy server policy never mix in one record.

## Owners

| Content | Owner | Read through |
| --- | --- | --- |
| Source records (id, title, URL, reliability, checked date) | `src/data/source-registry.data.ts` typed by `SourceRef` from `src/shared/types/index.ts`; its human-readable register is `docs/research/scum-source-register.md` | every `sourceIds` field |
| Current SCUM version, patch history, server settings, version highlights | `src/data/current-version.data.ts` (`GameVersion`, `VersionChangelog`, `VersionFeature`, `ServerSettingChange`, `versionKnowledge`) | `src/shared/api/version.ts` |
| Galaxy rules, stat recommendations, beginner route, SCUM knowledge sections | `src/data/galaxy-wiki-content.data.ts` | pages and features |
| Guides | `src/data/guides.data.ts` | `src/shared/api/guides.ts` |
| Onboarding steps and Galaxy tips | `src/data/beginner-guide-complete.data.ts` (`OnboardingStep`, `GalaxySpecificTip`); progress in `src/shared/store/onboarding-progress.ts` | `src/shared/api/onboarding.ts` |
| Galaxy events (schedule only) | `src/data/galaxy-events.data.ts`; status is computed by `resolveEventStatus` from the schedule and the `GALAXY_SERVER.TIME_ZONE` date | `src/shared/api/galaxy-events.ts` |
| Galaxy server profile and constants | `src/domains/galaxy-server/profile/galaxy-server-profile.data.ts`, `src/shared/types/constants.ts` (`GALAXY_SERVER`) | `src/shared/api/galaxy-server.ts` |
| Galaxy server operations (welcome pack, vehicle support, newbie care, loot zones, Discord channels, join steps, rule groups) | `src/data/galaxy-server-info.ts` (`ServerInfoSection`) | `src/shared/api/galaxy-server.ts` |
| SCUM game overview | `src/data/scum-game-info.ts` (`GameOverview`) | `src/features/wiki/GameOverviewPanel.tsx` |
| SCUM wiki hub and catalog | `src/data/scum-wiki-hub.data.ts`, `public/assets/scum/wiki/scum-wiki-catalog.json` | `src/shared/api/scum-wiki.ts` |
| Trader missions | `src/data/scum-missions.data.ts` | guide detail |
| Labels for categories, priorities, statuses, freshness, scope, reliability | `src/shared/types/index.ts` | every badge and filter |
| UI strings | `src/i18n/locales/ko.json`, `src/i18n/locales/en.json` | `useLanguage().t` |

## Gates

| ID | Gate |
| --- | --- |
| C1 | A SCUM fact enters data only with a source id registered in `source-registry.data.ts` and read from the original; the original for patch notes is the Steam News API `GetNewsForApp` for app `513710`. |
| C2 | Every reader-facing text field is `LocalizedText` with `ko` and `en` stating the same fact; Korean site copy keeps the 합니다체 register the existing locale uses. |
| C3 | `verificationStatus` is `verified` only when the fact was read from its original; otherwise `partial` or `needs-review` with `reviewBefore` and `reviewReason`. |
| C4 | A time-bound fact carries its dates, and any status that follows from them is computed from those dates at one owner, never stored: event status comes from `resolveEventStatus`, and a state such as "experience event active" is derived from the events, never kept as a flag. |
| C5 | A SCUM version change updates, in one change: `current-version.data.ts` (history, settings, `versionKnowledge`), locale strings that name the version, `README.md`, `docs/research/scum-current-version.md`, and `docs/research/scum-source-register.md`. |
| C6 | Galaxy server policy comes only from Galaxy sources (Tier 5) and SCUM mechanics only from SCUM sources; one record never cites both kinds for one claim. |
| C7 | A count shown in copy that describes data is filled from that data's length through `formatNumber`, never typed into the string. |

## Actions

1. Read the original source and the owner file before changing a fact.
2. Register a new source in `source-registry.data.ts` and its register document, then cite its id.
3. Write both locales, then run the Korean review passes of the global korean-tone-context skill on the Korean text.
