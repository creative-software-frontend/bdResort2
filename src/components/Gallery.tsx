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

  const dragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -80) {
      setIndex((prev) => (prev + 1) % imageKeys.length);
    } else if (info.offset.x > 80) {
      setIndex((prev) => (prev - 1 + imageKeys.length) % imageKeys.length);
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

      <div className="relative h-[520px] flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          {imageKeys.map((img, i) => {
            const offset = i - index;

            if (Math.abs(offset) > 2) return null;

            return (
              <motion.div
                key={img.src}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={dragEnd}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  x: offset * 260,
                  rotateY: offset * -25,
                  scale: offset === 0 ? 1 : 0.85,
                  opacity: offset === 0 ? 1 : 0.5,
                  zIndex: offset === 0 ? 10 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 22,
                  mass: 0.8,
                }}
                className="absolute w-[340px] h-[440px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing shadow-xl"
              >
                <Image
                  src={img.src}
                  alt={t(`items.${img.key}`)}
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-white/5" />

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-sm font-medium text-black/80 backdrop-blur-sm bg-white/60 px-3 py-1 rounded-lg inline-block">
                    {t(`items.${img.key}`)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
