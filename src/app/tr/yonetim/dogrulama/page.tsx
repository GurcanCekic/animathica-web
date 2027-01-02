import { Suspense } from "react";
import { redirect } from "next/navigation";

import AuthForm from "../_components/auth-form";
import { readAdminCookie } from "../_lib/admin-server";
import { ADMIN_ROUTES } from "../_lib/admin-api";

import styles from "../admin.module.css";

async function VerificationContent() {
  const challenge = await readAdminCookie(
    "better-auth.two_factor",
  );

  if (!challenge) {
    redirect(ADMIN_ROUTES.login);
  }

  return <AuthForm mode="verification" />;
}

export default function AdminVerificationPage() {
  return (
    <Suspense
      fallback={
        <div className={styles.card} role="status">
          Doğrulama hazırlanıyor...
        </div>
      }
    >
      <VerificationContent />
    </Suspense>
  );
}
