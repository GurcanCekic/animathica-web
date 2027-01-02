import { Suspense } from "react";
import { redirect } from "next/navigation";

import SessionDashboard from "./_components/session-dashboard";

import { ADMIN_ROUTES } from "./_lib/admin-api";
import { getServerAdminSession } from "./_lib/admin-server";

import styles from "./admin.module.css";

async function ProtectedContent() {
  const result = await getServerAdminSession();

  if (result.kind === "anonymous") {
    redirect(ADMIN_ROUTES.login);
  }

  if (result.kind === "unavailable") {
    return (
      <section className={styles.card}>
        <h1 className={styles.heading}>
          Yönetim paneli kullanılamıyor
        </h1>

        <p className={styles.description}>
          Güvenli oturum doğrulanamadı. Lütfen tekrar deneyin.
        </p>

        <form action={ADMIN_ROUTES.dashboard} method="get">
          <button type="submit" className={styles.primary}>
            Tekrar dene
          </button>
        </form>
      </section>
    );
  }

  return (
    <SessionDashboard initialSession={result.session} />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className={styles.card} role="status">
          Güvenli oturum doğrulanıyor...
        </div>
      }
    >
      <ProtectedContent />
    </Suspense>
  );
}
