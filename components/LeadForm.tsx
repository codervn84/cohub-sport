"use client";
import { useState } from "react";

interface LeadFormProps {
  type?: "learner" | "expert";
  expertName?: string;
  expertSport?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export default function LeadForm({ type = "learner", expertName, expertSport, compact, onSuccess }: LeadFormProps) {
  const [form, setForm] = useState({ name:"", phone:"", sport: expertSport || "", level:"", goal:"" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) { setError("Vui lòng nhập họ tên"); return; }
    if (!form.phone.trim()) { setError("Vui lòng nhập số điện thoại"); return; }
    if (!form.sport) { setError("Vui lòng chọn môn học"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type, expertName }),
      });
      if (!res.ok) throw new Error();
      setDone(true);
      onSuccess?.();
    } catch {
      setError("Có lỗi xảy ra, vui lòng thử lại hoặc nhắn Zalo cho chúng tôi.");
    }
    setLoading(false);
  };

  if (done) {
    return (
      <div className="text-center py-6">
        <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <p className="font-semibold text-lg text-stone-900 mb-1">Đã nhận thông tin!</p>
        <p className="text-sm text-stone-500 mb-4">Đội ngũ CoHub Sport sẽ liên hệ bạn qua Zalo/điện thoại trong <strong>30 phút</strong>.</p>
        <a href="https://zalo.me/cohubsport" target="_blank" className="btn-teal justify-center w-full" style={{height:"42px",fontSize:"13px"}}>
          💬 Chat ngay với CoHub Sport trên Zalo
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      {type === "learner" && !compact && (
        <p className="text-xs text-stone-500 mb-1">Đội ngũ CoHub Sport liên hệ trong <strong className="text-coral-400">30 phút</strong> 🔥</p>
      )}
      <div className={compact ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3"}>
        <div>
          <label>Họ và tên *</label>
          <input type="text" placeholder="Nguyễn Văn A" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div>
          <label>SĐT / Zalo *</label>
          <input type="tel" placeholder="0912 345 678" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>
      </div>
      <div className={compact ? "grid grid-cols-2 gap-3" : ""}>
        <div>
          <label>Môn thể thao *</label>
          <select value={form.sport} onChange={e => setForm({...form, sport: e.target.value})}>
            <option value="">-- Chọn môn --</option>
            <option value="pickleball">Pickleball</option>
            <option value="badminton">Cầu lông</option>
            <option value="football">Bóng đá / Futsal</option>
          </select>
        </div>
        <div>
          <label>Trình độ hiện tại</label>
          <select value={form.level} onChange={e => setForm({...form, level: e.target.value})}>
            <option value="">-- Chọn --</option>
            <option value="beginner">Mới bắt đầu</option>
            <option value="basic">Đã biết cơ bản</option>
            <option value="intermediate">Trung cấp, muốn nâng cao</option>
          </select>
        </div>
      </div>
      {!compact && (
        <div>
          <label>Mục tiêu học (không bắt buộc)</label>
          <textarea rows={2} placeholder="VD: Muốn cải thiện kỹ thuật smash, tập thể lực, học cho con..." value={form.goal} onChange={e => setForm({...form, goal: e.target.value})} />
        </div>
      )}
      {error && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
      <button type="submit" className="btn-coral justify-center w-full" style={{height:"48px",fontSize:"15px"}} disabled={loading}>
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30" strokeLinecap="round"/></svg>
            Đang gửi...
          </span>
        ) : type === "expert" ? "Đăng ký dạy — CoHub liên hệ trong 24h →" : "Gửi yêu cầu — CoHub liên hệ trong 30 phút →"}
      </button>
      <p className="text-[11px] text-stone-400 text-center">Miễn phí · Không ràng buộc · Thông tin được bảo mật</p>
    </form>
  );
}
