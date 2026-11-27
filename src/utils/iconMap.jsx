import React from 'react';
import {
  BookOpen,
  GlassWater,
  Footprints,
  GraduationCap,
  Heart,
  Smile,
  Moon,
  Dumbbell,
  Coffee,
  Sparkles,
  Music,
  Apple,
  Pencil,
  Sun,
  Flame,
  Check,
  Plus,
  Trash2,
  Edit2,
  X,
  ChevronDown,
  ShoppingBag,
  Sprout,
  Calendar,
  Settings,
  BarChart2,
  Home,
  Flower2,
  BookMarked
} from 'lucide-react';

export const HABIT_ICONS = [
  { name: 'BookOpen', label: 'Reading', icon: BookOpen },
  { name: 'GlassWater', label: 'Hydration', icon: GlassWater },
  { name: 'Footprints', label: 'Walking', icon: Footprints },
  { name: 'GraduationCap', label: 'Study', icon: GraduationCap },
  { name: 'Heart', label: 'Self Care', icon: Heart },
  { name: 'Moon', label: 'Sleep', icon: Moon },
  { name: 'Dumbbell', label: 'Workout', icon: Dumbbell },
  { name: 'Coffee', label: 'Routine', icon: Coffee },
  { name: 'Sparkles', label: 'Mindfulness', icon: Sparkles },
  { name: 'Apple', label: 'Nutrition', icon: Apple },
  { name: 'Music', label: 'Creativity', icon: Music },
  { name: 'Pencil', label: 'Journaling', icon: Pencil }
];

export function getHabitIcon(iconName, size = 18, color = 'currentColor') {
  switch (iconName) {
    case 'BookOpen':
    case 'book':
      return <BookOpen size={size} color={color} strokeWidth={2} />;
    case 'GlassWater':
    case 'water':
      return <GlassWater size={size} color={color} strokeWidth={2} />;
    case 'Footprints':
    case 'walk':
      return <Footprints size={size} color={color} strokeWidth={2} />;
    case 'GraduationCap':
    case 'study':
      return <GraduationCap size={size} color={color} strokeWidth={2} />;
    case 'Heart':
      return <Heart size={size} color={color} strokeWidth={2} />;
    case 'Moon':
      return <Moon size={size} color={color} strokeWidth={2} />;
    case 'Dumbbell':
      return <Dumbbell size={size} color={color} strokeWidth={2} />;
    case 'Coffee':
      return <Coffee size={size} color={color} strokeWidth={2} />;
    case 'Sparkles':
      return <Sparkles size={size} color={color} strokeWidth={2} />;
    case 'Apple':
      return <Apple size={size} color={color} strokeWidth={2} />;
    case 'Music':
      return <Music size={size} color={color} strokeWidth={2} />;
    case 'Pencil':
      return <Pencil size={size} color={color} strokeWidth={2} />;
    default:
      return <Sprout size={size} color={color} strokeWidth={2} />;
  }
}
