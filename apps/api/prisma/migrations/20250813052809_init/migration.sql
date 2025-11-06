/*
  Warnings:

  - You are about to drop the column `usedById` on the `InviteCode` table. All the data in the column will be lost.
  - Made the column `storeId` on table `InviteCode` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."InviteCode" DROP CONSTRAINT "InviteCode_storeId_fkey";

-- DropForeignKey
ALTER TABLE "public"."InviteCode" DROP CONSTRAINT "InviteCode_usedById_fkey";

-- AlterTable
ALTER TABLE "public"."InviteCode" DROP COLUMN "usedById",
ALTER COLUMN "storeId" SET NOT NULL;
