import { BookOpenText, ExternalLink, SearchX } from "lucide-react"
import { AnimatedList } from "@/components/motion"
import {
  Button,
  Card,
  CardContent,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  ExternalAnchor,
} from "@/components/ui"
import { useLanguage } from "@/i18n"

export type WikiExtract = {
  title: string
  text: string
  url: string | undefined
}

export type WikiExtractGridProps = {
  extracts: readonly WikiExtract[]
  sourceName: string
}

const ORIGINAL_LINK_CLASS =
  "inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-label text-neon transition-colors hover:text-neon-violet"

export function WikiExtractGrid({ extracts, sourceName }: WikiExtractGridProps) {
  const { t } = useLanguage()

  if (extracts.length === 0) {
    return <EmptyState icon={SearchX} title={t("wiki.noResults")} description={t("wiki.noResultsDesc")} />
  }

  return (
    <AnimatedList
      className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      items={extracts.map((extract) => ({
        id: extract.title,
        content: (
          <Card interactive className="h-full">
            <CardContent className="h-full">
              <p className="font-mono text-eyebrow uppercase text-neon-violet">{t("wiki.extractLabel", { title: sourceName })}</p>
              <CardTitle lang="en" className="text-lg">
                {extract.title}
              </CardTitle>
              <p lang="en" className="line-clamp-6 text-sm leading-relaxed text-ink-dim">
                {extract.text}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <BookOpenText aria-hidden />
                      {t("wiki.readExtract")}
                    </Button>
                  </DialogTrigger>
                  <DialogContent closeLabel={t("common.close")} className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle lang="en" className="normal-case">
                        {extract.title}
                      </DialogTitle>
                      <DialogDescription>{t("wiki.extractSource", { name: sourceName })}</DialogDescription>
                    </DialogHeader>
                    <div lang="en" className="flex flex-col gap-4 text-sm leading-[1.85] text-ink-dim">
                      {extract.text
                        .split("\n")
                        .map((paragraph) => paragraph.trim())
                        .filter((paragraph) => paragraph.length > 0)
                        .map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                    {extract.url === undefined ? null : (
                      <ExternalAnchor href={extract.url} className={ORIGINAL_LINK_CLASS}>
                        {t("wiki.openOriginal")}
                        <ExternalLink aria-hidden className="size-4" />
                      </ExternalAnchor>
                    )}
                  </DialogContent>
                </Dialog>
                {extract.url === undefined ? null : (
                  <ExternalAnchor href={extract.url} className={ORIGINAL_LINK_CLASS}>
                    {t("wiki.openOriginal")}
                    <ExternalLink aria-hidden className="size-4" />
                  </ExternalAnchor>
                )}
              </div>
            </CardContent>
          </Card>
        ),
      }))}
    />
  )
}
