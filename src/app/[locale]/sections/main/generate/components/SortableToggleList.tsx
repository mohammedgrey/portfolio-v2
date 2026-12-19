import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  restrictToParentElement,
  restrictToVerticalAxis,
} from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { type FC, type ReactNode, useId } from "react";
import type { OrderedToggle } from "../resumeOptions";
import SortableToggleItem from "./SortableToggleItem";

export type SortableToggleListProps = Readonly<{
  items: OrderedToggle[];
  getLabel: (id: string) => string;
  renderDetails?: (id: string) => ReactNode;
  onChange: (items: OrderedToggle[]) => void;
}>;

const SortableToggleList: FC<SortableToggleListProps> = ({
  items,
  getLabel,
  renderDetails,
  onChange,
}) => {
  const contextId = useId();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;

    const from = items.findIndex(({ id }) => id === active.id);
    const to = items.findIndex(({ id }) => id === over.id);
    onChange(arrayMove(items, from, to));
  };

  const handleToggle = (id: string, enabled: boolean) => {
    onChange(items.map((item) => (item.id === id ? { id, enabled } : item)));
  };

  return (
    <DndContext
      id={contextId}
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis, restrictToParentElement]}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <ul className="space-y-2">
          {items.map(({ id, enabled }) => (
            <SortableToggleItem
              key={id}
              id={id}
              label={getLabel(id)}
              enabled={enabled}
              onToggle={(value) => handleToggle(id, value)}
            >
              {renderDetails?.(id)}
            </SortableToggleItem>
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
};

export default SortableToggleList;
