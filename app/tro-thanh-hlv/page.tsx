import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";

export default function BecomeExpert() {
  return (
    <>
      <Navbar />
      <section className="bg-gradient-to-b from-teal-50 to-white py-16">
        <div className="container text-center">
          <span className="badge badge-teal mb-4 mx-auto">🏆 Dành cho HLV</span>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            Biến chuyên môn thành<br /><span className="text-teal-400">thu nhập ổn định</span>
          </h1>
          <p className="text-lg text-stone-500 max-w-xl mx-auto mb-10">
            CoHub Sport đưa hồ sơ của bạn đến đúng học viên cần bạn. Profile với video kỹ năng thật — học viên tin ngay.
          </p>
          <div className="grid md:grid-cols-3 gap-5 max-w-2xl mx-auto">
            {[["💰","8–20tr/tháng","Thu nhập thêm từ giờ rảnh"],["👥","Học viên liên tục","CoHub dẫn leads đến bạn"],["🎬","Profile chuyên nghiệp","Video kỹ năng, được hỗ trợ quay"]].map(([i,v,l]) => (
              <div key={v} className="bg-white rounded-2xl p-5 text-center border border-stone-100">
                <p className="text-3xl mb-2">{i}</p>
                <p className="font-bold text-stone-900">{v}</p>
                <p className="text-sm text-stone-500 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl font-bold text-stone-900 mb-6">Quy trình tham gia</h2>
              {[
                { n:"01", title:"Đăng ký thông tin", desc:"Điền form bên cạnh. CoHub Sport liên hệ trong 24 giờ để tư vấn." },
                { n:"02", title:"Hoàn thiện profile", desc:"CS team hỗ trợ bạn quay video giới thiệu, clip kỹ năng và điền đầy đủ hồ sơ." },
                { n:"03", title:"Admin kiểm duyệt", desc:"Hồ sơ và video được duyệt trong 48 giờ để đảm bảo chất lượng." },
                { n:"04", title:"Profile live & nhận học viên", desc:"Hồ sơ hiện trên CoHub Sport, CoHub dẫn học viên phù hợp đến bạn." },
              ].map(s => (
                <div key={s.n} className="flex gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-sm flex-shrink-0">{s.n}</div>
                  <div>
                    <p className="font-semibold text-stone-900 mb-1">{s.title}</p>
                    <p className="text-sm text-stone-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
              <div className="bg-teal-50 rounded-2xl p-5 mt-4">
                <p className="font-semibold text-teal-800 mb-1">🎁 Ưu đãi Founding Expert</p>
                <p className="text-sm text-teal-700">Miễn phí phí listing 3 tháng đầu. Hỗ trợ quay video miễn phí tại Hà Nội. Được ưu tiên hiển thị trên trang chủ.</p>
              </div>
            </div>
            <div className="card sticky top-20">
              <h2 className="font-bold text-stone-900 mb-1">Đăng ký làm HLV</h2>
              <p className="text-sm text-stone-500 mb-4">CoHub Sport liên hệ trong 24 giờ</p>
              <LeadForm type="expert" />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
