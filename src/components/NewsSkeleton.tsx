import { Skeleton } from "@/components/ui/skeleton";

export default function NewsSkeleton(): React.JSX.Element {
  return (
    <div className="grid gap-10 border-t-2 border-foreground pt-5 lg:grid-cols-[1.4fr_1fr]">
      <Skeleton className="aspect-[3/2]" />
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-40" />
        <Skeleton className="h-24" />
      </div>
    </div>
  );
}
