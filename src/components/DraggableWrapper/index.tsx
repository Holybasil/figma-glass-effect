import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

interface DraggableWrapperProps {
  id: string;
  offset: { x: number; y: number };
  left: string;
  top: string;
  children: React.ReactNode;
  panel?: React.ReactNode;
}

const DraggableWrapper = ({
  id,
  offset,
  left,
  top,
  children,
  panel,
}: DraggableWrapperProps) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style: React.CSSProperties = {
    position: "fixed",
    left: `calc(${left} + ${offset.x}px)`,
    top: `calc(${top} + ${offset.y}px)`,
    translate: "-50% -50%",
    cursor: transform ? "grabbing" : "grab",
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative"
      {...listeners}
      {...attributes}
    >
      {children}
      {panel}
    </div>
  );
};

export default DraggableWrapper;
