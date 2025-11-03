"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Bell, ChevronDown, Menu } from "lucide-react";
import MetricsBar from "./MetricsBar";
import { metrics } from "@/data/metrics";

export default function TopBar({ mobileMenuOpen, setMobileMenuOpen }: { mobileMenuOpen: boolean; setMobileMenuOpen: (open: boolean) => void }) {
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setShowAccountMenu(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900/50 bg-black">
      {/* Desktop: single row */}
      <div className="hidden md:flex px-4 sm:px-6 py-1.5 items-center gap-3">
        {/* Left: metrics row (scrollable on small screens) */}
        <div className="flex-1 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-3">
            <MetricsBar metrics={metrics} />
            
            {/* Search field with metrics */}
            <div className="relative hidden md:block">
              <input
                placeholder="Search Instruments"
                className="bg-transparent border border-zinc-800 rounded-3xl pl-4 pr-12 py-2 text-[13px] text-zinc-300 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-700 focus:shadow-[inset_4px_4px_8px_rgba(249,115,22,0.15)] w-48"
                onKeyDown={(e) => {
                  if (e.key === "Enter") alert("Search is demo only");
                }}
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-gradient-to-t from-orange-600 via-orange-500/40 via-30% to-black flex items-center justify-center hover:from-orange-700 hover:via-orange-600/40 transition-all shadow-md">
                <Search className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: actions only */}
        <div className="flex items-center gap-1.5">
          {/* Notifications */}
          <div className="relative" ref={notificationsRef}>
            <button 
              className="p-1 rounded-md hover:bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 transition-colors relative" 
              title="Notifications"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowAccountMenu(false);
                setShowUserMenu(false);
              }}
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-orange-500 rounded-full"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl overflow-hidden">
                <div className="p-3 border-b border-zinc-800">
                  <h3 className="text-xs font-semibold text-white">Notifications</h3>
                </div>
                <div className="p-2 space-y-1 max-h-96 overflow-y-auto">
                  <div className="text-xs text-zinc-400 p-2.5 bg-zinc-800/50 rounded hover:bg-zinc-800/70 cursor-pointer">
                    <p className="font-medium text-zinc-200 mb-0.5">Trade Executed</p>
                    <p className="text-[11px]">Your order for EUR/USD has been filled</p>
                    <p className="text-zinc-500 mt-0.5 text-[10px]">2 minutes ago</p>
                  </div>
                  <div className="text-xs text-zinc-400 p-2.5 bg-zinc-800/50 rounded hover:bg-zinc-800/70 cursor-pointer">
                    <p className="font-medium text-zinc-200 mb-0.5">Margin Alert</p>
                    <p className="text-[11px]">Your margin level is at 205.30%</p>
                    <p className="text-zinc-500 mt-0.5 text-[10px]">15 minutes ago</p>
                  </div>
                  <div className="text-xs text-zinc-400 p-2.5 bg-zinc-800/50 rounded hover:bg-zinc-800/70 cursor-pointer">
                    <p className="font-medium text-zinc-200 mb-0.5">Market Update</p>
                    <p className="text-[11px]">USD strengthening against major pairs</p>
                    <p className="text-zinc-500 mt-0.5 text-[10px]">1 hour ago</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Account Dropdown */}
          <div className="relative hidden sm:block" ref={accountMenuRef}>
            <button 
              className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 hover:bg-zinc-800/80 transition-colors"
              onClick={() => {
                setShowAccountMenu(!showAccountMenu);
                setShowUserMenu(false);
                setShowNotifications(false);
              }}
            >
              <span className="text-xs text-white hidden lg:block">Main USD Account</span>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            {showAccountMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl overflow-hidden">
                <div className="p-1.5">
                  <button className="w-full text-left px-2.5 py-2 text-xs text-white hover:bg-zinc-800 rounded flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-[9px] font-bold">M</div>
                    <div>
                      <div className="font-medium">Main USD Account</div>
                      <div className="text-[10px] text-zinc-400">$10,500.00</div>
                    </div>
                  </button>
                  <button className="w-full text-left px-2.5 py-2 text-xs text-zinc-300 hover:bg-zinc-800 rounded flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-[9px] font-bold">E</div>
                    <div>
                      <div>EUR Trading Account</div>
                      <div className="text-[10px] text-zinc-500">€8,234.50</div>
                    </div>
                  </button>
                  <button className="w-full text-left px-2.5 py-2 text-xs text-zinc-300 hover:bg-zinc-800 rounded flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-[9px] font-bold">D</div>
                    <div>
                      <div>Demo Account</div>
                      <div className="text-[10px] text-zinc-500">$100,000.00</div>
                    </div>
                  </button>
                </div>
                <div className="border-t border-zinc-800 p-1.5">
                  <button className="w-full text-left px-2.5 py-1.5 text-xs text-orange-400 hover:bg-zinc-800 rounded">
                    + Add New Account
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Dropdown */}
          <div className="relative" ref={userMenuRef}>
            <button 
              className="flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 hover:bg-zinc-800/80 transition-colors"
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowAccountMenu(false);
                setShowNotifications(false);
              }}
            >
              <div className="h-7 w-7 rounded-full overflow-hidden">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=AlexRoda" 
                  alt="Alex Roda"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-medium text-white leading-tight">Alex Roda</p>
                <p className="text-[10px] text-zinc-500 leading-tight">ID: 944 869 XD</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl overflow-hidden">
                <div className="p-3 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-zinc-600 to-zinc-500 flex items-center justify-center text-xs font-bold text-white">
                      AR
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Alex Roda</p>
                      <p className="text-[10px] text-zinc-400">alex.roda@trading.com</p>
                    </div>
                  </div>
                </div>
                <div className="p-1.5">
                  <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                    Profile Settings
                  </button>
                  <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                    Account Preferences
                  </button>
                  <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                    Security
                  </button>
                  <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                    Help & Support
                  </button>
                </div>
                <div className="border-t border-zinc-800 p-1.5">
                  <button className="w-full text-left px-2.5 py-1.5 text-xs text-red-400 hover:bg-zinc-800 rounded">
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="p-1 rounded-md hover:bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 transition-colors md:hidden">
            <Menu className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile: two rows */}
      <div className="md:hidden">
        {/* First row: search and actions */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-zinc-900/30">
          {/* Sidebar toggle */}
          <button 
            className="p-1.5 rounded-md hover:bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-4 w-4" />
          </button>

          {/* Search field */}
          <div className="relative flex-1">
            <input
              placeholder="Search"
              className="bg-transparent border border-zinc-800 rounded-2xl pl-3 pr-10 py-1.5 text-xs text-zinc-300 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-700 w-full"
              onKeyDown={(e) => {
                if (e.key === "Enter") alert("Search is demo only");
              }}
            />
            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-gradient-to-t from-orange-600 via-orange-500/40 via-30% to-black flex items-center justify-center">
              <Search className="h-3 w-3 text-white" strokeWidth={2.5} />
            </button>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-1">
            {/* Notifications */}
            <div className="relative" ref={notificationsRef}>
              <button 
                className="p-1.5 rounded-md hover:bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 transition-colors relative" 
                title="Notifications"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowAccountMenu(false);
                  setShowUserMenu(false);
                }}
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-orange-500 rounded-full"></span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl overflow-hidden">
                  <div className="p-3 border-b border-zinc-800">
                    <h3 className="text-xs font-semibold text-white">Notifications</h3>
                  </div>
                  <div className="p-2 space-y-1 max-h-96 overflow-y-auto">
                    <div className="text-xs text-zinc-400 p-2.5 bg-zinc-800/50 rounded hover:bg-zinc-800/70 cursor-pointer">
                      <p className="font-medium text-zinc-200 mb-0.5">Trade Executed</p>
                      <p className="text-[11px]">Your order for EUR/USD has been filled</p>
                      <p className="text-zinc-500 mt-0.5 text-[10px]">2 minutes ago</p>
                    </div>
                    <div className="text-xs text-zinc-400 p-2.5 bg-zinc-800/50 rounded hover:bg-zinc-800/70 cursor-pointer">
                      <p className="font-medium text-zinc-200 mb-0.5">Margin Alert</p>
                      <p className="text-[11px]">Your margin level is at 205.30%</p>
                      <p className="text-zinc-500 mt-0.5 text-[10px]">15 minutes ago</p>
                    </div>
                    <div className="text-xs text-zinc-400 p-2.5 bg-zinc-800/50 rounded hover:bg-zinc-800/70 cursor-pointer">
                      <p className="font-medium text-zinc-200 mb-0.5">Market Update</p>
                      <p className="text-[11px]">USD strengthening against major pairs</p>
                      <p className="text-zinc-500 mt-0.5 text-[10px]">1 hour ago</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button 
                className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-2 py-1 hover:bg-zinc-800/80 transition-colors"
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowAccountMenu(false);
                  setShowNotifications(false);
                }}
              >
                <div className="h-5 w-5 rounded-full overflow-hidden">
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=AlexRoda" 
                    alt="Alex Roda"
                    className="h-full w-full object-cover"
                  />
                </div>
                <ChevronDown className="h-3 w-3 text-zinc-400" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl overflow-hidden">
                  <div className="p-3 border-b border-zinc-800">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-zinc-600 to-zinc-500 flex items-center justify-center text-xs font-bold text-white">
                        AR
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">Alex Roda</p>
                        <p className="text-[10px] text-zinc-400">alex.roda@trading.com</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-1.5">
                    <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                      Profile Settings
                    </button>
                    <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                      Account Preferences
                    </button>
                    <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                      Security
                    </button>
                    <button className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 rounded">
                      Help & Support
                    </button>
                  </div>
                  <div className="border-t border-zinc-800 p-1.5">
                    <button className="w-full text-left px-2.5 py-1.5 text-xs text-red-400 hover:bg-zinc-800 rounded">
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Second row: metrics */}
        <div className="px-3 py-2 overflow-x-auto no-scrollbar">
          <MetricsBar metrics={metrics} />
        </div>
      </div>
    </header>
  );
}
