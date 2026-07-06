import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { AgeGroup } from "@/generated/prisma/enums";
import { RoboticsAnimation } from "./_components/robotics-animation";
import { RevealSection } from "./_components/reveal-section";
import { HumanoidRobot } from "./_components/humanoid-robot";
import { Drone } from "./_components/drone";

const AGE_GROUP_LABELS: Record<AgeGroup, string> = {
  PRESCHOOL: "Bog'cha",
  SCHOOL: "Maktab",
};

const AGE_GROUP_BADGE_STYLES: Record<AgeGroup, string> = {
  PRESCHOOL: "bg-accent/10 text-accent",
  SCHOOL: "bg-brand/10 text-brand",
};

const FEATURES = [
  {
    icon: "🎥",
    title: "Video darslar",
    description: "Har bir mavzu bosqichma-bosqich, tushunarli video darslar orqali beriladi.",
  },
  {
    icon: "📘",
    title: "Tayyor metodika",
    description: "O'qituvchi uchun tayyor dars rejasi va uslubiy ko'rsatmalar bilan ta'minlangan.",
  },
  {
    icon: "⚙️",
    title: "Kerakli jihozlar",
    description: "Har bir loyiha uchun kerakli jihozlar ro'yxati va ularni sotib olish imkoniyati.",
  },
  {
    icon: "💳",
    title: "Moslashuvchan narx",
    description: "O'quvchilar soniga qarab jihoz miqdori va narx avtomatik hisoblanadi.",
  },
];

const STEPS = [
  { title: "Ro'yxatdan o'ting", description: "Ism, telefon raqami va parol bilan bir necha soniyada hisob oching." },
  { title: "To'plamni tanlang", description: "Yosh guruhi va byudjetingizga mos to'plamni ko'rib chiqing." },
  { title: "Buyurtma bering", description: "O'quvchilar sonini kiriting, to'lov usulini tanlang va yuboring." },
  { title: "O'rgatishni boshlang", description: "Video darslar va jihozlar yordamida darsni boshlang." },
];

