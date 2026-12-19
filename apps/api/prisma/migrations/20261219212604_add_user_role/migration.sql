-- CreateEnum
CREATE TYPE "Role" AS ENUM ('CUSTOMER', 'OPG', 'ADMIN');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'CUSTOMER';
