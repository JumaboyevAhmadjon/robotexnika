import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-start gap-6 py-12">
      <h1 className="text-3xl font-semibold text-gray-900">
        Robotexnikani o&apos;rgatish uchun to&apos;plamlar
      </h1>
      <p className="max-w-xl text-lg text-gray-600">
        Bog&apos;cha va maktab yoshidagi bolalarga robotexnikani o&apos;rgatish uchun
        video darslar, metodika va kerakli jihozlar bitta to&apos;plamda.
      </p>
      <Link
        href="/packages"
        className="rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700"
      >
        To&apos;plamlarni ko&apos;rish
      </Link>
    </div>
  );
}