export default async function HomePage() {
  const [featuredPackages, packageCount, lessonCount, equipmentCount] = await Promise.all([
    prisma.package.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      include: { _count: { select: { lessons: true } } },
    }),
    prisma.package.count({ where: { isPublished: true } }),
    prisma.lesson.count({ where: { package: { isPublished: true } } }),
    prisma.equipment.count(),
  ]);

  return (
    <div className="flex flex-col gap-24 py-12">
      <Drone />

      {/* Hero */}
      <section className="flex flex-col items-center gap-6 text-center">
        <RoboticsAnimation variant="hero" size={280} />
        <h1 className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">
          Robotexnikani o&apos;rgatish uchun{" "}
          <span className="text-brand">to&apos;plamlar</span>
        </h1>
        <p className="max-w-xl text-lg text-gray-600">
          Bog&apos;cha va maktab yoshidagi bolalarga robotexnikani o&apos;rgatish uchun
          video darslar, metodika va kerakli jihozlar bitta to&apos;plamda.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/packages"
            className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
          >
            To&apos;plamlarni ko&apos;rish
          </Link>
          <Link
            href="/register"
            className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-ink hover:border-brand hover:text-brand"
          >
            Ro&apos;yxatdan o&apos;tish
          </Link>
        </div>
      </section>

      {/* Nega Robotexnika? */}
      <section className="rounded-2xl border border-gray-100 bg-white/70 px-6 py-10 backdrop-blur-sm sm:px-10">
        <RevealSection>
          <h2 className="text-center text-2xl font-semibold text-ink">Nega Robotexnika?</h2>
        </RevealSection>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <RevealSection
              key={feature.title}
              delay={i * 0.1}
              hoverLift
              className="rounded-lg border border-gray-200 bg-white p-6 text-center"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="mt-3 font-semibold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* Qanday ishlaydi */}
      <section id="qanday-ishlaydi" className="scroll-mt-24">
        <RevealSection>
          <h2 className="text-center text-2xl font-semibold text-ink">Qanday ishlaydi</h2>
        </RevealSection>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <RevealSection key={step.title} delay={i * 0.1} className="flex flex-col gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="font-semibold text-ink">{step.title}</h3>
              <p className="text-sm text-gray-600">{step.description}</p>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* Yosh guruhi bo'yicha */}
      <section className="grid grid-cols-1 gap-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-6 backdrop-blur-sm sm:grid-cols-2 sm:p-8">
        <RevealSection hoverLift>
          <Link
            href="/packages?ageGroup=PRESCHOOL"
            className="flex h-full flex-col justify-between rounded-lg border border-gray-200 bg-white p-8"
          >
            <div>
              <span className="w-fit rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                Bog&apos;cha
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink">Bog&apos;cha yoshidagi bolalar uchun</h3>
              <p className="mt-2 text-sm text-gray-600">
                Oddiy va qiziqarli robotexnika asoslari, kichik yoshdagi bolalarga mos.
              </p>
            </div>
            <span className="mt-4 text-sm font-medium text-accent">To&apos;plamlarni ko&apos;rish →</span>
          </Link>
        </RevealSection>
        <RevealSection hoverLift delay={0.1}>
          <Link
            href="/packages?ageGroup=SCHOOL"
            className="flex h-full flex-col justify-between rounded-lg border border-gray-200 bg-white p-8"
          >
            <div>
              <span className="w-fit rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
                Maktab
              </span>
              <h3 className="mt-3 text-lg font-semibold text-ink">Maktab yoshidagi bolalar uchun</h3>
              <p className="mt-2 text-sm text-gray-600">
                Chuqurroq loyihalar va murakkabroq robotexnika mavzulari.
              </p>
            </div>
            <span className="mt-4 text-sm font-medium text-brand">To&apos;plamlarni ko&apos;rish →</span>
          </Link>
        </RevealSection>
      </section>

      {/* Tavsiya etilgan to'plamlar */}
      {featuredPackages.length > 0 && (
        <section>
          <RevealSection>
            <h2 className="text-center text-2xl font-semibold text-ink">Tavsiya etilgan to&apos;plamlar</h2>
          </RevealSection>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((pkg, i) => (
              <RevealSection key={pkg.id} delay={i * 0.1} hoverLift>
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="flex h-full flex-col gap-2 rounded-lg border border-gray-200 bg-white p-5"
                >
                  <span
                    className={`w-fit rounded-full px-2 py-0.5 text-xs font-medium ${AGE_GROUP_BADGE_STYLES[pkg.ageGroup]}`}
                  >
                    {AGE_GROUP_LABELS[pkg.ageGroup]}
                  </span>
                  <h3 className="text-base font-semibold text-ink">{pkg.title}</h3>
                  {pkg.description && (
                    <p className="line-clamp-2 text-sm text-gray-600">{pkg.description}</p>
                  )}
                  <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
                    <span>
                      {pkg.durationLabel} · {pkg._count.lessons} dars
                    </span>
                    <span className="font-semibold text-brand">{pkg.price.toString()} so&apos;m</span>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </section>
      )}

      {/* Statistika */}
      <RevealSection className="rounded-2xl border border-gray-100 bg-gray-50/70 px-8 py-10 backdrop-blur-sm">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
          <div>
            <p className="text-3xl font-semibold text-brand">{packageCount}</p>
            <p className="mt-1 text-sm text-gray-600">to&apos;plam</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-brand">{lessonCount}</p>
            <p className="mt-1 text-sm text-gray-600">video dars</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-brand">{equipmentCount}</p>
            <p className="mt-1 text-sm text-gray-600">jihoz turi</p>
          </div>
        </div>
      </RevealSection>

      {/* Humanoid robot — sahifa oqimida, footer (desktop) yoki yakuniy CTA (mobil) yonida "muzlab" turadi, dron kabi fixed emas */}
      <div className="flex justify-start sm:order-1" aria-hidden="true">
        <HumanoidRobot className="h-40 w-auto opacity-90 sm:h-72" />
      </div>

      {/* Yakuniy CTA */}
      <RevealSection className="flex flex-col items-center gap-4 rounded-lg bg-ink px-8 py-12 text-center">
        <h2 className="text-2xl font-semibold text-white">Bugunoq boshlang</h2>
        <p className="max-w-md text-gray-300">
          Ro&apos;yxatdan o&apos;ting, o&apos;zingizga mos to&apos;plamni tanlang va o&apos;quvchilaringizga
          robotexnikani o&apos;rgatishni boshlang.
        </p>
        <Link
          href="/register"
          className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Ro&apos;yxatdan o&apos;tish
        </Link>
      </RevealSection>
    </div>
  );
}
