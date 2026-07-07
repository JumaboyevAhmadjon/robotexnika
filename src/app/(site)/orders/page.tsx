import Link from "next/link";
import type { Metadata } from "next";
import { requireTeacherSession } from "@/lib/teacher-dal";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Mening buyurtmalarim",
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Kutilmoqda",
  CONFIRMED: "Tasdiqlangan",
  DELIVERED: "Yetkazilgan",
  CANCELED: "Bekor qilingan",
};

const STATUS_STYLES: Record<string, string> = {
  PENDING: "border border-white/20 text-gray-300",
  CONFIRMED: "bg-brand/10 text-brand",
  DELIVERED: "bg-brand text-white",
  CANCELED: "bg-accent/10 text-accent",
};

const PAYMENT_LABELS: Record<string, string> = {
  CASH: "Naqd",
  CARD: "Karta",
};

export default async function OrdersPage() {
  const session = await requireTeacherSession();

  const orders = await prisma.order.findMany({
    where: { teacherId: session.teacherId },
    orderBy: { createdAt: "desc" },
    include: { package: true },
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-white">Mening buyurtmalarim</h1>

      {orders.length === 0 ? (
        <p className="text-sm text-gray-400">
          Hali buyurtma bermagansiz.{" "}
          <Link href="/packages" className="font-medium text-brand hover:underline">
            To&apos;plamlarni ko&apos;rish
          </Link>
        </p>
      ) : (
        <div className="overflow-hidden rounded-lg border border-white/10 bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-400">
              <tr>
                <th className="px-4 py-3 font-medium">To&apos;plam</th>
                <th className="px-4 py-3 font-medium">O&apos;quvchilar</th>
                <th className="px-4 py-3 font-medium">To&apos;lov</th>
                <th className="px-4 py-3 font-medium">Narx</th>
                <th className="px-4 py-3 font-medium">Holati</th>
                <th className="px-4 py-3 font-medium">Sana</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-3 font-medium text-white">
                    <Link href={`/packages/${order.package.slug}`} className="hover:underline">
                      {order.package.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{order.studentsCount}</td>
                  <td className="px-4 py-3 text-gray-400">
                    {PAYMENT_LABELS[order.paymentMethod]}
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {order.totalPrice.toString()} so&apos;m
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[order.status]}`}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {order.createdAt.toLocaleDateString("uz-UZ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
