import MyPageSidebar from '@/components/layout/MyPageSidebar';

export default function MyPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-center p-10 gap-10 max-w-7xl w-full">
      <MyPageSidebar />
      {children}
    </div>
  );
}
