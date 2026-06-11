import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#09130e] overflow-hidden">
      <Sidebar />
      <main className="flex-1 md:ml-60 lg:ml-64 relative overflow-hidden">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
