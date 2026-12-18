import { Skeleton } from "@/components/ui"

const GUIDE_SKELETON_COUNT = 5
const PAGE_SKELETON_TILE_COUNT = 6

export function GuideCardSkeleton() {
  return (
    <div className="cy-chamfer grid gap-5 bg-panel p-5 ring-1 ring-inset ring-line sm:grid-cols-[15rem_1fr]">
      <Skeleton className="h-40 w-full" />
      <div className="flex flex-col gap-3">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex gap-2">
          <Skeleton className="h-7 w-24" />
          <Skeleton className="h-7 w-24" />
        </div>
      </div>
    </div>
  )
}

export function GuideListSkeleton() {
  return (
    <div className="grid gap-4">
      {Array.from({ length: GUIDE_SKELETON_COUNT }, (_, index) => (
        <GuideCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function GuideDetailSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-shell flex-col gap-5 px-5 pt-36 sm:px-8">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-14 w-3/4" />
      <Skeleton className="h-80 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      <Skeleton className="h-8 w-1/2" />
      <Skeleton className="h-4 w-1/3" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: PAGE_SKELETON_TILE_COUNT }, (_, index) => (
          <Skeleton key={index} className="h-40 w-full" />
        ))}
      </div>
    </div>
  )
}
