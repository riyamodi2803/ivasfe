"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Home } from "@/components/Home";

export default function RootPage() {
  const router = useRouter();

  return (
    <Home
      onPageChange={(pageId) => {
        if (pageId === "home") {
          router.push("/");
        } else if (pageId === "contact") {
          router.push("/contact");
        } else {
          router.push(`/${pageId}`);
        }
      }}
    />
  );
}
