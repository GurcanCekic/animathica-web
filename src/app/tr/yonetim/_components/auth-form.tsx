"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";

import {
  ADMIN_ROUTES,
  ADMIN_WEB_ORIGIN,
  AdminApiError,
  asRecord,
  parseAdminSession,
  requestAdminApi,
} from "../_lib/admin-api";

import styles from "../admin.module.css";

const subscribeToHydration = () => () => undefined;

export default function AuthForm({
  mode,
}: {
  mode: "login" | "verification";
}) {
  const verification = mode === "verification";

  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );

  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!hydrated || pending) {
      return;
    }

    if (window.location.origin !== ADMIN_WEB_ORIGIN) {
      setError(
        "Yönetim sayfasını http://127.0.0.1:3000 üzerinden açın.",
      );
      return;
    }

    const form = event.currentTarget;
    const fields = new FormData(form);
    const sensitiveField = form.elements.namedItem(
      verification ? "code" : "password",
    );

    setPending(true);
    setError("");

    try {
      if (verification) {
        const result = await requestAdminApi(
          "verification",
          {
            code: String(fields.get("code") ?? ""),
          },
        );

        parseAdminSession(result);

        window.location.replace(
          ADMIN_ROUTES.dashboard,
        );
      } else {
        const result = asRecord(
          await requestAdminApi("login", {
            email: String(fields.get("email") ?? ""),
            password: String(fields.get("password") ?? ""),
          }),
        );

        if (result?.twoFactorRequired !== true) {
          throw new Error("Unexpected authentication response.");
        }

        window.location.replace(
          ADMIN_ROUTES.verification,
        );
      }
    } catch (failure) {
      if (
        failure instanceof AdminApiError &&
        failure.status === 429
      ) {
        setError(
          "Çok fazla deneme yapıldı. Lütfen daha sonra tekrar deneyin.",
        );
      } else if (
        failure instanceof AdminApiError &&
        [400, 401, 403].includes(failure.status)
      ) {
        setError(
          verification
            ? "Doğrulama başarısız. Kodunuzu kontrol edin veya yeniden giriş yapın."
            : "Giriş başarısız. Bilgilerinizi kontrol edin.",
        );
      } else {
        setError(
          "İşlem tamamlanamadı. Lütfen tekrar deneyin.",
        );
      }
    } finally {
      if (sensitiveField instanceof HTMLInputElement) {
        sensitiveField.value = "";
      }

      setPending(false);
    }
  }

  return (
    <section className={`${styles.card} ${styles.authCard}`}>
      <h1 className={styles.heading}>
        {verification
          ? "İki adımlı doğrulama"
          : "Yönetici girişi"}
      </h1>

      <p className={styles.description}>
        {verification
          ? "Kimlik doğrulama uygulamanızdaki altı haneli güncel kodu girin."
          : "Yönetim paneline erişmek için giriş yapın."}
      </p>

      <form
        className={styles.form}
        method="post"
        onSubmit={submit}
      >
        {verification ? (
          <div className={styles.field}>
            <label className={styles.label} htmlFor="code">
              Doğrulama kodu
            </label>

            <input
              id="code"
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              minLength={6}
              maxLength={6}
              placeholder="000000"
              required
              disabled={!hydrated || pending}
              className={`${styles.input} ${styles.code}`}
            />
          </div>
        ) : (
          <>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                E-posta adresi
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                maxLength={254}
                required
                disabled={!hydrated || pending}
                className={styles.input}
                placeholder="ornek@eposta.com"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Şifre
              </label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                maxLength={128}
                required
                disabled={!hydrated || pending}
                className={styles.input}
              />
            </div>
          </>
        )}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className={styles.primary}
          disabled={!hydrated || pending}
        >
          {pending
            ? "İşleniyor..."
            : verification
              ? "Doğrula"
              : "Giriş yap"}
        </button>
      </form>

      {verification && (
        <Link
          href={ADMIN_ROUTES.login}
          prefetch={false}
          className={styles.textLink}
        >
          Giriş ekranına dön
        </Link>
      )}
    </section>
  );
}
