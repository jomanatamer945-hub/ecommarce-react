"use client";

import { AuthProvider } from "@/context/authContext";
import { WishlistProvider } from "@/context/wishlistContext";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <WishlistProvider>{children}</WishlistProvider>
    </AuthProvider>
  );
}
