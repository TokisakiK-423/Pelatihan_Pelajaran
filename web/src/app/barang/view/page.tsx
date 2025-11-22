"use client";
import { useRouter } from "next/navigation";
import React from "react";
import useSWR from "swr";
import axios from "axios";
import {
  Table,
  TableBody,
  TableHeader,
  TableHead,
  TableRow,
  TableCell,
  TableFooter,
} from "@/components/ui/table";
import { Check, Pencil, Trash2, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import styles from "../barang.module.css";
import Image from "next/image";
import { FormatRupiah } from "@/lib/scripts";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type Satuan = "Unit" | "Pcs" | "Kg";

interface ModelBarang {
  id: number;
  kode: string;
  nama: string;
  harga: number;
  satuan: Satuan;
}

export default function ViewBarangPage() {
  const { data, error, isLoading, mutate } = useSWR(
    "http://localhost:3000/api/barang",
    fetcher
  );

  const [editId, setEditId] = React.useState<number | null>(null);
  const [editFormData, setEditFormData] = React.useState<ModelBarang | null>(null);

  // Masuk mode edit
  const handleEditClick = (item: ModelBarang) => {
    setEditId(item.id);
    setEditFormData({ ...item });
  };

  // Update input
  const handleEditFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!editFormData) return;
    const { name, value } = e.target;

    setEditFormData({
      ...editFormData,
      [name]: name === "harga" ? Number(value) : value,
    } as ModelBarang);
  };

  // Submit update (langsung refresh)
  const handleEditFormSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!editFormData) return;

    try {
      await axios.put(`http://localhost:3000/api/barang/${editFormData.id}`, {
        kode: editFormData.kode,
        nama: editFormData.nama,
        harga: editFormData.harga,
        satuan: editFormData.satuan,
      });

      await mutate(); // REFRESH DATA

      setEditId(null);
      setEditFormData(null);
    } catch (error) {
      console.error("Gagal update data", error);
    }
  };

  // Batal edit
  const handleCancelClick = () => {
    setEditId(null);
    setEditFormData(null);
  };

  // Hapus barang
  const hapusData = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/api/barang/${id}`);
      await mutate();
    } catch (error) {
      console.error("Gagal hapus data", error);
    }
  };
  const router = useRouter();


  return (
    <>
      <header className={styles.header}>
        <Image src="/img/logo.png" alt="logo" width={250} height={40} priority />
      </header>

      <nav className="mt-2.5 mx-5 flex md:justify-end sm:justify-start justify-center">
        <button
          onClick={() => router.push("/barang/add")}
          className="sm:bg-fuchsia-700 bg-red-700 py-2.5 px-5 rounded-full text-white"
        >
          Tambah Barang
        </button>
      </nav>

      <article className={`${styles.content} ${styles.scrollableTable}`}>
        {error ? (
          <div className="text-center">Gagal ambil data ❌</div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center w-[10%]">Aksi</TableHead>
                <TableHead className="text-center w-[10%]">Kode</TableHead>
                <TableHead className="text-center w-auto">Nama</TableHead>
                <TableHead className="text-center w-[15%]">Harga</TableHead>
                <TableHead className="text-center w-[15%]">Satuan</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">
                    Mohon Tunggu...
                  </TableCell>
                </TableRow>
              ) : data && Array.isArray(data.barang) && data.barang.length > 0 ? (
                data.barang.map((item: ModelBarang) => (
                  <TableRow key={item.id}>
                    {editId === item.id ? (
                      <>
                        <TableCell className="text-center">
                          {/* TOMBOL SAVE (langsung refresh) */}
                          <button
                            type="button"
                            className={styles.btn_save}
                            onClick={handleEditFormSubmit}
                          >
                            <Check size={18} color="#4CAF50" />
                          </button>

                          {/* CANCEL */}
                          <button
                            type="button"
                            className={styles.btn_cancel}
                            onClick={handleCancelClick}
                          >
                            <X size={18} color="#f44336" />
                          </button>
                        </TableCell>

                        <TableCell>
                          <input
                            type="text"
                            name="kode"
                            value={editFormData?.kode || ""}
                            onChange={handleEditFormChange}
                            required
                          />
                        </TableCell>

                        <TableCell>
                          <input
                            type="text"
                            name="nama"
                            value={editFormData?.nama || ""}
                            onChange={handleEditFormChange}
                            required
                          />
                        </TableCell>

                        <TableCell>
                          <input
                            type="text"
                            name="harga"
                            value={editFormData?.harga || 0}
                            onChange={handleEditFormChange}
                            min={0}
                            required
                          />
                        </TableCell>

                        <TableCell>
                          <select
                            name="satuan"
                            value={editFormData?.satuan || "Unit"}
                            onChange={handleEditFormChange}
                          >
                            <option value="Unit">Unit</option>
                            <option value="Pcs">Pcs</option>
                            <option value="Kg">Kg</option>
                          </select>
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell className="text-center">
                          {/* EDIT */}
                          <button
                            type="button"
                            className={styles.btn_edit}
                            onClick={() => handleEditClick(item)}
                          >
                            <Pencil size={15} color="#a51c31" />
                          </button>

                          {/* HAPUS */}
                          <AlertDialog>
                            <AlertDialogTrigger className={styles.btn_delete}>
                              <Trash2 size={15} color="#fff" />
                            </AlertDialogTrigger>

                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you serius?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  apa kamu serius mau hapus ini data barang {item.nama}?
                                </AlertDialogDescription>
                              </AlertDialogHeader>

                              <AlertDialogFooter>
                                <AlertDialogCancel>Jangan bro</AlertDialogCancel>
                                <AlertDialogAction onClick={() => hapusData(item.id)}>
                                  gass aja !
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>

                        <TableCell className="text-center">{item.kode}</TableCell>
                        <TableCell>{item.nama}</TableCell>
                        <TableCell className="text-left">
                          Rp {FormatRupiah(item.harga)}
                        </TableCell>
                        <TableCell className="text-center">{item.satuan}</TableCell>
                      </>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500 py-4">
                    Tidak ada data barang.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>

            <TableFooter>
              <TableRow>
                <TableCell colSpan={4}>Total Barang</TableCell>
                <TableCell className="text-right">
                  {data?.barang?.length ?? 0}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        )}
      </article>

      <footer className={styles.footer}>&copy; 2025 - IF 23 E</footer>
    </>
  );
}
