import React from 'react';
import {
  Smile,
  Heart,
  Sparkles,
  Type,
  Gamepad2,
  Cat,
  EyeOff,
  ArrowRight,
  Hash,
  UserCheck,
  MessageSquare,
  Box,
  Gauge,
  Keyboard,
  CaseSensitive,
  Gift,
  Volume2,
  ShieldCheck,
  Clock,
  Share2,
  Mail,
  Mic,
  MonitorCheck,
  Palette,
  Puzzle,
  GraduationCap,
  Flame,
  MapPin,
  Swords,
  Package,
  Zap,
  Cake,
  Star,
  Trophy,
  Ruler,
  Bold,
} from 'lucide-react';

export function ToolIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'Smile':
      return <Smile className={className} aria-hidden="true" />;
    case 'Heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'Type':
      return <Type className={className} aria-hidden="true" />;
    case 'Gamepad2':
      return <Gamepad2 className={className} aria-hidden="true" />;
    case 'Cat':
      return <Cat className={className} aria-hidden="true" />;
    case 'EyeOff':
      return <EyeOff className={className} aria-hidden="true" />;
    case 'ArrowRight':
      return <ArrowRight className={className} aria-hidden="true" />;
    case 'Hash':
      return <Hash className={className} aria-hidden="true" />;
    case 'UserCheck':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'MessageSquare':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'Box':
      return <Box className={className} aria-hidden="true" />;
    case 'Gauge':
      return <Gauge className={className} aria-hidden="true" />;
    case 'Keyboard':
      return <Keyboard className={className} aria-hidden="true" />;
    case 'CaseSensitive':
      return <CaseSensitive className={className} aria-hidden="true" />;
    case 'Gift':
      return <Gift className={className} aria-hidden="true" />;
    case 'Volume2':
      return <Volume2 className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'Share2':
      return <Share2 className={className} aria-hidden="true" />;
    case 'Mail':
      return <Mail className={className} aria-hidden="true" />;
    case 'Mic':
      return <Mic className={className} aria-hidden="true" />;
    case 'MonitorCheck':
      return <MonitorCheck className={className} aria-hidden="true" />;
    case 'Palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'Puzzle':
      return <Puzzle className={className} aria-hidden="true" />;
    case 'GraduationCap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'Flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'MapPin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'Swords':
      return <Swords className={className} aria-hidden="true" />;
    case 'Package':
      return <Package className={className} aria-hidden="true" />;
    case 'Zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'Cake':
      return <Cake className={className} aria-hidden="true" />;
    case 'Star':
      return <Star className={className} aria-hidden="true" />;
    case 'Trophy':
      return <Trophy className={className} aria-hidden="true" />;
    case 'Ruler':
      return <Ruler className={className} aria-hidden="true" />;
    case 'Bold':
      return <Bold className={className} aria-hidden="true" />;
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
}
