import { cn } from "@/lib/utils";

interface TearTabsProps {
  text: string;
  count?: number;
  className?: string;
}

// Las tiras de teléfono de los carteles de la calle, con el nombre del animal
export default function TearTabs({ text, count = 9, className }: TearTabsProps): React.JSX.Element {
  const torn = Math.floor(count * 0.6);

  return (
    <div aria-hidden="true" className={cn("flex h-24 gap-0.5", className)}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn(
            "tab poster flex min-w-0 flex-1 items-center justify-center overflow-hidden text-base tracking-normal",
            i === torn && "tab-torn text-transparent",
            i === torn - 2 && "tab-loose",
          )}
        >
          <span className="[writing-mode:vertical-rl]">{text}</span>
        </span>
      ))}
    </div>
  );
}
