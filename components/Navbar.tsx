"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-100">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-coral-400 flex items-center justify-center text-white font-bold text-sm">Co</div>
          <span className="font-bold text-[15px] text-stone-900">CoHub<span className="text-coral-400"> Sport</span></span>
          <span className="badge badge-coral text-[10px] ml-1">Hà Nội · Beta</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          <Link href="/tim-hlv" className="px-4 py-2 text-sm text-stone-600 hover:text-coral-400 font-medium rounded-lg hover:bg-coral-50 transition-colors">Tìm HLV</Link>
          <Link href="/#how" className="px-4 py-2 text-sm text-stone-600 hover:text-coral-400 font-medium rounded-lg hover:bg-coral-50 transition-colors">Cách hoạt động</Link>
          <Link href="/tro-thanh-hlv" className="px-4 py-2 text-sm text-stone-600 hover:text-coral-400 font-medium rounded-lg hover:bg-coral-50 transition-colors">Dạy trên CoHub</Link>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <Link href="/tim-hlv" className="btn-coral" style={{height:"38px",fontSize:"13px",padding:"0 18px"}}>
            Tìm HLV ngay
          </Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M18 6 6 18M6 6l12 12"/> : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white px-4 pb-4 flex flex-col gap-1">
          <Link href="/tim-hlv" className="py-3 text-sm text-stone-700 font-medium border-b border-stone-50">Tìm HLV</Link>
          <Link href="/#how" className="py-3 text-sm text-stone-700 font-medium border-b border-stone-50">Cách hoạt động</Link>
          <Link href="/tro-thanh-hlv" className="py-3 text-sm text-stone-700 font-medium border-b border-stone-50">Dạy trên CoHub</Link>
          <Link href="/tim-hlv" className="btn-coral mt-2 justify-center">Tìm HLV ngay</Link>
        </div>
      )}
    </nav>
  );
}
