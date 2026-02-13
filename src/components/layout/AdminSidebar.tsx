import {
  BookOpenCheckIcon,
  LayoutDashboardIcon,
  MessageSquareWarningIcon,
  UserXIcon,
} from 'lucide-react';
import SidebarMenu from './SidebarMenu';
import Sidebar from './Sidebar';

export default function AdminSidebar() {
  return (
    <Sidebar title="ADMIN">
      <SidebarMenu>
        <LayoutDashboardIcon size={20} />
        <span className="hidden lg:flex">대시보드</span>
      </SidebarMenu>
      <SidebarMenu>
        <UserXIcon size={20} />
        <span className="hidden lg:flex">탈퇴 유저 관리</span>
      </SidebarMenu>
      <SidebarMenu href="/admin/audit">
        <BookOpenCheckIcon size={20} />
        <span className="hidden lg:flex">강의 검토</span>
      </SidebarMenu>
      <SidebarMenu>
        <MessageSquareWarningIcon size={20} />
        <span className="hidden lg:flex">악성 리뷰 관리</span>
      </SidebarMenu>
    </Sidebar>
  );
}
