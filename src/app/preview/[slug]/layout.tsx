import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Component Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-background text-foreground">
      {children}
    </div>
  );
}
