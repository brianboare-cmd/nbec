import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 250, label: "Projects Completed", suffix: "+" },
  { value: 500, label: "Structures Built", suffix: "+" },
  { value: 150, label: "Qualified Engineers", suffix: "+" },
  { value: 25, label: "Years Experience", suffix: "+" },
];

const useCountUp = (end: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return { count, ref };
};

const StatItem = ({ value, label, suffix }: { value: number; label: string; suffix: string }) => {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-bold font-heading text-secondary">
        {count}<span className="text-secondary">{suffix}</span>
      </div>
      <p className="mt-2 text-primary-foreground/70 text-sm tracking-wider">{label}</p>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container">
        <h2 className="section-heading-light text-center">
          Our <span className="text-secondary">Success</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
