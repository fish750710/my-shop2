-- AlterTable
ALTER TABLE "public"."Product" ADD COLUMN     "costPrice" INTEGER,
ADD COLUMN     "endSalesTime" TIMESTAMP(3),
ADD COLUMN     "isOutOfStockOrders" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isPreOrder" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isUnlimitedQuantity" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "releaseTime" TIMESTAMP(3),
ADD COLUMN     "salesTime" TIMESTAMP(3),
ADD COLUMN     "tags" TEXT[],
ADD COLUMN     "vipPrice" INTEGER,
ADD COLUMN     "weight" INTEGER;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "address" TEXT,
ADD COLUMN     "contactNumber" TEXT,
ADD COLUMN     "isBlacklist" BOOLEAN DEFAULT false,
ADD COLUMN     "language" TEXT DEFAULT 'zh-TW',
ADD COLUMN     "lastLoginTime" TIMESTAMP(3),
ADD COLUMN     "totalConsumptionAmount" INTEGER;
