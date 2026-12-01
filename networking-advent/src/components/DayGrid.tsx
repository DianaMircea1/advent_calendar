import type { Day, Progress, Status } from "../types";
import { useColumns } from "../hooks/useColumns";
import DayCard from "./DayCard";

interface Props {
  days: Day[];
  total: number;
  getStatus: (day: number) => Status;
  progress: Progress;
  onSelect: (day: number) => void;
}

export default function DayGrid({ days, total, getStatus, progress, onSelect }: Props) {
  const columns = useColumns();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: 16,
      }}
    >
      {Array.from({ length: total }, (_, i) => {
        const n = i + 1;
        const data = days.find((d) => d.day === n);
        return (
          <DayCard
            key={n}
            day={n}
            title={data?.title ?? "În curând"}
            status={getStatus(n)}
            doneAt={progress[n]?.doneAt}
            onClick={() => onSelect(n)}
          />
        );
      })}
    </div>
  );
}
