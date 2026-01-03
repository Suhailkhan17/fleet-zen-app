import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MobileLayoutProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  noPadding?: boolean;
}

export const MobileLayout: React.FC<MobileLayoutProps> = ({
  children,
  className,
  header,
  footer,
  noPadding = false,
}) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {header && (
        <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-lg border-b border-border safe-area-inset">
          {header}
        </header>
      )}
      <main
        className={cn(
          'flex-1 overflow-y-auto hide-scrollbar',
          !noPadding && 'p-4',
          className
        )}
      >
        {children}
      </main>
      {footer && (
        <footer className="sticky bottom-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border safe-area-inset">
          {footer}
        </footer>
      )}
    </div>
  );
};

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface BottomNavProps {
  items: {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    onClick: () => void;
  }[];
}

export const BottomNav: React.FC<BottomNavProps> = ({ items }) => {
  return (
    <nav className="flex items-center justify-around py-2 px-4">
      {items.map((item, index) => (
        <button
          key={index}
          onClick={item.onClick}
          className={cn(
            'flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all duration-200',
            item.active
              ? 'text-primary bg-primary-light'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-xs font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};
