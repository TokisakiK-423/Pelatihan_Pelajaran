import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

export const DELETE = async (
  request: NextRequest,
  { params }: { params: { slug: string } }
) => {
  const id = Number(params.slug);
  if (isNaN(id)) {
    return NextResponse.json({ message: "ID tidak valid!", success: false }, { status: 400 });
  }
  try {
    const check = await prisma.tb_barang.findUnique({ where: { id } });
    if (!check) {
      return NextResponse.json({
        message: "Data Barang gagal Dihapus! (data tidak ada Bro)",
        success: false,
      }, { status: 404 });
    }

    await prisma.tb_barang.delete({ where: { id } });

    return NextResponse.json({
      message: "Data Barang berhasil terhapus! (data nya gua hapus Bro)",
      success: true,
    }, { status: 200 });
  } catch (error) {
    console.error("Error saat hapus data:", error);
    return NextResponse.json({ message: "Terjadi kesalahan saat menghapus data.", success: false }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
};

export const PUT = async (
  request: NextRequest,
  { params }: { params: { slug: string } }
) => {
  const id = Number(params.slug);
  if (isNaN(id)) {
    return NextResponse.json({ message: "ID tidak valid!", success: false }, { status: 400 });
  }
  const data = await request.json();

  try {
    const check = await prisma.tb_barang.findFirst({
      where: { kode: data.kode, id: { not: id } },
    });
    if (check) {
      return NextResponse.json({
        message: "Kode sudah digunakan oleh barang lain!",
        success: false,
      }, { status: 409 });
    }

    const updated = await prisma.tb_barang.update({
      where: { id },
      data: {
        kode: data.kode,
        nama: data.nama,
        harga: data.harga,
        satuan: data.satuan,
      },
    });

    return NextResponse.json({
      message: "Data Barang berhasil diubah! (data nya udah gua ubahin tu bro)",
      success: true,
      data: updated,
    }, { status: 200 });
  } catch (error) {
    console.error("Error saat update data:", error);
    return NextResponse.json({ message: "Terjadi kesalahan saat mengubah data.", success: false }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
};
