import React from 'react';
import { cn } from '@/lib/utils';

type StatusType = 'pending' | 'confirmed' | 'in_transit' | 'delivered' | 'cancelled' | 'active' | 'inactive';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'bg-warning-light text-warning',
  },
  confirmed: {
    label: 'Confirmed',
    className: 'bg-info/10 text-info',
  },
  in_transit: {
    label: 'In Transit',
    className: 'bg-primary-light text-primary',
  },
  delivered: {
    label: 'Delivered',
    className: 'bg-success-light text-success',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-destructive/10 text-destructive',
  },
  active: {
    label: 'Active',
    className: 'bg-success-light text-success',
  },
  inactive: {
    label: 'Inactive',
    className: 'bg-muted text-muted-foreground',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
};
