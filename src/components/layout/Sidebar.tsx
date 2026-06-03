import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { 
  LayoutDashboard, Users, UserPlus, CreditCard, Dumbbell, 
  UserCircle, Calendar, Target, Activity, Apple, 
  CheckSquare, Megaphone, Receipt, DollarSign, Wallet,
  Box, ShoppingBag, Store, PieChart, Sparkles, Settings,
  X
} from 'lucide-react';

// navCategories structured for Bento Grid Theme
const navCategories = [
  {
    title: 'Core Management',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Members', path: '/members', icon: Users },
      { name: 'Leads & CRM', path: '/leads-crm', icon: UserPlus },
      { name: 'Memberships', path: '/memberships', icon: CreditCard },
    ]
  },
  {
    title: 'Operations',
    items: [
      { name: 'Trainers', path: '/trainers', icon: Dumbbell },
      { name: 'Employees', path: '/employees', icon: UserCircle },
      { name: 'Classes', path: '/classes', icon: Calendar },
      { name: 'Personal Training', path: '/personal-training', icon: Target },
      { name: 'Workouts', path: '/workouts', icon: Activity },
      { name: 'Nutrition', path: '/nutrition', icon: Apple },
      { name: 'Attendance', path: '/attendance', icon: CheckSquare },
    ]
  },
  {
    title: 'Sales & Finance',
    items: [
      { name: 'Marketing', path: '/marketing', icon: Megaphone },
      { name: 'Sales & POS', path: '/sales-pos', icon: Receipt },
      { name: 'Payments', path: '/payments', icon: DollarSign },
      { name: 'Finance', path: '/finance', icon: Wallet },
      { name: 'Inventory', path: '/inventory', icon: Box },
    ]
  },
  {
    title: 'E-Commerce Store',
    items: [
      { name: 'Store Overview', path: '/ecommerce', icon: ShoppingBag },
      { name: 'Products', path: '/ecommerce-products', icon: Box },
      { name: 'Orders', path: '/ecommerce-orders', icon: Receipt },
    ]
  },
  {
    title: 'Fitness Marketplace',
    items: [
      { name: 'Marketplace Overview', path: '/marketplace', icon: Store },
      { name: 'Vendors', path: '/marketplace-vendors', icon: Users },
      { name: 'Services', path: '/marketplace-services', icon: Dumbbell },
    ]
  },
  {
    title: 'Business Intelligence',
    items: [
      { name: 'Reports & Analytics', path: '/reports', icon: PieChart },
      { name: 'AI Assistant', path: '/ai-assistant', icon: Sparkles },
      { name: 'Settings', path: '/settings', icon: Settings },
    ]
  }
];

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  return (
    <aside className="w-64 bg-[#1e1b4b] text-slate-300 border-r border-slate-200/10 flex flex-col h-full shrink-0 transition-all duration-300">
      <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
        <div className="flex items-center gap-2 text-white">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">FitZone</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      
      <div className="px-4 py-3 border-b border-slate-800">
         <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Fitness Ecosystem</div>
      </div>

      <nav className="flex-1 overflow-y-auto space-y-1 p-3 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {navCategories.map((category, index) => (
          <div key={index} className="mb-4 last:mb-0">
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 py-2">
              {category.title}
            </div>
            <div className="space-y-1">
              {category.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    if (onClose && window.innerWidth < 768) {
                      onClose();
                    }
                  }}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive 
                        ? "bg-indigo-600/20 text-white border border-indigo-400/20" 
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    )
                  }
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
      
      <div className="p-4 mt-auto border-t border-white/5">
        <div className="bg-indigo-900/40 p-3 rounded-lg border border-indigo-500/20">
          <p className="text-[10px] text-indigo-300 font-semibold uppercase tracking-wider">Pro Plan Active</p>
          <p className="text-xs text-white mt-1 font-medium">Unlimited Ecosystem Access</p>
        </div>
      </div>
    </aside>
  );
}
