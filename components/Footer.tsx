export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-coral-400 flex items-center justify-center text-white font-bold text-xs">Co</div>
              <span className="font-bold text-white">CoHub<span className="text-coral-400"> Sport</span></span>
            </div>
            <p className="text-sm leading-relaxed">Nền tảng kết nối HLV thể thao uy tín tại Hà Nội. Pickleball · Cầu lông · Bóng đá.</p>
          </div>
          <div>
            <p className="font-semibold text-white mb-3">Liên kết</p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="/tim-hlv" className="hover:text-white transition-colors">Tìm HLV</a>
              <a href="/tro-thanh-hlv" className="hover:text-white transition-colors">Dạy trên CoHub Sport</a>
              <a href="/#how" className="hover:text-white transition-colors">Cách hoạt động</a>
            </div>
          </div>
          <div>
            <p className="font-semibold text-white mb-3">Liên hệ</p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="https://zalo.me/cohubsport" className="hover:text-white transition-colors flex items-center gap-2">
                <span>💬</span> Zalo: 0901 234 567
              </a>
              <a href="mailto:sport@cohub.vn" className="hover:text-white transition-colors flex items-center gap-2">
                <span>✉️</span> sport@cohub.vn
              </a>
              <p className="flex items-center gap-2"><span>📍</span> Cầu Giấy, Hà Nội</p>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 CoHub Sport. Bảo lưu mọi quyền.</p>
          <p>Kết nối HLV uy tín · Video kỹ năng thật · Phản hồi trong 30 phút</p>
        </div>
      </div>
    </footer>
  );
}
