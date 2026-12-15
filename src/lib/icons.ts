import {
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Calculator,
  FlaskConical,
  GraduationCap,
  HardHat,
  HeartPulse,
  Laptop,
  Leaf,
  Scale,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { CareerIcon } from '../../shared/content';

export const CAREER_ICON: Record<CareerIcon, { Icon: LucideIcon; label: string }> = {
  hardhat: { Icon: HardHat, label: 'Casco' },
  wrench: { Icon: Wrench, label: 'Llave' },
  graduation: { Icon: GraduationCap, label: 'Birrete' },
  flask: { Icon: FlaskConical, label: 'Laboratorio' },
  calculator: { Icon: Calculator, label: 'Calculadora' },
  laptop: { Icon: Laptop, label: 'Computadora' },
  briefcase: { Icon: BriefcaseBusiness, label: 'Maletín' },
  book: { Icon: BookOpen, label: 'Libro' },
  building: { Icon: Building2, label: 'Edificio' },
  heart: { Icon: HeartPulse, label: 'Salud' },
  scale: { Icon: Scale, label: 'Balanza' },
  leaf: { Icon: Leaf, label: 'Hoja' },
};

export const careerIcon = (icon: CareerIcon) => (CAREER_ICON[icon] ?? CAREER_ICON.graduation).Icon;
