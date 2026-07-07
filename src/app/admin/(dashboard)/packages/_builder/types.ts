export type AgeGroup = "PRESCHOOL" | "SCHOOL";

export type EquipmentCatalogItem = {
  id: string;
  name: string;
  unitPrice: string;
  imageUrl: string | null;
};

export type EquipmentRow = {
  key: string;
  quantityPerStudent: number;
} & (
  | { mode: "existing"; equipmentId: string }
  | { mode: "new"; name: string; unitPrice: string; imageFile: File | null }
);

export type LessonRow = {
  key: string;
  id?: string;
  title: string;
  description: string;
  videoUrl: string;
  equipment: EquipmentRow[];
};

export type BuilderState = {
  id?: string;
  title: string;
  description: string;
  ageGroup: AgeGroup;
  durationLabel: string;
  price: string;
  isPublished: boolean;
  imageUrl: string;
  imageFile: File | null;
  lessons: LessonRow[];
};

export function createEmptyLesson(): LessonRow {
  return {
    key: crypto.randomUUID(),
    title: "",
    description: "",
    videoUrl: "",
    equipment: [],
  };
}

export function createEmptyEquipmentRow(): EquipmentRow {
  return {
    key: crypto.randomUUID(),
    quantityPerStudent: 1,
    mode: "new",
    name: "",
    unitPrice: "",
    imageFile: null,
  };
}

export function createEmptyBuilderState(): BuilderState {
  return {
    title: "",
    description: "",
    ageGroup: "SCHOOL",
    durationLabel: "",
    price: "",
    isPublished: false,
    imageUrl: "",
    imageFile: null,
    lessons: [],
  };
}
