import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import type { Application } from "../types/application";

interface Props {
    application: Application
}

export default function KanbanCard({ application }: Props){
    const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable(
        {
            id: application.id
        }
    );

    const style = {
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.5 : 1,
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="rounded-md border border-gray-200 bg-white p-3 shadow-sm cursor-grab active:cursor-grabbing"
        >
            <p className="text-sm font-semibold text-gray-900">{application.company}</p>
            <p className="text-xs text-gray-500 mt-1">{application.role}</p>
            {application.salary_min && (
                <p className="text-xs text-gray-400 mt-1">
                ${application.salary_min.toLocaleString()} – ${application.salary_max?.toLocaleString()}
                </p>
            )}
        </div>
    )
}