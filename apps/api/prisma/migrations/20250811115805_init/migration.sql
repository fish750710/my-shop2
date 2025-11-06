-- AlterTable
ALTER TABLE "public"."CategorySpec" ADD COLUMN     "productId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."CategorySpec" ADD CONSTRAINT "CategorySpec_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE SET NULL ON UPDATE CASCADE;
