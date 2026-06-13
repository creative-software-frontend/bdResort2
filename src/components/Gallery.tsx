"use client";

import Reveal from "@/components/Reveal";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

const imageKeys = [
  { src: "/g1.jpg", key: "pool" },
  { src: "/g2.jpg", key: "lounge" },
  { src: "/g3.jpg", key: "room" },
  { src: "/g4.jpg", key: "walkway" },
  { src: "/g5.jpg", key: "spa" },
] as const;

export default function Gallery() {
  const t = useTranslations("gallery");
  const [index, setIndex] = useState(0);

  const total = imageKeys.length;

  const dragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -50) {
      setIndex((prev) => (prev + 1) % total);
    } else if (info.offset.x > 50) {
      setIndex((prev) => (prev - 1 + total) % total);
    }
  };

  return (
    <section className="py-24 bg-white text-black overflow-hidden">
      <Reveal className="text-center mb-14 px-6">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          {t("title")}
        </h2>
        <p className="text-gray-600 mt-3">{t("subtitle")}</p>
      </Reveal>

      <div
        className="relative h-[520px] flex items-center justify-center"
        style={{ perspective: "1200px" }}
      >
        <AnimatePresence mode="popLayout">
          {imageKeys.map((img, i) => {
            let offset = i - index;
            if (offset > Math.floor(total / 2)) offset -= total;
            if (offset < -Math.floor(total / 2)) offset += total;

            if (Math.abs(offset) > 2) return null;
            const isCenter = offset === 0;

            return (
              <motion.div
                key={img.src}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={isCenter ? dragEnd : undefined}
                onClick={!isCenter ? () => setIndex(i) : undefined}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  x: offset * 260,
                  rotateY: offset * -18,
                  scale: isCenter ? 1 : 0.82,
                  opacity: isCenter ? 1 : 0.55,
                  zIndex: isCenter ? 10 : 5 - Math.abs(offset),
                }}
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 22,
                  mass: 0.8,
                }}
                className={`absolute w-[300px] md:w-[340px] h-[420px] md:h-[460px] rounded-2xl overflow-hidden shadow-xl ${isCenter
                    ? "cursor-grab active:cursor-grabbing"
                    : "cursor-pointer"
                  }`}
              >
                <Image
                  src={img.src}
                  alt={t(`items.${img.key}`)}
                  fill
                  className="object-cover"
                  draggable={false}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {isCenter && (
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-sm font-semibold text-white backdrop-blur-sm bg-black/30 px-3 py-1.5 rounded-lg inline-block">
                      {t(`items.${img.key}`)}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {imageKeys.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-teal-600" : "w-2 bg-gray-300"
              }`}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}