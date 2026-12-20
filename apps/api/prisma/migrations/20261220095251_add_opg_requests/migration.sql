-- CreateEnum
CREATE TYPE "OpgRequestStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "opg_requests" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "oib" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "description" TEXT,
    "status" "OpgRequestStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "opg_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "opg_requests_oib_key" ON "opg_requests"("oib");

-- CreateIndex
CREATE UNIQUE INDEX "opg_requests_user_id_key" ON "opg_requests"("user_id");

-- AddForeignKey
ALTER TABLE "opg_requests" ADD CONSTRAINT "opg_requests_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
