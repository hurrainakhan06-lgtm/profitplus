"use client";
import {
  LayoutGrid, Monitor, Megaphone, Archive, Mail, RefreshCw, Bell, Settings,
  ClipboardList, Truck, CreditCard, PieChart, Search, Clock, DollarSign,
  CloudDownload, TrendingUp, FileText, Share2, Edit3, Box, Globe, List,
  ShoppingCart, XSquare, CornerUpLeft, ArrowUpDown, RefreshCcw, AlignLeft,
  CheckSquare, Sliders, Users, Cloud, UserPlus, CircleDollarSign,
  ChevronDown, ChevronRight, Home, Plus, MoreVertical, Filter, Calendar,
  ArrowUpRight, ArrowDownRight, Package, Sparkles, LucideProps,
} from "lucide-react";

const MAP: Record<string, React.ComponentType<LucideProps>> = {
  LayoutGrid, Monitor, Megaphone, Archive, Mail, RefreshCw, Bell, Settings,
  ClipboardList, Truck, CreditCard, PieChart, Search, Clock, DollarSign,
  CloudDownload, TrendingUp, FileText, Share2, Edit3, Box, Globe, List,
  ShoppingCart, XSquare, CornerUpLeft, ArrowUpDown, RefreshCcw, AlignLeft,
  CheckSquare, Sliders, Users, Cloud, UserPlus, CircleDollarSign,
  ChevronDown, ChevronRight, Home, Plus, MoreVertical, Filter, Calendar,
  ArrowUpRight, ArrowDownRight, Package, Sparkles,
};

export default function Icon({ name, className, size }: { name: string; className?: string; size?: number }) {
  const Cmp = MAP[name];
  if (!Cmp) return <span className={`inline-block ${className}`} style={{ width: size, height: size }} />;
  return <Cmp className={className} size={size} strokeWidth={1.8} />;
}
