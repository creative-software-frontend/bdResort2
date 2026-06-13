"use client";
import Reveal from "@/components/Reveal";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

const reviewKeys = ["john", "emily", "michael"] as const;
const ratings = [5, 5, 4];

export default function Testimonials() {
  const t = useTranslations("testimonials");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = reviewKeys.length;

  const go = (next: number, dir: number) => {
    setDirection(dir);
    setIndex(next);
  };

  const dragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -50) go((index + 1) % total, 1);
    else if (info.offset.x > 50) go((index - 1 + total) % total, -1);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((p) => (p + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6 text-center">
        <Reveal className="mb-14">
          <p className="text-xs tracking-[0.2em] uppercase font-semibold text-teal-600">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 text-4xl font-bold text-gray-900">{t("title")}</h2>
        </Reveal>

        <div
          className="relative h-[300px] flex items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          {reviewKeys.map((key, i) => {
            let offset = i - index;
            if (offset > Math.floor(total / 2)) offset -= total;
            if (offset < -Math.floor(total / 2)) offset += total;

            if (Math.abs(offset) > 1) return null;
            const isCenter = offset === 0;

            return (
              <motion.div
                key={key}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={isCenter ? dragEnd : undefined}
                onClick={!isCenter ? () => go(i, offset > 0 ? 1 : -1) : undefined}
                animate={{
                  x: offset * 340,
                  scale: isCenter ? 1 : 0.88,
                  opacity: isCenter ? 1 : 0.35,
                  filter: isCenter ? "blur(0px)" : "blur(3px)",
                  zIndex: isCenter ? 10 : 1,
                }}
                transition={{ type: "spring", stiffness: 160, damping: 24 }}
                className={`absolute w-full max-w-lg ${isCenter
                    ? "cursor-grab active:cursor-grabbing"
                    : "cursor-pointer"
                  }`}
              >
                <div className="bg-white border border-gray-100 shadow-xl rounded-2xl p-8 text-center">
                  <div className="text-yellow-400 text-xl mb-4">
                    {"★".repeat(ratings[i])}
                    {"☆".repeat(5 - ratings[i])}
                  </div>
                  <p className="text-gray-600 text-base leading-relaxed">
                    &ldquo;{t(`items.${key}.text`)}&rdquo;
                  </p>
                  <div className="mt-5">
                    <div className="font-semibold text-gray-900">
                      {t(`items.${key}.name`)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {t(`items.${key}.role`)}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center gap-2 mt-10">
          {reviewKeys.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > index ? 1 : -1)}
              className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-teal-600" : "w-2 bg-gray-300"
                }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}