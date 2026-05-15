const tones = {
  blue: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  green: 'bg-teal-50 text-teal-700 border border-teal-100',
  amber: 'bg-amber-50 text-amber-700 border border-amber-100',
  red: 'bg-rose-50 text-rose-700 border border-rose-100',
  gray: 'bg-slate-100 text-slate-700 border border-slate-200',
};

const StatCard = ({ label, value, tone = 'blue', sublabel }) => (
  <div className="bg-white rounded-xl border border-slate-200 p-5 hover:border-emerald-300 hover:shadow-sm transition">
    <div className={`inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-md ${tones[tone] || tones.blue}`}>
      {label}
    </div>
    <div className="mt-3 text-3xl font-bold text-slate-800">{value}</div>
    {sublabel && <div className="text-xs text-slate-500 mt-1">{sublabel}</div>}
  </div>
);

export default StatCard;
