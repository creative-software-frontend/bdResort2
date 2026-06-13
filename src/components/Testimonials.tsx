"use client";

import Reveal from "@/components/Reveal";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const reviewKeys = ["john", "emily", "michael"] as const;
const ratings = [5, 5, 4];

export default function Testimonials() {
  const t = useTranslations("testimonials");
  const [index, setIndex] = useState(0);

  const getCard = (i: number) => {
    const position = (i - index + reviewKeys.length) % reviewKeys.length;

    if (position > 2) return null;

    const styles = {
      0: {
        scale: 1,
        y: 0,
        zIndex: 30,
        opacity: 1,
      },
      1: {
        scale: 0.92,
        y: 20,
        zIndex: 20,
        opacity: 0.6,
      },
      2: {
        scale: 0.88,
        y: 40,
        zIndex: 10,
        opacity: 0.3,
      },
    };

    return styles[position as 0 | 1 | 2];
  };

  return (
    <section className=" bg-white">
      <div className="max-w-[900px] mx-auto px-6 text-center">
        <Reveal className="mb-14">
          <p className="text-xs tracking-[0.2em] uppercase font-semibold text-teal-600">
            {t("eyebrow")}
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            {t("title")}
          </h2>
        </Reveal>

        <div className="relative h-[320px] flex items-center justify-center">
          <AnimatePresence mode="popLayout">
            {reviewKeys.map((key, i) => {
              const style = getCard(i);
              if (!style) return null;

              const rating = ratings[i];

              return (
                <motion.div
                  key={key}
                  onClick={() => setIndex(i)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={style}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.55, ease: smoothEase }}
                  className="absolute w-full max-w-xl cursor-pointer"
                >
                  <div className="bg-white border border-gray-100 shadow-xl rounded-2xl p-8 text-center transition-shadow duration-300 hover:shadow-2xl">
                    <div className="text-yellow-400 mb-3">
                      {"★".repeat(rating)}
                      {"☆".repeat(5 - rating)}
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed">
                      &ldquo;{t(`items.${key}.text`)}&rdquo;
                    </p>

                    <div className="mt-6">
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
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-10">
          <button
            type="button"
            onClick={() =>
              setIndex(
                (prev) => (prev - 1 + reviewKeys.length) % reviewKeys.length
              )
            }
            className="btn-smooth px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            {t("prev")}
          </button>

          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev + 1) % reviewKeys.length)
            }
            className="btn-smooth px-4 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700"
          >
            {t("next")}
          </button>
        </div>
      </div>
    </section>
  );
}
