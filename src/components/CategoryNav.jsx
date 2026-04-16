import { Refrigerator, Tv, Wind, Smartphone, WashingMachine, Microwave } from 'lucide-react';

export default function CategoryNav() {
  const categories = [
    { name: "Fridge", icon: <Refrigerator size={20} /> },
    { name: "TV", icon: <Tv size={20} /> },
    { name: "AC", icon: <Wind size={20} /> },
    { name: "Mobile", icon: <Smartphone size={20} /> },
    { name: "Washer", icon: <WashingMachine size={20} /> },
    { name: "Kitchen", icon: <Microwave size={20} /> },
  ];

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 mb-8 no-scrollbar lg:hidden px-2">
      {categories.map((cat) => (
        <button 
          key={cat.name}
          className="flex-shrink-0 flex flex-col items-center gap-2 bg-white p-4 rounded-2xl border border-slate-100 min-w-[90px] active:scale-95 transition-all shadow-sm hover:border-lime-400"
          onClick={() => console.log(`Filtering by ${cat.name}`)}
        >
          <div className="text-lime-500">{cat.icon}</div>
          <span className="text-[10px] font-black uppercase italic text-slate-700">{cat.name}</span>
        </button>
      ))}
    </div>
  );
}