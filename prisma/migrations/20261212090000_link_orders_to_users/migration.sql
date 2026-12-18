ALTER TABLE "Order" ADD COLUMN "userId" TEXT,
ALTER COLUMN "deliveryAddress" DROP NOT NULL;

CREATE INDEX "Order_userId_createdAt_idx" ON "Order"("userId", "createdAt");

ALTER TABLE "Order" ADD CONSTRAINT "Order_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
