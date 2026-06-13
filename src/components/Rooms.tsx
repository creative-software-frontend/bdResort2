"use client";

import Reveal from "@/components/Reveal";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const roomKeys = [
  { key: "deluxe", price: "$120", image: "/room1.jpg" },
  { key: "family", price: "$220", image: "/room2.jpg" },
  { key: "villa", price: "$350", image: "/room3.jpg" },
] as const;

export default function Rooms() {
  const t = useTranslations("rooms");

  return (
    <section className=" bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs tracking-[0.2em] uppercase font-semibold text-teal-600">
            {t("eyebrow")}
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            {t("title")}
          </h2>

          <p className="mt-4 text-gray-600">{t("subtitle")}</p>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {roomKeys.map((room, i) => (
            <motion.div
              key={room.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: smoothEase }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            >
              <motion.img
                src={room.image}
                alt={t(`items.${room.key}.title`)}
                className="absolute inset-0 h-full w-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.7, ease: smoothEase }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">
                    {t(`items.${room.key}.title`)}
                  </h3>

                  <span className="text-teal-300 font-semibold text-sm">
                    {room.price}
                    {t("perNight")}
                  </span>
                </div>

                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  {t(`items.${room.key}.desc`)}
                </p>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3, ease: smoothEase }}
                  className="
                    mt-5 w-full
                    bg-white/10 backdrop-blur-md
                    border border-white/20
                    text-white
                    py-3 rounded-xl
                    font-semibold text-sm
                    tracking-wide
                    hover:bg-teal-500/20 hover:border-teal-400/40
                    transition-all duration-300
                  "
                >
                  {t("book")}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
