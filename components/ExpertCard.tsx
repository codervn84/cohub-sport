import Link from "next/link";
interface Expert { id:string; name:string; sport:string; sportLabel:string; title:string; location:string; rating:number; reviewCount:number; studentCount:number; pricePerHour:number; initials:string; color:string; videoLabel:string; videoColor:string; iconColor:string; tags:string[]; }
export default function ExpertCard({ expert }: { expert: Expert }) {
  const sportIcons: Record<string,string> = { pickleball:"🏓", badminton:"🏸", football:"⚽" };
  return (
    <div className="card card-hover flex flex-col">
      <Link href={`/hlv/${expert.id}`} className="block">
        <div className={`video-thumb mb-3 ${expert.videoColor}`}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <span className="text-3xl">{sportIcons[expert.sport]}</span>
            <span className={`text-xs font-medium ${expert.iconColor} text-center px-3`}>{expert.videoLabel}</span>
          </div>
          <div className="play-btn z-10">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-1.5 py-0.5 rounded">2:30</div>
        </div>
      </Link>
      <div className="flex gap-3 items-start flex-1">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${expert.color}`}>{expert.initials}</div>
        <div className="flex-1 min-w-0">
          <Link href={`/hlv/${expert.id}`} className="hover:text-coral-400 transition-colors">
            <p className="font-semibold text-sm text-stone-900 truncate">{expert.name}</p>
          </Link>
          <p className="text-xs text-stone-500 mb-2">{expert.title}</p>
          <div className="flex items-center gap-3 text-xs text-stone-500 mb-2">
            <span><span className="star">★</span> {expert.rating} ({expert.reviewCount})</span>
            <span>👥 {expert.studentCount} HV</span>
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {expert.tags.slice(0,3).map(t => <span key={t} className="badge badge-sand text-[10px]">{t}</span>)}
          </div>
        </div>
      </div>
      <div className="divider my-3"/>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-stone-400">1-1 / giờ</p>
          <p className="font-bold text-base text-stone-900">{expert.pricePerHour.toLocaleString("vi")}đ</p>
        </div>
        <Link href={`/hlv/${expert.id}`} className="btn-coral" style={{height:"34px",fontSize:"13px",padding:"0 14px"}}>Xem hồ sơ</Link>
      </div>
    </div>
  );
}
