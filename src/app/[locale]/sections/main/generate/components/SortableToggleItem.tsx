import { Switch } from "@/components/ui/switch";
import { useAppTranslations } from "@/i18n";
import { cn } from "@/lib/utils";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { type FC, type ReactNode } from "react";

export type SortableToggleItemProps = Readonly<{
  id: string;
  label: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  children?: ReactNode;
}>;

const SortableToggleItem: FC<SortableToggleItemProps> = ({
  id,
  label,
  enabled,
  onToggle,
  children,
}) => {
  const t = useAppTranslations("HomePage");
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <li
      ref={setNodeRef}
      data-testid={`sortable-${id}`}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn(
        "relative rounded-md border bg-card p-2",
        isDragging && "z-10 border-primary shadow-lg",
      )}
    >
      <div className="flex items-start gap-2">
        <button
          ref={setActivatorNodeRef}
          type="button"
          className="touch-none cursor-grab rounded p-1 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary active:cursor-grabbing"
          {...attributes}
          {...listeners}
          aria-label={t("generate.builder.dragHandle", { name: label })}
        >
          <GripVertical className="size-4" />
        </button>
        <div
          className={cn(
            "min-w-0 flex-1 space-y-2 py-0.5 text-sm transition-opacity",
            !enabled && "opacity-50",
          )}
        >
          <p>{label}</p>
          {children}
        </div>
        <Switch
          className="mt-1"
          checked={enabled}
          onCheckedChange={onToggle}
          aria-label={t("generate.builder.include", { name: label })}
        />
      </div>
    </li>
  );
};

export default SortableToggleItem;
