import Link from "next/link";
import type { Metadata } from "next";
import { verifySession } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { DeletePackageButton } from "./delete-package-button";

export const metadata: Metadata = {
  title: "Admin — To'plamlar",
};

const AGE_GROUP_LABELS: Record<string, string> = {
  PRESCHOOL: "Bog'cha",
  SCHOOL: "Maktab",
};

export default async function PackagesPage() {
  await verifySession();

  const packages = await prisma.package.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { lessons: true } } },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">To&apos;plamlar</h1>
        <Link
          href="/admin/packages/new"
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
        >
          Yangi to&apos;plam qo&apos;shish
        </Link>
      </div>

      {packages.length === 0 ? (
        <p className="text-sm text-gray-500">Hali to&apos;plam qo&apos;shilmagan.</p>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Nomi</th>
                <th className="px-4 py-3 font-medium">Yosh guruhi</th>
                <th className="px-4 py-3 font-medium">Davomiyligi</th>
                <th className="px-4 py-3 font-medium">Darslar</th>
                <th className="px-4 py-3 font-medium">Narx</th>
                <th className="px-4 py-3 font-medium">Holati</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {packages.map((pkg) => (
                <tr key={pkg.id}>
                  <td className="px-4 py-3 font-medium text-gray-900">{pkg.title}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {AGE_GROUP_LABELS[pkg.ageGroup] ?? pkg.ageGroup}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{pkg.durationLabel}</td>
                  <td className="px-4 py-3 text-gray-600">{pkg._count.lessons}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {pkg.price.toString()} so&apos;m
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        pkg.isPublished
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {pkg.isPublished ? "E'lon qilingan" : "Qoralama"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-4">
                      <Link
                        href={`/admin/packages/${pkg.id}/edit`}
                        className="text-sm font-medium text-gray-700 hover:text-gray-900"
                      >
                        Tahrirlash
                      </Link>
                      <DeletePackageButton packageId={pkg.id} />
                    </div>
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
