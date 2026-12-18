export const SCUM_STEAM_APP_ID = 513710

export const SCUM_STEAM_STORE_URL = `https://store.steampowered.com/app/${SCUM_STEAM_APP_ID}/SCUM/`

export const SCUM_STEAM_NEWS_API_URL = `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${SCUM_STEAM_APP_ID}`

export function steamNewsSourceId(gid: string): string {
  return `source-steam-news-${gid}`
}

export function steamNewsUrl(gid: string): string {
  return `https://store.steampowered.com/news/app/${SCUM_STEAM_APP_ID}/view/${gid}`
}
