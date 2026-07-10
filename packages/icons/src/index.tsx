import {
  Banknote,
  BarChart3,
  Building,
  Calculator,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CreditCard,
  File,
  IdCard,
  Info,
  LineChart,
  List,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sun,
  User,
  Users,
  Wallet,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

export const iconRegistry = {
  Banknote,
  BarChart3,
  Building,
  Calculator,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  File,
  IdCard,
  Info,
  LineChart,
  List,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sun,
  User,
  Users,
  Wallet,
} as const satisfies Record<string, LucideIcon>;

export type MfeIconName = keyof typeof iconRegistry;

export interface MfeIconProps extends Omit<LucideProps, 'ref'> {
  name: string;
  size?: number;
}

export function MfeIcon({ name, size = 20, className, strokeWidth = 2, ...props }: MfeIconProps) {
  const Icon = iconRegistry[name as MfeIconName] ?? CircleHelp;
  return (
    <Icon
      size={size}
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden
      {...props}
    />
  );
}
