import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { experts } from "@/lib/data";

export async function generateStaticParams() {
  return experts.map(e => ({ id: e.id }));
}

export async function generateMetadata({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const expert = experts.find(e => e.id === id);
  if (!expert) return {};
  return {
    title: `${expert.name} · HLV ${expert.sportLabel} Hà Nội · CoHub Sport`,
    description: expert.bio,
  };
}

export default async function ExpertProfile({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  const expert = experts.find(e => e.id === id);
  if (!expert) notFound();

  const sportIcons: Record<string,string> = { pickleball:"🏓", badminton:"🏸", football:"⚽" };

  return (
    <>
      <Navbar />
      <div className="container py-8">
        <Link href="/tim-hlv" className="text-sm text-stone-500 hover:text-coral-400 flex items-center gap-1 mb-6">
          ← Quay lại danh sách
        </Link>

        <div className="grid md:grid-cols-3 gap-6">
          {/* LEFT COLUMN */}
          <div className="md:col-span-2 flex flex-col gap-5">
            {/* Header */}
            <div className="card">
              <div className="flex gap-4 items-start">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold flex-shrink-0 ${expert.color}`}>{expert.initials}</div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h1 className="text-2xl font-bold text-stone-900">{expert.name}</h1>
                    <span className="badge badge-coral"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Đã xác thực</span>
                  </div>
                  <p className="text-stone-500 mb-3">{expert.title} · {expert.location}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge badge-coral">{sportIcons[expert.sport]} {expert.sportLabel}</span>
                    {expert.tags.map(t => <span key={t} className="badge badge-sand">{t}</span>)}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-stone-100">
                {[["⭐ "+expert.rating, expert.reviewCount+" đánh giá"],["👥 "+expert.studentCount, "học viên"],[expert.tags.length+" kỹ năng","chuyên môn"],[expert.responseTime,""]].map(([v,l],i) => (
                  <div key={i} className="text-center bg-stone-50 rounded-xl py-3">
                    <p className="font-bold text-stone-900 text-sm">{v}</p>
                    <p className="text-[11px] text-stone-400">{l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Video intro */}
            <div className="card">
              <h2 className="font-bold text-stone-900 mb-3">🎬 Video giới thiệu</h2>
              <div className={`video-thumb mb-4 ${expert.videoColor}`}>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span className="text-5xl">{sportIcons[expert.sport]}</span>
                  <span className={`text-sm font-medium ${expert.iconColor} text-center px-4`}>{expert.videoLabel}</span>
                  <span className="text-xs text-stone-400">Click để xem video</span>
                </div>
                <div className="play-btn z-10">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
              <h3 className="font-semibold text-stone-900 text-sm mb-3">📹 Clip kỹ năng chuyên môn</h3>
              <div className="grid grid-cols-3 gap-3">
                {expert.skills.slice(0,3).map((s,i) => (
                  <div key={i} className="cursor-pointer group">
                    <div className={`aspect-[4/3] ${expert.videoColor} rounded-xl flex items-center justify-center relative mb-2 group-hover:opacity-90 transition-opacity`}>
                      <span className="text-2xl">{sportIcons[expert.sport]}</span>
                      <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-1.5 py-0.5 rounded">{1+i}:2{i}</div>
                    </div>
                    <p className="text-xs text-stone-600 font-medium">{s.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="card">
              <h2 className="font-bold text-stone-900 mb-4">💪 Kỹ năng chuyên môn</h2>
              <div className="flex flex-col gap-4">
                {expert.skills.map(s => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-stone-700 font-medium">{s.name}</span>
                      <span className="text-coral-400 font-bold">{s.pct}%</span>
                    </div>
                    <div className="skill-bar"><div className="skill-fill" style={{width:`${s.pct}%`}}/></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="card">
              <h2 className="font-bold text-stone-900 mb-3">📝 Giới thiệu</h2>
              <p className="text-stone-600 leading-relaxed text-sm">{expert.bio}</p>
            </div>

            {/* Reviews */}
            <div className="card">
              <h2 className="font-bold text-stone-900 mb-4">⭐ Đánh giá từ học viên ({expert.reviewCount})</h2>
              <div className="flex items-center gap-8 mb-5 pb-5 border-b border-stone-100">
                <div className="text-center">
                  <p className="text-5xl font-black text-stone-900">{expert.rating}</p>
                  <div className="flex justify-center">
                    {[...Array(5)].map((_,i) => <span key={i} className={i < Math.floor(expert.rating) ? "star" : "text-stone-200"}>★</span>)}
                  </div>
                  <p className="text-xs text-stone-400 mt-1">{expert.reviewCount} đánh giá</p>
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  {[5,4,3].map(n => (
                    <div key={n} className="flex items-center gap-2">
                      <span className="text-xs text-stone-500 w-4">{n}★</span>
                      <div className="flex-1 skill-bar"><div className="skill-fill" style={{width: n===5?"82%":n===4?"15%":"3%", background: n===5?"#D85A30":n===4?"#F59E0B":"#D1D5DB"}}/></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-4">
                {expert.reviews.map(r => (
                  <div key={r.name} className="bg-stone-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${expert.color}`}>{r.name.slice(0,2)}</div>
                      <div>
                        <p className="font-semibold text-sm text-stone-900">{r.name}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex">{[...Array(r.rating)].map((_,i) => <span key={i} className="star text-xs">★</span>)}</div>
                          <span className="text-xs text-stone-400">{r.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-stone-600 italic">&ldquo;{r.text}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Sticky booking */}
          <div className="flex flex-col gap-4">
            <div className="card sticky top-20">
              <h2 className="font-bold text-stone-900 mb-4">Chọn hình thức học</h2>
              <div className="flex flex-col gap-2 mb-4">
                {[
                  { type:"1-1 riêng tư", price:expert.pricePerHour, unit:"/giờ", desc:"Linh hoạt theo lịch bạn", highlight:true },
                  { type:"Học nhóm", price:expert.priceGroup, unit:"/buổi", desc:"Tối đa 6 người", highlight:false },
                  { type:"Khóa 10 buổi", price:expert.priceCourse, unit:"/khóa", desc:"Tiết kiệm 15%", highlight:false },
                ].map(p => (
                  <div key={p.type} className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${p.highlight ? "border-coral-400 bg-coral-50" : "border-stone-100 bg-stone-50 hover:border-coral-200"}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className={`font-semibold text-sm ${p.highlight ? "text-coral-900" : "text-stone-800"}`}>{p.type}</p>
                        <p className="text-xs text-stone-500">{p.desc}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${p.highlight ? "text-coral-400" : "text-stone-700"}`}>{p.price.toLocaleString("vi")}đ</p>
                        <p className="text-xs text-stone-400">{p.unit}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-teal-50 rounded-xl p-3 mb-4 flex gap-2 items-start">
                <span className="text-lg">🛡️</span>
                <p className="text-xs text-teal-800">CoHub Sport xác nhận & hỗ trợ qua Zalo trong <strong>30 phút</strong> sau khi bạn gửi yêu cầu.</p>
              </div>
              <LeadForm expertName={expert.name} expertSport={expert.sport} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
