-- CreateEnum
CREATE TYPE "Role" AS ENUM ('VENDEDOR', 'ADMIN', 'CLIENTE');

-- AlterTable
ALTER TABLE "Car" ADD COLUMN     "vendedor_email" TEXT;

-- CreateTable
CREATE TABLE "User" (
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'CLIENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("email")
);

-- AddForeignKey
ALTER TABLE "Car" ADD CONSTRAINT "Car_vendedor_email_fkey" FOREIGN KEY ("vendedor_email") REFERENCES "User"("email") ON DELETE SET NULL ON UPDATE CASCADE;
