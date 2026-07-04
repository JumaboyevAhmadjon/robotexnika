import Link from "next/link";
import { requireTeacherSession } from "@/lib/teacher-dal";
import { prisma } from "@/lib/prisma";

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Kutilmoqda",
  CONFIRMED: "Tasdiqlangan",
  DELIVERED: "Yetkazilgan",
  CANCELED: "Bekor qilingan",
};

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-green-100 text-green-700",
  DELIVERED: "bg-blue-100 text-blue-700",
  CANCELED: "bg-gray-100 text-gray-600",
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
      <h1 className="text-xl font-semibold text-gray-900">Mening buyurtmalarim</h1>

      {orders.length === 0 ? (
        <p className="text-sm text-gray-500">
          Hali buyurtma bermagansiz.{" "}
          <Link href="/packages" className="font-medium text-gray-900 hover:underline">
            To&apos;plamlarni ko&apos;rish
          </Link>
        </p>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">To&apos;plam</th>
                <th className="px-4 py-3 font-medium">O&apos;quvchilar</th>
                <th className="px-4 py-3 font-medium">To&apos;lov</th>
                <th className="px-4 py-3 font-medium">Narx</th>
                <th className="px-4 py-3 font-medium">Holati</th>
                <th className="px-4 py-3 font-medium">Sana</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    <Link href={`/packages/${order.package.slug}`} className="hover:underline">
                      {order.package.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{order.studentsCount}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {PAYMENT_LABELS[order.paymentMethod]}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {order.totalPrice.toString()} so&apos;m
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[order.status]}`}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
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
