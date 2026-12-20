-- CreateTable
CREATE TABLE "products" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "unit" TEXT NOT NULL,
    "available_quantity" DECIMAL(10,2) NOT NULL,
    "image_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "opg_id" INTEGER NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "products_opg_id_idx" ON "products"("opg_id");

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_opg_id_fkey" FOREIGN KEY ("opg_id") REFERENCES "opg_requests"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
