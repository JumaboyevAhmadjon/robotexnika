import Link from "next/link";
import { RoboticsAnimation } from "./_components/robotics-animation";

export default function HomePage() {
  return (
    <div className="flex flex-col items-start gap-6 py-12">
      <RoboticsAnimation size={180} />
      <h1 className="text-3xl font-semibold text-ink">
        Robotexnikani o&apos;rgatish uchun{" "}
        <span className="text-brand">to&apos;plamlar</span>
      </h1>
      <p className="max-w-xl text-lg text-gray-600">
        Bog&apos;cha va maktab yoshidagi bolalarga robotexnikani o&apos;rgatish uchun
        video darslar, metodika va kerakli jihozlar bitta to&apos;plamda.
      </p>
      <Link
        href="/packages"
        className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
      >
        To&apos;plamlarni ko&apos;rish
      </Link>
    </div>
  );
}
