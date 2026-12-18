import { useQuery } from "@tanstack/react-query"
import { Alert, AlertDescription, Skeleton, Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui"
import { useLanguage } from "@/i18n"
import { versionInfoQuery } from "@/shared/api/version"

export function ServerSettingsTable() {
  const { t, pick } = useLanguage()
  const { data, isPending, isError } = useQuery(versionInfoQuery)

  if (isPending) {
    return <Skeleton className="h-80 w-full" />
  }

  if (isError) {
    return (
      <Alert tone="red">
        <AlertDescription>{t("version.loadError")}</AlertDescription>
      </Alert>
    )
  }

  return (
    <Table>
      <TableCaption>{t("serverSettings.caption")}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>{t("serverSettings.setting")}</TableHead>
          <TableHead>{t("serverSettings.value")}</TableHead>
          <TableHead>{t("serverSettings.range")}</TableHead>
          <TableHead>{t("serverSettings.location")}</TableHead>
          <TableHead>{t("serverSettings.introducedIn")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.serverSettings.map((setting) => (
          <TableRow key={setting.id}>
            <TableCell className="min-w-72">
              <p className="font-semibold text-ink">{setting.label}</p>
              {setting.variable === null ? null : <code className="font-mono text-xs break-all text-neon">{setting.variable}</code>}
              <p className="mt-1 text-xs leading-relaxed text-ink-dim">{pick(setting.note)}</p>
            </TableCell>
            <TableCell className="font-mono text-neon-yellow">{setting.value}</TableCell>
            <TableCell className="font-mono">{setting.range ?? t("common.notAvailable")}</TableCell>
            <TableCell className="font-mono text-xs whitespace-nowrap">{setting.location}</TableCell>
            <TableCell className="font-mono text-xs whitespace-nowrap">{setting.introducedIn}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
