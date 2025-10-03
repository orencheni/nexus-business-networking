import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GridProps {
  children: ReactNode;
  columns?: number | {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  justifyContent?: 'start' | 'center' | 'end' | 'between' | 'around';
  className?: string;
}

const gapClasses = {
  sm: 'gap-4',
  md: 'gap-6',
  lg: 'gap-8',
  xl: 'gap-12',
};

const alignItemsClasses = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const justifyContentClasses = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
};

export default function Grid({
  children,
  columns = 1,
  gap = 'md',
  alignItems,
  justifyContent,
  className
}: GridProps) {
  const getColumnsClass = (cols: number | typeof columns) => {
    if (typeof cols === 'number') {
      return `grid-cols-${cols}`;
    }

    const responsiveClasses = [];
    if (cols.sm) responsiveClasses.push(`sm:grid-cols-${cols.sm}`);
    if (cols.md) responsiveClasses.push(`md:grid-cols-${cols.md}`);
    if (cols.lg) responsiveClasses.push(`lg:grid-cols-${cols.lg}`);
    if (cols.xl) responsiveClasses.push(`xl:grid-cols-${cols.xl}`);

    return responsiveClasses.join(' ');
  };

  return (
    <div
      className={cn(
        'grid',
        getColumnsClass(columns),
        gapClasses[gap],
        alignItems && alignItemsClasses[alignItems],
        justifyContent && justifyContentClasses[justifyContent],
        className
      )}
    >
      {children}
    </div>
  );
}
