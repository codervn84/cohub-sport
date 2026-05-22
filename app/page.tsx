import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import ExpertCard from "@/components/ExpertCard";
import { experts, testimonials } from "@/lib/data";

export default function Home() {
  const featured = experts.slice(0, 3);
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-b from-coral-50 to-white pt-16 pb-12">
        <div className="container text-center">
          <div className="badge badge-coral mb-4 mx-auto">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Nền tảng kết nối HLV thể thao uy tín Hà Nội
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-4 animate-fade-up">
            Tìm HLV đúng môn,<br />
            <span className="text-coral-400">học đúng kỹ thuật</span>
          </h1>
          <p className="text-lg text-stone-500 max-w-xl mx-auto mb-8 delay-100 animate-fade-up">
            Pickleball · Cầu lông · Bóng đá. HLV xác thực, video demo kỹ năng thật,
            kết nối trong <strong className="text-stone-700">24 giờ</strong>.
          </p>
          <div className="flex gap-3 justify-center flex-wrap mb-10 delay-200 animate-fade-up">
            <Link href="/tim-hlv" className="btn-coral text-base" style={{height:"52px",padding:"0 28px"}}>
              🔍 Tìm HLV ngay
            </Link>
            <Link href="/tro-thanh-hlv" className="btn-teal text-base" style={{height:"52px",padding:"0 28px"}}>
              🏆 Tôi muốn dạy
            </Link>
          </div>
          {/* Stats */}
          <div className="flex justify-center gap-8 md:gap-12 flex-wrap text-center delay-300 animate-fade-up">
            {[["38+","HLV xác thực"],["3 môn","Pkl · CL · Bóng đá"],["< 24h","Ghép HLV"],["4.8 ★","Đánh giá TB"]].map(([v,l]) => (
              <div key={l}>
                <p className="text-2xl font-bold text-stone-900">{v}</p>
                <p className="text-sm text-stone-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED EXPERTS */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-10">
            <p className="section-label">HLV nổi bật</p>
            <h2 className="text-3xl font-bold text-stone-900 mb-3">Xem video kỹ thuật thật</h2>
            <p className="text-stone-500 max-w-md mx-auto">Mỗi HLV đều có video demo kỹ năng trước khi bạn quyết định đặt lịch</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {featured.map(e => <ExpertCard key={e.id} expert={e} />)}
          </div>
          <div className="text-center">
            <Link href="/tim-hlv" className="btn-outline">Xem tất cả 38 HLV →</Link>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <div className="container">
          <div className="text-center mb-10">
            <p className="section-label">Cách hoạt động</p>
            <h2 className="text-3xl font-bold text-stone-900">Từ 0 đến buổi học đầu tiên</h2>
            <p className="text-stone-500 mt-2">Chỉ trong 24 giờ</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n:"01", icon:"🔍", title:"Điền form nhanh", desc:"Cho biết môn học, mục tiêu và thời gian rảnh. Chỉ mất 1 phút." },
              { n:"02", icon:"📲", title:"CS liên hệ trong 30 phút", desc:"Đội ngũ tư vấn qua Zalo / điện thoại, ghép HLV phù hợp nhất với bạn." },
              { n:"03", icon:"🏆", title:"Học buổi đầu tiên", desc:"Online hoặc tại sân. CoHub Sport theo dõi và hỗ trợ suốt quá trình học." },
            ].map(s => (
              <div key={s.n} className="text-center p-6">
                <div className="text-4xl mb-3">{s.icon}</div>
                <p className="text-4xl font-black text-coral-100 mb-2">{s.n}</p>
                <h3 className="text-lg font-bold text-stone-900 mb-2">{s.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="bg-coral-50 py-12">
        <div className="container">
          <div className="bg-white rounded-2xl p-6 md:p-8 flex gap-6 items-start">
            <div className="w-14 h-14 rounded-xl bg-coral-400 flex items-center justify-center flex-shrink-0 text-2xl">🛡️</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-stone-900 mb-4">Cam kết CoHub Sport</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  "Tất cả HLV được xác minh danh tính & năng lực",
                  "Video kỹ năng thật, kiểm duyệt trước khi publish",
                  "CS team liên hệ trong 30 phút sau khi bạn đăng ký",
                  "Hỗ trợ đổi HLV nếu không phù hợp sau buổi đầu",
                ].map(t => (
                  <div key={t} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <p className="text-sm text-stone-600">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-10">
            <p className="section-label">Học viên nói gì</p>
            <h2 className="text-3xl font-bold text-stone-900">Kết quả thực từ cộng đồng</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map(t => (
              <div key={t.name} className="card">
                <div className="flex gap-3 items-center mb-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${t.color}`}>{t.initials}</div>
                  <div>
                    <p className="font-semibold text-sm text-stone-900">{t.name}</p>
                    <p className="text-xs text-stone-500">{t.sport}</p>
                  </div>
                  <div className="ml-auto flex">
                    {[...Array(t.rating)].map((_,i) => <span key={i} className="star text-sm">★</span>)}
                  </div>
                </div>
                <p className="text-sm text-stone-600 italic leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE FORM */}
      <section className="section bg-coral-50" id="dang-ky">
        <div className="container">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <p className="section-label">Bắt đầu ngay hôm nay</p>
              <h2 className="text-3xl font-bold text-stone-900 mb-2">Tìm HLV phù hợp</h2>
              <p className="text-stone-500">Miễn phí · Không ràng buộc · Liên hệ trong 30 phút</p>
            </div>
            <div className="card">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* EXPERT CTA */}
      <section className="section bg-teal-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="badge badge-teal mb-3">Dành cho HLV</span>
              <h2 className="text-3xl font-bold text-stone-900 mb-4">Biến chuyên môn thể thao<br />thành thu nhập ổn định</h2>
              <p className="text-stone-600 mb-6 leading-relaxed">CoHub Sport đưa hồ sơ của bạn đến đúng học viên cần bạn. Không cần tự chạy quảng cáo. Không mất phí tham gia giai đoạn đầu.</p>
              <div className="flex flex-col gap-3 mb-6">
                {["CoHub dẫn học viên đến bạn liên tục","Profile với video kỹ năng — học viên tin ngay","Thu nhập thêm 8–20tr/tháng từ các giờ rảnh","Hỗ trợ quay video và setup profile miễn phí"].map(t => (
                  <div key={t} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <p className="text-sm text-stone-700">{t}</p>
                  </div>
                ))}
              </div>
              <Link href="/tro-thanh-hlv" className="btn-teal">Đăng ký làm HLV →</Link>
            </div>
            <div className="card">
              <h3 className="font-bold text-stone-900 mb-1">Thu nhập thực tế từ HLV CoHub</h3>
              <p className="text-xs text-stone-500 mb-4">HLV đang active trên nền tảng</p>
              {[
                { name:"Nguyễn Văn Hùng", sport:"Pickleball · 5 tháng", income:"12tr/tháng", count:"120 HV", color:"bg-coral-50 text-coral-800", init:"NVH" },
                { name:"Vũ Thành Bình", sport:"Cầu lông · 8 tháng", income:"20tr/tháng", count:"512 HV", color:"bg-purple-50 text-purple-800", init:"VTB" },
                { name:"Trần Quốc Anh", sport:"Bóng đá · 4 tháng", income:"9tr/tháng", count:"180 HV", color:"bg-teal-50 text-teal-800", init:"TQA" },
              ].map(e => (
                <div key={e.name} className="flex items-center gap-3 bg-stone-50 rounded-xl p-3 mb-2">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${e.color}`}>{e.init}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-stone-900">{e.name}</p>
                    <p className="text-xs text-stone-500">{e.sport}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-teal-600">{e.income}</p>
                    <p className="text-xs text-stone-400">{e.count}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
