"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    title: "Trusted Care for Your Loved Ones",
    desc: "Find reliable caregivers for children, elderly, and special care at home.",
    bg: "bg-blue-600",
  },
  {
    title: "Because Family Deserves the Best Care",
    desc: "Professional caregivers, verified & experienced for your peace of mind.",
    bg: "bg-green-600",
  },
  {
    title: "Care That Feels Like Home",
    desc: "Book trusted care services anytime, anywhere with confidence.",
    bg: "bg-purple-600",
  },
];

export default function HomeBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={`h-[70vh] flex items-center justify-center text-white transition-all duration-700 ${slides[current].bg}`}
    >
      <div className="text-center max-w-3xl px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {slides[current].title}
        </h1>

        <p className="text-lg md:text-xl mb-6 opacity-90">
          {slides[current].desc}
        </p>

        <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Find a Caregiver
        </button>
      </div>
    </section>
  );
}
