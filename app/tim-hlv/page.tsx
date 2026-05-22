"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExpertCard from "@/components/ExpertCard";
import { experts } from "@/lib/data";

export default function FindExperts() {
  const [sport, setSport] = useState("all");
  const [sort, setSort] = useState("rating");
  const [search, setSearch] = useState("");

  const filtered = experts
    .filter(e => sport === "all" || e.sport === sport)
    .filter(e => !search || e.name.toLowerCase().includes(search.toLowerCase()) || e.tags.some(t => t.toLowerCase().includes(search.toLowerCase())))
    .sort((a,b) => sort === "price" ? a.pricePerHour - b.pricePerHour : sort === "students" ? b.studentCount - a.studentCount : b.rating - a.rating);

  const sports = [
    { value:"all", label:"Tất cả môn", icon:"🏅" },
    { value:"pickleball", label:"Pickleball", icon:"🏓" },
    { value:"badminton", label:"Cầu lông", icon:"🏸" },
    { value:"football", label:"Bóng đá", icon:"⚽" },
  ];

  return (
    <>
      <Navbar />
      <div className="bg-coral-50 py-10">
        <div className="container">
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Tìm HLV phù hợp</h1>
          <p className="text-stone-500">Xem video kỹ năng thật · Đọc đánh giá · Kết nối trong 24h</p>
        </div>
      </div>
      <div className="container py-6">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Tìm theo tên, kỹ năng..." value={search} onChange={e => setSearch(e.target.value)} style={{paddingLeft:"36px"}} />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{width:"auto",minWidth:"180px"}}>
            <option value="rating">Đánh giá cao nhất</option>
            <option value="students">Nhiều học viên nhất</option>
            <option value="price">Giá thấp nhất</option>
          </select>
        </div>
        <div className="flex gap-2 flex-wrap mb-6">
          {sports.map(s => (
            <button key={s.value} onClick={() => setSport(s.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${sport===s.value ? "bg-coral-400 text-white border-coral-400" : "bg-white text-stone-600 border-stone-200 hover:border-coral-300 hover:text-coral-400"}`}>
              {s.icon} {s.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-stone-500 mb-4">{filtered.length} HLV phù hợp</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(e => <ExpertCard key={e.id} expert={e} />)}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-stone-500">Không tìm thấy HLV phù hợp. Thử tìm với từ khóa khác.</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
