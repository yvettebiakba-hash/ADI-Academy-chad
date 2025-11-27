import { useEffect, useState } from "react";

interface Stat {
  id: string;
  label: string;
  value: string;
  order_position: number;
}

interface StatsProps {
  stats: Stat[];
}

export default function Stats({ stats }: StatsProps) {
  return (
    <section
      id="stats"
      className="py-16 bg-gradient-to-r from-[#f9a825] via-[#f0f4fc] to-[#001a5c]"
    >
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
        {stats.map((stat) => (
          <StatCircle key={stat.id} label={stat.label} value={stat.value} />
        ))}
      </div>
    </section>
  );
}

function StatCircle({ label, value }: { label: string; value: string }) {
  const [progress, setProgress] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, "")) || 0;
  const maxValue = 1000;

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 10;
      if (start >= numericValue) {
        clearInterval(interval);
        setProgress(numericValue);
      } else {
        setProgress(start);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [numericValue]);

  const percentage = Math.min((progress / maxValue) * 100, 100);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);

  return (
    <div className="flex flex-col items-center hover:scale-105 transition-transform duration-300">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full">
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="#ddd"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke="#f9a825"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-[#001a5c]">{value}</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-[#001a5c]">{label}</p>
    </div>
  );
}
