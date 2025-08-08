import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import axios from 'axios';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [namaKategori, setNamaKategori] = useState('');
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/categories');
      setCategories(res.data);
      setFilteredCategories(res.data);
    } catch (error) {
      console.error('Gagal fetch kategori:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSave = async () => {
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/categories/${editId}`, {
          nama_kategori: namaKategori,
        });
      } else {
        await axios.post('http://localhost:5000/api/categories', {
          nama_kategori: namaKategori,
        });
      }
      setShowModal(false);
      setEditId(null);
      setNamaKategori('');
      fetchCategories();
    } catch (err) {
      console.error('Gagal menyimpan kategori:', err);
    }
  };

  const handleEdit = (row) => {
    setEditId(row.id_kategori);
    setNamaKategori(row.nama_kategori);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus kategori ini?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error('Gagal hapus kategori:', err);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = categories.filter((cat) =>
      cat.nama_kategori.toLowerCase().includes(value)
    );
    setFilteredCategories(filtered);
  };

  const columns = [
    { name: 'Nama Kategori', selector: row => row.nama_kategori, sortable: true },
    {
      name: 'Aksi',
      cell: row => (
        <div className="space-x-2">
          <button onClick={() => handleEdit(row)} className="px-2 py-1 bg-yellow-400 rounded">Edit</button>
          <button onClick={() => handleDelete(row.id_kategori)} className="px-2 py-1 bg-red-500 text-white rounded">Hapus</button>
        </div>
      )
    }
  ];

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Manajemen Kategori</h2>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-500 text-white rounded">+ Tambah</button>
      </div>

      <div className="mb-3">
        <input
          type="text"
          placeholder="Cari kategori..."
          className="border p-2 rounded w-1/3"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredCategories}
        pagination
        paginationPerPage={20}
        paginationRowsPerPageOptions={[10, 20, 50, 100]}
        highlightOnHover
        fixedHeader
        fixedHeaderScrollHeight="600px"
        responsive
        striped
        noDataComponent="Tidak ada data ditemukan"
        persistTableHead
      />

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-10">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-lg font-bold mb-4">{editId ? 'Edit Kategori' : 'Tambah Kategori'}</h3>
            <input
              type="text"
              className="w-full border p-2 mb-4"
              placeholder="Nama kategori"
              value={namaKategori}
              onChange={(e) => setNamaKategori(e.target.value)}
            />
            <div className="flex justify-end space-x-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded">Batal</button>
              <button onClick={handleSave} className="px-4 py-2 bg-green-500 text-white rounded">
                {editId ? 'Update' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
