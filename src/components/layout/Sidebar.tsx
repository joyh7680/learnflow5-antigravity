import { ReactNode } from 'react';

interface SidebarProps {
  title: string;
  children: ReactNode;
}

export default function Sidebar({ title, children }: SidebarProps) {
  return (
    <div className="flex flex-col w-fit lg:min-w-60 h-fit bg-white/5 backdrop-blur-md p-4 gap-4 rounded-md border border-zinc-800 sticky top-26">
      <h2 className="text-white text-xl font-bold pl-1 hidden lg:flex">
        {title}
      </h2>
      <nav className="flex flex-col gap-2">{children}</nav>
    </div>
  );
}
