import { NavigationBar } from '@/components/universe/NavigationBar';

export default function UniverseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-void">
      <NavigationBar />
      <main className="pt-16">{children}</main>
    </div>
  );
}
