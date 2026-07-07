import Link from "next/link";
import { RoboticsAnimation } from "./_components/robotics-animation";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-6 py-24 text-center">
      <RoboticsAnimation variant="hero" size={160} />
      <h1 className="text-3xl font-semibold text-white">404 — sahifa topilmadi</h1>
      <p className="max-w-md text-gray-400">
        Siz qidirayotgan sahifa mavjud emas yoki ko&apos;chirilgan bo&apos;lishi mumkin.
      </p>
      <Link
        href="/"
        className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
