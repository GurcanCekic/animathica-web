"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ADMIN_ROUTES,
  AdminApiError,
  asRecord,
  parseAdminSession,
  requestAdminApi,
  type AdminSession,
} from "../_lib/admin-api";

import styles from "../admin.module.css";

type Operation = "session" | "activity" | "logout";

function getRemainingMilliseconds(session: AdminSession) {
  return Math.max(
    0,
    Math.min(
      Date.parse(session.idleExpiresAt),
      Date.parse(session.absoluteExpiresAt),
    ) - Date.parse(session.serverTime),
  );
}

function formatCountdown(milliseconds: number) {
  const seconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    seconds % 60,
  ).padStart(2, "0")}`;
}

export default function SessionDashboard({
  initialSession,
}: {
  initialSession: AdminSession;
}) {
  const [session, setSession] = useState(initialSession);

  const [remaining, setRemaining] = useState(
    getRemainingMilliseconds(initialSession),
  );

  const [busy, setBusy] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [error, setError] = useState("");

  const running = useRef(false);
  const leaving = useRef(false);

  const returnToLogin = useCallback(() => {
    if (leaving.current) {
      return;
    }

    leaving.current = true;
    window.location.replace(ADMIN_ROUTES.login);
  }, []);

  const run = useCallback(
    async (operation: Operation) => {
      if (running.current || leaving.current) {
        return;
      }

      running.current = true;
      setBusy(true);
      setError("");

      try {
        if (operation === "logout") {
          const result = asRecord(
            await requestAdminApi("logout", {}),
          );

          if (result?.signedOut !== true) {
            throw new Error("Unexpected logout response.");
          }

          returnToLogin();
          return;
        }

        const result = await requestAdminApi(
          operation,
          operation === "activity" ? {} : undefined,
        );

        const nextSession = parseAdminSession(result);

        if (!leaving.current) {
          setSession(nextSession);
          setRemaining(
            getRemainingMilliseconds(nextSession),
          );
          setUnavailable(false);
        }
      } catch (failure) {
        if (
          failure instanceof AdminApiError &&
          failure.status === 401
        ) {
          returnToLogin();
          return;
        }

        setUnavailable(true);
        setError(
          operation === "logout"
            ? "Çıkış işlemi doğrulanamadı. Lütfen tekrar deneyin."
            : "Oturum doğrulanamadı. Lütfen tekrar deneyin.",
        );
      } finally {
        running.current = false;
        setBusy(false);
      }
    },
    [returnToLogin],
  );

  useEffect(() => {
    const startedAt = performance.now();
    const duration = getRemainingMilliseconds(session);

    function tick() {
      const milliseconds = Math.max(
        0,
        duration - (performance.now() - startedAt),
      );

      setRemaining(milliseconds);

      if (milliseconds === 0) {
        returnToLogin();
      }
    }

    const timer = window.setInterval(tick, 1000);
    const initialTick = window.setTimeout(tick, 0);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(initialTick);
    };
  }, [session, returnToLogin]);

  useEffect(() => {
    function checkSession() {
      if (document.visibilityState === "visible") {
        void run("session");
      }
    }

    const initialCheck = window.setTimeout(
      checkSession,
      0,
    );

    const timer = window.setInterval(
      checkSession,
      60000,
    );

    window.addEventListener("focus", checkSession);
    window.addEventListener("pageshow", checkSession);

    document.addEventListener(
      "visibilitychange",
      checkSession,
    );

    return () => {
      window.clearTimeout(initialCheck);
      window.clearInterval(timer);

      window.removeEventListener("focus", checkSession);
      window.removeEventListener("pageshow", checkSession);

      document.removeEventListener(
        "visibilitychange",
        checkSession,
      );
    };
  }, [run]);

  return (
    <section className={styles.card}>
      {unavailable ? (
        <>
          <h1 className={styles.heading}>
            Oturum doğrulanamadı
          </h1>

          <p className={styles.description}>
            Devam etmek için oturumunuzu yeniden doğrulayın.
          </p>
        </>
      ) : (
        <>
          <h1 className={styles.heading}>
            Yönetim paneli
          </h1>

          <p className={styles.description}>
            Güvenli yönetici oturumunuz açık.
          </p>

          <div className={styles.sessionPanel}>
            <p className={styles.sessionLabel}>
              Oturumun kapanmasına kalan süre
            </p>

            <p
              className={
                `${styles.countdown} ${
                  remaining <= 300000
                    ? styles.warning
                    : ""
                }`
              }
            >
              {formatCountdown(remaining)}
            </p>

            <p className={styles.sessionLabel}>
              Oturum en fazla 8 saat açık kalabilir.
            </p>
          </div>

          {remaining <= 300000 && (
            <p className={styles.description}>
              Oturum süreniz dolmak üzere. Çalışmaya devam
              etmek için oturumunuzu yenileyin.
            </p>
          )}
        </>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primary}
          disabled={busy}
          onClick={() =>
            void run(
              unavailable ? "session" : "activity",
            )
          }
        >
          {busy
            ? "İşleniyor..."
            : unavailable
              ? "Tekrar doğrula"
              : "Oturumu sürdür"}
        </button>

        <button
          type="button"
          className={styles.secondary}
          disabled={busy}
          onClick={() => void run("logout")}
        >
          Çıkış yap
        </button>
      </div>
    </section>
  );
}
