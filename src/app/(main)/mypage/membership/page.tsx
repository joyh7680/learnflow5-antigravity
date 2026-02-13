import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

interface PaymentHistory {
  id: string;
  date: string;
  plan: string;
  amount: number;
  status: string;
}

// Mock payment data
const paymentHistory: PaymentHistory[] = [];

export default function PaymentPage() {
  const hasMembership = false; // Mock state

  return (
    <div className="w-full flex justify-center">
      <div className="w-full flex flex-col items-center">
        <h1 className="text-2xl font-bold text-white mb-8 w-full px-2">
          멤버십 관리
        </h1>

        <div className="w-full flex flex-col gap-6">
          {/* Membership Info Card (Summary) */}
          {/* Membership Card */}
          <section className="w-full p-6 rounded-xl bg-zinc-900/40 border border-zinc-700 text-white">
            <h2 className="text-xl font-bold text-white mb-6">멤버십 정보</h2>

            {hasMembership ? (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-800 pb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">프리미엄 멤버십</h3>
                      <Badge className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 border-emerald-500/30">
                        이용 중
                      </Badge>
                    </div>
                    <p className="text-zinc-400">
                      다음 결제일: 2026년 3월 1일 (9,900원)
                    </p>
                  </div>
                  <button className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium rounded-lg transition-colors border border-zinc-700 text-sm">
                    멤버십 해지
                  </button>
                </div>
                <div className="text-zinc-500 text-sm">
                  * 결제 및 이용 관련 문의는 고객센터를 이용해 주세요.
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-zinc-400">이용 중인 멤버십이 없어요.</p>

                <Link href="/subscription">
                  <button className="px-6 py-3 bg-primary hover:bg-primary/80 cursor-pointer text-white font-medium rounded-lg transition-colors whitespace-nowrap">
                    멤버십 시작하기
                  </button>
                </Link>
              </div>
            )}
          </section>

          {/* Payment History Card */}
          <section className="w-full p-6 rounded-xl bg-zinc-900/40 border border-zinc-700 text-white">
            <h2 className="text-xl font-bold text-white mb-6">결제 내역</h2>

            {paymentHistory.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-zinc-800">
                <Table>
                  <TableHeader>
                    <TableRow className="border-zinc-800 hover:bg-zinc-800/50">
                      <TableHead className="text-zinc-400">결제일</TableHead>
                      <TableHead className="text-zinc-400">플랜</TableHead>
                      <TableHead className="text-zinc-400">금액</TableHead>
                      <TableHead className="text-zinc-400">상태</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paymentHistory.map((payment) => (
                      <TableRow
                        key={payment.id}
                        className="border-zinc-800 hover:bg-zinc-800/30"
                      >
                        <TableCell className="text-white">
                          {payment.date}
                        </TableCell>
                        <TableCell className="text-white">
                          {payment.plan}
                        </TableCell>
                        <TableCell className="text-white">
                          {payment.amount.toLocaleString()}원
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              payment.status === 'completed'
                                ? 'default'
                                : 'secondary'
                            }
                            className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                          >
                            결제완료
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-zinc-400 text-center py-8">
                결제 내역이 없습니다.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
