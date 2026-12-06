import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Panel",
    template: "%s · ChromaAuto Admin",
  },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-cream-2">{children}</div>;
}
