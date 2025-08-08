import React, { useEffect, useState } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";
import Modal from "react-modal";

Modal.setAppElement("#root");

const smallModalStyle = {
  content: {
    width: '350px',
    height: 'auto',
    margin: 'auto',
    borderRadius: '12px',
    padding: '24px',
  },
};

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [stockModalOpen, setStockModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    id_kategori: "",
    nama_produk: "",
    kode_produk: "",
    jumlah_barang: "",
    foto_produk: null,
  });
  const [newStock, setNewStock] = useState(0);
  const [stockLoading, setStockLoading] = useState(false);

  // State untuk search keyword
  const [searchTerm, setSearchTerm] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Gagal mengambil data produk:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
    } catch (error) {
      console.error("Gagal mengambil data kategori:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Filter products berdasar searchTerm (case insensitive)
  const filteredProducts = products.filter((product) =>
    product.nama_produk.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.kode_produk.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.nama_kategori && product.nama_kategori.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const openModal = () => {
    setFormData({
      id_kategori: "",
      nama_produk: "",
      kode_produk: "",
      jumlah_barang: "",
      foto_produk: null,
    });
    setModalIsOpen(true);
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);
    setFormData({
      id_kategori: product.id_kategori,
      nama_produk: product.nama_produk,
      kode_produk: product.kode_produk,
      jumlah_barang: product.jumlah_barang || "",
      foto_produk: null, // reset file input on edit modal open
    });
    setEditModalOpen(true);
  };

  const openStockModal = (product) => {
  setSelectedProduct(product);
  // Jika jumlah_barang 0, kasih string kosong agar input kosong, bukan 0
  setNewStock(product.jumlah_barang > 0 ? Number(product.jumlah_barang) : "");
  setStockModalOpen(true);
};


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (let key in formData) {
      if (formData[key] !== null && formData[key] !== "") {
        data.append(key, formData[key]);
      }
    }
    try {
      await axios.post("http://localhost:5000/api/products", data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      fetchProducts();
      setModalIsOpen(false);
    } catch (err) {
      alert("Gagal tambah produk");
      console.error(err);
    }
  };

  const handleEditSubmit = async (e) => {
  e.preventDefault();
  await axios.put(
    `http://localhost:5000/api/products/${selectedProduct.id_produk}`,
    {
      id_kategori: formData.id_kategori,
      nama_produk: formData.nama_produk,
      kode_produk: formData.kode_produk,
    }
  );
  fetchProducts();
  setEditModalOpen(false);
};


  const handleStockSubmit = async (e) => {
    e.preventDefault();

    if (isNaN(newStock) || newStock < 0) {
      return alert("Jumlah stok harus berupa angka 0 atau lebih.");
    }

    setStockLoading(true);
    try {
      await axios.put(
        `http://localhost:5000/api/products/${selectedProduct.id_produk}/update-stock`,
        { jumlah_barang: newStock },
        { headers: { 'Content-Type': 'application/json' } }
      );
      await fetchProducts();
      setStockModalOpen(false);
      setNewStock(0);
    } catch (err) {
      alert("Gagal update stok. Pastikan backend berjalan dan endpoint benar.");
      console.error(err);
    }
    setStockLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert("Gagal menghapus produk");
      console.error(err);
    }
  };

  const columns = [
    { name: "Nama Produk", selector: (row) => row.nama_produk, sortable: true },
    { name: "Kode", selector: (row) => row.kode_produk, sortable: true },
    { name: "Kategori", selector: (row) => row.nama_kategori, sortable: true },
    { name: "Jumlah", selector: (row) => row.jumlah_barang, sortable: true },
    {
      name: "Foto",
      cell: (row) => (
        <img
          src={`http://localhost:5000/images/${row.foto_produk}`}
          alt="produk"
          width="50"
        />
      ),
    },
    {
      name: "Aksi",
      cell: (row) => (
        <>
          <button onClick={() => openEditModal(row)} className="bg-yellow-500 text-white px-2 py-1 rounded mr-1">
            Edit
          </button>
          <button onClick={() => handleDelete(row.id_produk)} className="bg-red-500 text-white px-2 py-1 rounded mr-1">
            Hapus
          </button>
          <button onClick={() => openStockModal(row)} className="bg-blue-500 text-white px-2 py-1 rounded">
            Update Stok
          </button>
        </>
      ),
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Manajemen Produk</h1>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded mb-4"
        onClick={openModal}
      >
        Tambah Produk
      </button>

      {/* Input Search */}
      <input
        type="text"
        placeholder="Cari produk berdasarkan nama, kode, atau kategori..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-4 w-full border px-3 py-2 rounded"
      />

      {/* DataTable dengan data hasil filter */}
      <DataTable columns={columns} data={filteredProducts} pagination highlightOnHover />

      {/* Modal Tambah Produk */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        style={smallModalStyle}
      >
        <h2 className="text-lg font-bold mb-4">Tambah Produk</h2>
        <form onSubmit={handleSubmit} className="space-y-2">
          <select
            name="id_kategori"
            value={formData.id_kategori}
            onChange={handleChange}
            required
            className="w-full border px-2 py-1"
          >
            <option value="">Pilih Kategori</option>
            {categories.map((cat) => (
              <option key={cat.id_kategori} value={cat.id_kategori}>
                {cat.nama_kategori}
              </option>
            ))}
          </select>
          <input
            type="text"
            name="nama_produk"
            placeholder="Nama Produk"
            value={formData.nama_produk}
            onChange={handleChange}
            required
            className="w-full border px-2 py-1"
          />
          <input
            type="text"
            name="kode_produk"
            placeholder="Kode Produk"
            value={formData.kode_produk}
            onChange={handleChange}
            required
            className="w-full border px-2 py-1"
          />
          <input
            type="number"
            name="jumlah_barang"
            placeholder="Jumlah"
            value={formData.jumlah_barang}
            onChange={handleChange}
            required
            className="w-full border px-2 py-1"
          />
          <input
            type="file"
            name="foto_produk"
            accept="image/*"
            onChange={handleChange}
            required
            className="w-full"
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-1 rounded w-full"
          >
            Simpan
          </button>
        </form>
      </Modal>

      {/* Modal Edit Produk */}
<Modal isOpen={editModalOpen} onRequestClose={() => setEditModalOpen(false)} style={smallModalStyle}>
  <h2 className="text-lg font-bold mb-4">Edit Produk</h2>
  <form onSubmit={handleEditSubmit} className="space-y-2">
    <select
      name="id_kategori"
      value={formData.id_kategori}
      onChange={handleChange}
      required
      className="w-full border px-2 py-1"
    >
      <option value="">Pilih Kategori</option>
      {categories.map((cat) => (
        <option key={cat.id_kategori} value={cat.id_kategori}>
          {cat.nama_kategori}
        </option>
      ))}
    </select>
    <input
      type="text"
      name="nama_produk"
      placeholder="Nama Produk"
      value={formData.nama_produk}
      onChange={handleChange}
      required
      className="w-full border px-2 py-1"
    />
    <input
      type="text"
      name="kode_produk"
      placeholder="Kode Produk"
      value={formData.kode_produk}
      onChange={handleChange}
      required
      className="w-full border px-2 py-1"
    />
    {/* Jumlah dan file upload dihilangkan */}
    <button
      type="submit"
      className="bg-yellow-500 text-white px-4 py-1 rounded w-full"
    >
      Update
    </button>
  </form>
</Modal>


      {/* Modal Update Stok */}
      <Modal
        isOpen={stockModalOpen}
        onRequestClose={() => setStockModalOpen(false)}
        style={smallModalStyle}
      >
        <h2 className="text-lg font-bold mb-4">Update Jumlah Barang</h2>
        <form onSubmit={handleStockSubmit} className="space-y-2">
          <input
            type="number"
            min="0"
            value={newStock}
            onChange={(e) => setNewStock(Number(e.target.value))}
            className="w-full border px-2 py-1"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-1 rounded w-full"
            disabled={stockLoading}
          >
            {stockLoading ? "Updating..." : "Update Stok"}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default ProductPage;
