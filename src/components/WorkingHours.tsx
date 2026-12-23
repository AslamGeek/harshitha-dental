import { CLINIC_CONFIG } from '../config/clinic';

interface WorkingHoursProps {
  compact?: boolean;
  showNote?: boolean;
}

export function WorkingHours({ compact = false, showNote = false }: WorkingHoursProps) {
  if (compact) {
    return (
      <dl className="space-y-2 text-sm tabular-nums">
        {CLINIC_CONFIG.workingHours.groups.map((group) => (
          <div key={group.days} className="flex flex-col sm:flex-row sm:justify-between gap-1">
            <dt className="font-medium text-[#122023]">{group.days}</dt>
            <dd className="text-[#526266] sm:text-right flex flex-col sm:items-end gap-0.5">
              {group.sessions.map((session) => (
                <span key={session.label}>
                  {session.start} – {session.end}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <div>
      <dl className="divide-y divide-[#E6ECEF] border-t border-b border-[#E6ECEF]">
        {CLINIC_CONFIG.workingHours.groups.map((group) => (
          <div
            key={group.days}
            className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm tabular-nums"
          >
            <dt className="font-medium text-[#122023]">{group.days}</dt>
            <dd className="text-[#526266] flex flex-wrap gap-x-4 gap-y-1">
              {group.sessions.map((session) => (
                <span key={session.label}>
                  {session.start} – {session.end}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      {showNote && (
        <p className="mt-3 text-xs leading-relaxed text-[#526266]">
          {CLINIC_CONFIG.workingHours.note}
        </p>
      )}
    </div>
  );
}
