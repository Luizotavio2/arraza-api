-- CreateTable
CREATE TABLE "Car" (
    "placa" TEXT NOT NULL,
    "marca" TEXT,
    "modelo" TEXT NOT NULL,
    "ano" INTEGER NOT NULL,
    "cambio" TEXT,
    "cor" TEXT,
    "preco" DOUBLE PRECISION,
    "postadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Car_pkey" PRIMARY KEY ("placa")
);
