import React from 'react';
import { MessageSquare, LayoutGrid, BarChart3, Shield, Users, BookOpen, User } from 'lucide-react';

interface SidebarProps {
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export default function Sidebar({ activeNav, setActiveNav }: SidebarProps) {
  const menuItems = [
    { id: 'command', label: 'Command Center', icon: MessageSquare },
    { id: 'options', label: 'Option Two', icon: LayoutGrid },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'compliance', label: 'Compliance', icon: Shield },
    { id: 'workforce', label: 'Workforce', icon: Users },
    { id: 'learning', label: 'Learning', icon: BookOpen },
  ];

  return (
    <aside className="sidebar select-none">
      <div className="brand cursor-pointer" onClick={() => setActiveNav('command')}>
        <div className="brand-mark">
          <svg width="20" height="20" viewBox="0 0 20 20">
            <rect x="2" y="3" width="13" height="3" rx="1.5" fill="#fff" />
            <rect x="2" y="8.5" width="9" height="3" rx="1.5" fill="#fff" opacity=".85" />
            <rect x="2" y="14" width="13" height="3" rx="1.5" fill="#fff" opacity=".7" />
          </svg>
        </div>
        <div>
          <div className="brand-name">Edrevel</div>
          <div className="brand-tag">Skills Intelligence</div>
        </div>
      </div>
      
      <div className="nav-label">Intelligence</div>
      
      <nav className="nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={activeNav === item.id ? 'on' : ''}
              id={`nav-${item.id}`}
            >
              <Icon className="ico" />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="sidebar-foot">
        <div className="av">JO</div>
        <div className="truncate">
          <b className="truncate">Joe</b>
          <span className="truncate block">Cell Industries · Admin</span>
        </div>
      </div>
    </aside>
  );
}
