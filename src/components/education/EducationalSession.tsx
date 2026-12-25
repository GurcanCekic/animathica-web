
"use client";

import { useEffect } from "react";

import { markIntroCompleted } from
  "@/components/home/introSession";

export default function EducationalSession() {
  useEffect(() => {
    markIntroCompleted();
  }, []);

  return null;
}