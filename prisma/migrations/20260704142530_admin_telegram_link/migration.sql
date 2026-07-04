-- AlterTable
ALTER TABLE "Admin" ADD COLUMN     "linkCode" TEXT,
ADD COLUMN     "linkCodeExpiresAt" TIMESTAMP(3),
ADD COLUMN     "telegramId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Admin_telegramId_key" ON "Admin"("telegramId");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_linkCode_key" ON "Admin"("linkCode");

