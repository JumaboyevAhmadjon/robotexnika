export type FaqEntry = {
  keywords: string[];
  answer: string;
};

export const FAQ: FaqEntry[] = [
  {
    keywords: ["qanday sotib", "buyurtma qanday", "buyurtma ber", "toplam ol", "to'plam ol"],
    answer:
      "To'plam sotib olish uchun saytda ro'yxatdan o'ting, kerakli to'plamni tanlang, o'quvchilar sonini kiriting va \"Buyurtma berish\" tugmasini bosing. Buyurtmangiz \"kutilmoqda\" holatida qoladi, admin tez orada siz bilan bog'lanadi.",
  },
  {
    keywords: ["narx", "qancha turadi", "necha pul", "necha so'm"],
    answer:
      "Har bir to'plamning asosiy narxi bor, unga qo'shimcha ravishda o'quvchilar soniga qarab kerakli jihozlar narxi qo'shiladi. Aniq narxni to'plam sahifasidagi hisoblagichda o'quvchilar sonini kiritib ko'rishingiz mumkin.",
  },
  {
    keywords: ["to'lov", "tolov", "naqd", "karta"],
    answer: "To'lov naqd pul yoki plastik karta orqali amalga oshiriladi. Buyurtma berishda to'lov usulini tanlaysiz.",
  },
  {
    keywords: ["ro'yxatdan", "royxatdan", "hisob ochish", "kirish"],
    answer:
      "Saytda \"Ro'yxatdan o'tish\" tugmasini bosib, ism, telefon raqami va parol kiritish orqali hisob yaratasiz. Keyingi safar shu telefon raqami va parol bilan kirasiz.",
  },
  {
    keywords: ["buyurtma holati", "buyurtmam qayerda", "tasdiqlan", "kutilmoqda"],
    answer:
      "Buyurtmangiz holatini saytdagi \"Mening buyurtmalarim\" bo'limida ko'rishingiz mumkin: kutilmoqda, tasdiqlangan, yetkazilgan yoki bekor qilingan.",
  },
  {
    keywords: ["jihoz", "qurilma", "detal"],
    answer:
      "Har bir to'plamdagi video darslar uchun kerakli jihozlar ro'yxati to'plam sahifasida ko'rsatilgan. Jihozlar soni o'quvchilar soniga qarab avtomatik hisoblanadi.",
  },
  {
    keywords: ["video", "dars ko'r", "dars kor"],
    answer: "Video darslarni to'plam sahifasiga kirib, har bir dars ostidagi pleer orqali to'g'ridan-to'g'ri saytda ko'rishingiz mumkin.",
  },
];

export function findFaqAnswer(message: string): string | null {
  const normalized = message.toLowerCase();
  for (const entry of FAQ) {
    if (entry.keywords.some((keyword) => normalized.includes(keyword.toLowerCase()))) {
      return entry.answer;
    }
  }
  return null;
}
