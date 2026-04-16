import { Truck, RotateCcw, ShieldCheck, Award } from 'lucide-react';

export default function TrustBar() {
  const badges = [
    { icon: <Truck size={18}/>, text: "Nationwide Delivery" },
    { icon: <RotateCcw size={18}/>, text: "Easy Return Policy" },
    { icon: <ShieldCheck size={18}/>, text: "100% Authentic" },
    { icon: <Award size={18}/>, text: "Official Warranty" },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 mb-8 flex flex-wrap justify-around gap-4">
      {badges.map((badge, i) => (
        <div key={i} className="flex items-center gap-2 text-[10px] font-black uppercase italic text-slate-600">
          <span className="text-lime-500">{badge.icon}</span> {badge.text}
        </div>
      ))}
    </div>
  );
}