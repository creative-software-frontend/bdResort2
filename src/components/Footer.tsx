"use client";

import Reveal from "@/components/Reveal";
import { useTranslations } from "next-intl";

const linkKeys = ["home", "rooms", "gallery", "contact"] as const;
const socialKeys = ["facebook", "instagram", "twitter"] as const;

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("navbar");

  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <a href="#home">
              <img
                src="/logo.png"
                alt="Paradise Resort"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </a>

            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              {t("description")}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h4 className="text-sm font-semibold text-white mb-4">
              {t("quickLinks")}
            </h4>

            <ul className="space-y-2 text-sm">
              {linkKeys.map((key) => (
                <li key={key}>
                  <a
                    href={`#${key === "home" ? "home" : key}`}
                    className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
                  >
                    {tNav(key)}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <h4 className="text-sm font-semibold text-white mb-4">
              {t("contact")}
            </h4>

            <ul className="space-y-2 text-sm text-gray-400">
              <li>{t("email")}</li>
              <li>{t("phone")}</li>
              <li>{t("location")}</li>
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <h4 className="text-sm font-semibold text-white mb-4">
              {t("followUs")}
            </h4>

            <div className="flex flex-col gap-2 text-sm">
              {socialKeys.map((key) => (
                <a
                  key={key}
                  href="#"
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-300"
                >
                  {t(`social.${key}`)}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 text-center md:text-left">
              © {new Date().getFullYear()} {t("brand")}. {t("copyright")}
            </p>

            <div className="flex gap-4 text-sm">
              <a
                className="text-gray-500 hover:text-teal-400 transition-colors duration-300"
                href="#"
              >
                {t("privacy")}
              </a>
              <a
                className="text-gray-500 hover:text-teal-400 transition-colors duration-300"
                href="#"
              >
                {t("terms")}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
