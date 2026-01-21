import { cn } from '@/lib/utils';
import { Task } from '@/types';

interface PriorityBadgeProps {
  priority: Task['priority'];
}

const priorityConfig = {
  low: {
    label: 'Low',
    className: 'priority-low',
  },
  medium: {
    label: 'Medium',
    className: 'priority-medium',
  },
  high: {
    label: 'High',
    className: 'priority-high',
  },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
