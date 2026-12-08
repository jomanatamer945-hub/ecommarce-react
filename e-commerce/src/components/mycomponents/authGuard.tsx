

"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/authContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, loading } = useAuth();

  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const requiresAuthentication = [
    "/cart",
    "/checkout",
    "/wishlist",
    "/orders",
    "/change-password",
  ].includes(pathname);

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated && requiresAuthentication) {
      router.replace("/login");
    }

    if (isAuthenticated && isAuthPage) {
      router.replace("/");
    }
  }, [isAuthenticated, loading, isAuthPage, requiresAuthentication, router]);

  if (loading && requiresAuthentication) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-pink-100 border-t-pink-500" />
        <span className="sr-only">Checking your session</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        {requiresAuthentication ? null : children}
        <Footer />
      </>
    );
  }

  if (isAuthPage) return null;

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
