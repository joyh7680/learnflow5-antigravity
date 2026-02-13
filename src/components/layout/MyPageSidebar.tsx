import { CreditCardIcon, UserIcon, CrownIcon } from 'lucide-react';
import SidebarMenu from './SidebarMenu';
import Sidebar from './Sidebar';

export default function MyPageSidebar() {
  return (
    <Sidebar title="마이페이지">
      <SidebarMenu href="/mypage">
        <UserIcon size={20} />
        <span className="hidden lg:flex">프로필 관리</span>
      </SidebarMenu>
      <SidebarMenu href="/mypage/membership">
        <CrownIcon size={20} />
        <span className="hidden lg:flex">멤버십 관리</span>
      </SidebarMenu>
    </Sidebar>
  );
}
