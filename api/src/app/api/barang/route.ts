import { PrismaClient } from "@/generated/prisma";
import { NextRequest, NextResponse } from "next/server";
import { json } from "stream/consumers";

    // variabel prisma clien
    const prisma = new PrismaClient();


//arrow function
export const GET = async() => {
    // return new NextResponse (JSON.stringify({
    //     message: "Test API",
    //     succes: true
    // })) 

    // ambil data dari tb_barang
    const data = await prisma.tb_barang.findMany({
        orderBy: {
            kode:"desc"
        }
    });

    // return new NextResponse(JSON.stringify(data));

    return NextResponse.json({
    barang: data
});
}

// buat service post
export const POST = async(request: NextRequest) => {
    //baca data hasil request
    const data = await request.json();

    // cek apakah kode barang sudah ada/belum 
    const check = await prisma.tb_barang.findFirst({
        where:{
            kode: data.kode
        },select: {
            kode:true  //gunakan seperti ini untuk slect barang lain
        }
    })

    //jika kode barang ditemukan
    if(check){
                return NextResponse.json({
                messege: "data barang gagal disimpan ! (sudah ada tot)",
                success: false
    })}
    //jika kode barang tdk ditemukan
    else{
            //simpan data
            await prisma.tb_barang.create({
                data: {
                    kode: data.kode,
                    nama: data.nama,
                    harga: data.harga,
                    satuan: data.satuan                         
                }
            })

            //tampilkan respon
            return NextResponse.json({
                messege: "data barang berhasil disimpan",
                success: true
            })
    }

    // //simpan data
    // await prisma.tb_barang.create({
    //     data: {
    //         kode: data.kode,
    //         nama: data.nama,
    //         harga: data.harga,
    //         satuan: data.satuan                         
    //     }
    // })

    // //tampilkan respon
    // return NextResponse.json({
    //     messege: "data barang berhasil disimpan",
    //     success: true
    // })
}