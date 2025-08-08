import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable'; // <-- PERUBAHAN 1: Impor secara langsung

const Reports = () => {
  const [stocks, setStocks] = useState([]);
  const [pending, setPending] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/stocks")
      .then((res) => res.json())
      .then((data) => {
        setStocks(data);
        setPending(false);
      })
      .catch((err) => {
        console.error("Error fetching stocks:", err);
        setPending(false);
      });
  }, []);

  const columns = [
    {
      name: "ID Stok",
      selector: (row) => row.id_stok,
      sortable: true,
    },
    {
      name: "ID Produk",
      selector: (row) => row.id_produk,
      sortable: true,
    },
    {
      name: "Jumlah",
      selector: (row) => row.jumlah_barang,
      sortable: true,
    },
    {
      name: "Tgl Update",
      selector: (row) => row.tgl_update,
      sortable: true,
    },
  ];

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(stocks);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan Stok");
    XLSX.writeFile(workbook, "Laporan_Stok.xlsx");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Laporan Stok Barang", 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);

    const tableColumn = columns.map((col) => col.name);
    const tableRows = stocks.map((stock) => [
      String(stock.id_stok || ''),
      String(stock.id_produk || ''),
      String(stock.jumlah_barang || ''),
      stock.tgl_update ? new Date(stock.tgl_update).toLocaleDateString("id-ID") : '',
    ]);

    // PERUBAHAN 2: Panggil autoTable sebagai fungsi
    autoTable(doc, {
      startY: 30,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 9 },
    });

    doc.save("Laporan_Stok.pdf");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📑 Laporan Stok</h1>
      <div className="flex space-x-4 mb-4">
        <button
          onClick={exportExcel}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Download Excel
        </button>
        <button
          onClick={exportPDF}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Download PDF
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <DataTable
          title="Daftar Laporan Stok Barang"
          columns={columns}
          data={stocks}
          progressPending={pending}
          pagination
          highlightOnHover
          responsive
          striped
          noDataComponent="Tidak ada data ditemukan"
        />
      </div>
    </div>
  );
};

export default Reports;