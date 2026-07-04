-- AlterTable
ALTER TABLE "Teacher" ADD COLUMN     "passwordHash" TEXT NOT NULL,
ALTER COLUMN "phone" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_phone_key" ON "Teacher"("phone");

