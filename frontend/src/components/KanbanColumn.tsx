import { useDroppable } from "@dnd-kit/core";
import { type Application, type ApplicationStatus } from "../types/application";
import KanbanCard from "./KanbanCard";

interface Props {
    status: ApplicationStatus;
    label: string;
    apps: Application[];
    colorClass: string;
}

export default function KanbanColumn({ status, label, apps, colorClass }: Props) {
    const { setNodeRef, isOver } = useDroppable(
        {
            id: status,
        }
    )

    return (
        <div
            className={`rounded-lg border border-t-4 border-gray-200 bg-gray-50 ${colorClass} ${
                isOver ? "ring-2 ring-indigo-400 bg-indigo-50" : ""
            }`}
        >
            <div className="flex items-center justify-between px-4 py-3">
                <h3 className="text-sm font-semibold text-gray-900">{label}</h3>
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-200 px-1.5 text-xs font-medium text-gray-700">
                {apps.length}
                </span>
            </div>

            <div ref={setNodeRef} className="min-h-[200px] space-y-3 px-3 pb-3">
                {apps.length === 0 ? (
                <p className="py-8 text-center text-xs text-gray-400">
                    No applications
                </p>
                ) : (
                apps.map((app) => (
                    <KanbanCard key={app.id} application={app} />
                ))
                )}
            </div>
        </div>
    )
}