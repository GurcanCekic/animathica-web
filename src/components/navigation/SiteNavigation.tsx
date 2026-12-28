
"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  markIntroCompleted,
} from "@/components/home/introSession";

import styles from "./SiteNavigation.module.css";

type NavigationVariant =
  | "floating"
  | "intro"
  | "header";

interface SiteNavigationProps {
  variant: NavigationVariant;
}

const LESSONS_OVERVIEW_LINK = {
  label: "Tüm Dersler",
  href: "/tr/dersler",
} as const;

const LESSON_LINKS = [
  {
    label: "6. Sınıf Matematik",
    href: "/tr/dersler/6-sinif/matematik",
  },
  {
    label: "6. Sınıf Fen Bilimleri",
    href: "/tr/dersler/6-sinif/fen-bilimleri",
  },
] as const;

const WORKSHOP_LINK = {
  label: "Zihin Atölyesi",
  href: "/tr/zihin-atolyesi",
};

const SUPPORTING_LINKS = [
  {
    label: "Hakkımızda",
    href: "/tr/hakkimizda",
  },
  {
    label: "İletişim",
    href: "/tr/iletisim",
  },
] as const;

export default function SiteNavigation({
  variant,
}: SiteNavigationProps) {
  const pathname = usePathname();

  const [isOpen, setIsOpen] =
    useState(false);

  const navigationRef =
    useRef<HTMLElement>(null);

  const desktopButtonRef =
    useRef<HTMLButtonElement>(null);

  const compactButtonRef =
    useRef<HTMLButtonElement>(null);

  const activeTriggerRef =
    useRef<HTMLButtonElement | null>(null);

  const menuId = useId();

  const isIntro = variant === "intro";

  const isLessonsPage =
    pathname === LESSONS_OVERVIEW_LINK.href ||
    pathname.startsWith(
      `${LESSONS_OVERVIEW_LINK.href}/`
    );

  const isWorkshopPage =
    pathname === WORKSHOP_LINK.href ||
    pathname.startsWith(
      `${WORKSHOP_LINK.href}/`
    );

  // Close the navigation when the user
  // interacts outside its boundaries.

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideInteraction(
      event: PointerEvent
    ) {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(
          event.target
        )
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key !== "Escape") return;

      event.preventDefault();

      setIsOpen(false);

      activeTriggerRef.current?.focus({
        preventScroll: true,
      });
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideInteraction
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideInteraction
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  // Remember which button opened the menu
  // so Escape can restore keyboard focus.

  function toggleMenu(
    trigger: HTMLButtonElement | null
  ) {
    activeTriggerRef.current = trigger;

    setIsOpen((current) => !current);
  }

  // Direct navigation must not replay
  // the introduction when returning.

  function handleNavigation(href: string) {
    if (href !== "/") {
      markIntroCompleted();
    }

    setIsOpen(false);
  }

  return (
    <nav
      ref={navigationRef}
      className={[
        styles.navigation,
        styles[variant],
      ].join(" ")}
      aria-label="Ana gezinme"
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setIsOpen(false);
        }
      }}
    >
      {/* Desktop navigation */}

      {!isIntro && (
        <div className={styles.desktopControls}>
          <Link
            href="/"
            className={styles.control}
            aria-current={
              pathname === "/"
                ? "page"
                : undefined
            }
            onClick={() => handleNavigation("/")}
          >
            Ana Sayfa
          </Link>

          <button
            ref={desktopButtonRef}
            type="button"
            className={styles.control}
            aria-expanded={isOpen}
            aria-controls={menuId}
            data-active={isLessonsPage}
            onClick={() =>
              toggleMenu(desktopButtonRef.current)
            }
          >
            Dersler

            <span aria-hidden="true">
              {isOpen ? "▴" : "▾"}
            </span>
          </button>

          <Link
            href={WORKSHOP_LINK.href}
            className={styles.control}
            data-active={isWorkshopPage}
            aria-current={
              pathname === WORKSHOP_LINK.href
                ? "page"
                : undefined
            }
            onClick={() =>
              handleNavigation(WORKSHOP_LINK.href)
            }
          >
            {WORKSHOP_LINK.label}
          </Link>

          {SUPPORTING_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.control}
              aria-current={
                pathname === link.href
                  ? "page"
                  : undefined
              }
              onClick={() =>
                handleNavigation(link.href)
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {/* Introduction and compact navigation */}

      <button
        ref={compactButtonRef}
        type="button"
        className={[
          styles.control,
          styles.compactControl,
        ].join(" ")}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() =>
          toggleMenu(compactButtonRef.current)
        }
      >
        {!isIntro && (
          <span aria-hidden="true">
            {isOpen ? "×" : "☰"}
          </span>
        )}

        {isIntro
          ? "Menü"
          : isOpen
            ? "Kapat"
            : "Menü"}

        {isIntro && (
          <span aria-hidden="true">
            {isOpen ? "▴" : "▾"}
          </span>
        )}
      </button>

      {/* Shared disclosure panel */}

      <div
        id={menuId}
        className={styles.panel}
        hidden={!isOpen}
      >
        <Link
          href="/"
          className={[
            styles.menuLink,
            isIntro ? "" : styles.mobileOnly,
          ].join(" ")}
          aria-current={
            pathname === "/"
              ? "page"
              : undefined
          }
          onClick={() => handleNavigation("/")}
        >
          Ana Sayfa
        </Link>

        <Link
          href={LESSONS_OVERVIEW_LINK.href}
          className={styles.menuLink}
          aria-current={
            pathname === LESSONS_OVERVIEW_LINK.href
              ? "page"
              : undefined
          }
          onClick={() =>
            handleNavigation(
              LESSONS_OVERVIEW_LINK.href
            )
          }
        >
          {LESSONS_OVERVIEW_LINK.label}
        </Link>

        <p className={styles.menuHeading}>
          6. SINIF DERSLERİ
        </p>

        <ul className={styles.menuList}>
          {LESSON_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={styles.menuLink}
                aria-current={
                  pathname === link.href
                    ? "page"
                    : undefined
                }
                onClick={() =>
                  handleNavigation(link.href)
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href={WORKSHOP_LINK.href}
          className={[
            styles.menuLink,
            isIntro ? "" : styles.mobileOnly,
          ].join(" ")}
          data-active={isWorkshopPage}
          aria-current={
            pathname === WORKSHOP_LINK.href
              ? "page"
              : undefined
          }
          onClick={() =>
            handleNavigation(WORKSHOP_LINK.href)
          }
        >
          {WORKSHOP_LINK.label}
        </Link>

        {SUPPORTING_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={[
              styles.menuLink,
              isIntro ? "" : styles.mobileOnly,
            ].join(" ")}
            aria-current={
              pathname === link.href
                ? "page"
                : undefined
            }
            onClick={() =>
              handleNavigation(link.href)
            }
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}