import { Navbar } from "@/components/fox/navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-fox-bg-primary">
      <Navbar />
      <main className="pt-16">{children}</main>
    </div>
  );
}
