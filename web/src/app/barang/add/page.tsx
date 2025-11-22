"use client";

import React from "react";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableFooter,
  TableRow,
} from "@/components/ui/table";
import styles from "../barang.module.css";
import { Check } from "lucide-react";

// Definisikan tipe data Barang
interface Barang {
  kode: string;
  nama: string;
  harga: number;
  satuan: string;
}

// Tipe form data
interface FormData {
  kode: string;
  nama: string;
  harga: string; // tetap string karena input text
  satuan: string;
}

// Fungsi format angka menjadi rupiah tampilan
function formatRupiah(angka: string) {
  const numberString = angka.replace(/[^0-9]/g, "");
  if (!numberString) return "";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(parseInt(numberString));
}

export default function TambahBarangPage() {
  const router = useRouter();

  const [formData, setFormData] = React.useState<FormData>({
    kode: "",
    nama: "",
    harga: "",
    satuan: "Unit",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "harga") {
      // Ambil angka murni tanpa karakter selain digit
      const angkaAsli = value.replace(/[^0-9]/g, "");
      setFormData({
        ...formData,
        [name]: angkaAsli,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Ambil semua kode barang untuk cek duplikat
      const res = await axios.get<{ barang: Barang[] }>(
        "http://localhost:3000/api/barang"
      );
      const existingCodes = res.data.barang.map((b) => b.kode);

      if (existingCodes.includes(formData.kode)) {
        alert("data barang gagal disimpan karena kode sudah digunakan mas Bro 😅");
        return;
      }

      // Simpan data barang, harga dikonversi ke number
      await axios.post("http://localhost:3000/api/barang", {
        kode: formData.kode,
        nama: formData.nama,
        harga: Number(formData.harga),
        satuan: formData.satuan,
      });

      router.push("/barang/view");
    } catch (error) {
      console.error("Gagal menambah barang:", error);
      alert("Terjadi kesalahan saat menyimpan barang 😢");
    }
  };

  return (
    <>
      <header className={styles.header}>
        <Image
          src="/img/logo.png"
          alt="logo"
          width={250}
          height={40}
          priority
        />
      </header>

      <nav className="mt-3 mx-5 flex md:justify-end sm:justify-start justify-center">
        <button
          onClick={() => router.push("/barang/view")}
          className="bg-blue-700 py-2.5 px-5 rounded-full text-white"
        >
          ← Kembalilah wahai pemuda
        </button>
      </nav>

      <article className={styles.content}>
        <h2 className="text-xl font-bold mb-5 text-center">
          Tambah Data Barang
        </h2>

        <form onSubmit={handleSubmit}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[30%] text-center">Field</TableHead>
                <TableHead className="w-[70%] text-center">Input</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              <TableRow>
                <TableCell className="text-center font-medium">Kode Barang</TableCell>
                <TableCell>
                  <input
                    type="text"
                    name="kode"
                    placeholder="Masukkan kode barang"
                    value={formData.kode}
                    onChange={handleChange}
                    required
                    className="w-full px-2 py-1 border rounded"
                  />
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="text-center font-medium">Nama Barang</TableCell>
                <TableCell>
                  <input
                    type="text"
                    name="nama"
                    placeholder="Masukkan nama barang"
                    value={formData.nama}
                    onChange={handleChange}
                    required
                    className="w-full px-2 py-1 border rounded"
                  />
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="text-center font-medium">Harga</TableCell>
                <TableCell>
                  <input
                    type="text"
                    name="harga"
                    placeholder="Masukkan harga"
                    value={formData.harga ? formatRupiah(formData.harga) : ""}
                    onChange={handleChange}
                    required
                    className="w-full px-2 py-1 border rounded"
                  />
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="text-center font-medium">Satuan</TableCell>
                <TableCell>
                  <select
                    name="satuan"
                    value={formData.satuan}
                    onChange={handleChange}
                    className="w-full px-2 py-1 border rounded"
                  >
                    <option value="Unit">Unit</option>
                    <option value="Pcs">Pcs</option>
                    <option value="Kg">Kg</option>
                  </select>
                </TableCell>
              </TableRow>
            </TableBody>

            <TableFooter>
              <TableRow>
                <TableCell colSpan={2} className="text-center">
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-5 py-2 rounded-full flex gap-2 items-center justify-center mx-auto"
                  >
                    <Check size={18} color="#fff" />
                    Simpan Barang
                  </button>
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </form>
      </article>

      <footer className={styles.footer}>&copy; 2025 - IF 23 E</footer>
    </>
  );
}
