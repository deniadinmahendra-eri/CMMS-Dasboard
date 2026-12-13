/*
  Warnings:

  - You are about to drop the column `is_active` on the `buildings` table. All the data in the column will be lost.
  - You are about to drop the column `is_active` on the `rooms` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[floor_id,room_name]` on the table `rooms` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "buildings" DROP COLUMN "is_active",
ADD COLUMN     "status" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "rooms" DROP COLUMN "is_active",
ADD COLUMN     "status" BOOLEAN NOT NULL DEFAULT true;

-- CreateIndex
CREATE UNIQUE INDEX "rooms_floor_id_room_name_key" ON "rooms"("floor_id", "room_name");
