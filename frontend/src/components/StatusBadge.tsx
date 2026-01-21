import { cn } from '@/lib/utils';
import { Task } from '@/types';

interface StatusBadgeProps {
  status: Task['status'];
}

const statusConfig = {
  pending: {
    label: 'Pending',
    className: 'status-pending',
  },
  progress: {
    label: 'In Progress',
    className: 'status-progress',
  },
  completed: {
    label: 'Completed',
    className: 'status-completed',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
}
