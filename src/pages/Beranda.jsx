// === IMPORT WAJIB ===
import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import bootstrap from "bootstrap/dist/js/bootstrap.bundle.min.js";

// Components
import SiswaModal from "../components/SiswaModal";
import SiswaTable from "../components/SiswaTable";

export default function Beranda() {
  // State untuk Data dan Loading
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [idEdit, setIdEdit] = useState(null); 
  const [kodeSiswa, setKodeSiswa] = useState("");
  const [namaSiswa, setNamaSiswa] = useState("");
  const [alamatSiswa, setAlamatSiswa] = useState("");
  const [tanggalSiswa, setTanggalSiswa] = useState(""); 
  const [jurusanSiswa, setJurusanSiswa] = useState(""); 
  const [search, setSearch] = useState("");
  const API_URL = "http://localhost:5000/api/students";
  const MODAL_ID = "modalSiswa";
  const minDate = "1990-01-01";
  const maxDate = "2010-12-31";

  // Reset Form
  const resetForm = () => {
    setIdEdit(null);
    setKodeSiswa("");
    setNamaSiswa("");
    setAlamatSiswa("");
    setTanggalSiswa("");
    setJurusanSiswa("");
  };

  // Fungsi Buka Modal
  const openModal = () => {
    const modalEl = document.getElementById(MODAL_ID);
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  };

  // Fungsi Tutup Modal
  const closeModal = () => {
    const modalEl = document.getElementById(MODAL_ID);
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();
    resetForm();
  };

  // Format Tanggal
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const datePart = dateString.substring(0, 10);
    return new Date(datePart).toLocaleDateString("id-ID");
  };

  // --- READ ---
  const fetchData = () => {
    axios
      .get(API_URL)
      .then((res) => setStudents(res.data))
      .catch((err) => console.error("Gagal Fetch:", err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- CREATE & UPDATE ---
  const handleSubmit = (e) => {
    e.preventDefault();

    const dataPayload = {
      nama_siswa: namaSiswa,
      alamat_siswa: alamatSiswa,
      tanggal_siswa: tanggalSiswa,
      jurusan_siswa: jurusanSiswa,
    };

    const method = idEdit ? axios.put : axios.post;
    const url = idEdit ? `${API_URL}/${idEdit}` : API_URL;

    method(url, dataPayload)
      .then((response) => {
        alert(response.data.msg);
        fetchData();
        closeModal();
      })
      .catch((error) => {
        alert(`Gagal: ${error.response?.data?.msg || error.message}`);
      });
  };

  // Edt
  const handleEdit = (item) => {
    setIdEdit(item.kode_siswa);
    const tglLahir = item.tanggal_siswa
      ? item.tanggal_siswa.substring(0, 10)
      : "";

    setKodeSiswa(item.kode_siswa);
    setNamaSiswa(item.nama_siswa);
    setAlamatSiswa(item.alamat_siswa);
    setTanggalSiswa(tglLahir);
    setJurusanSiswa(item.jurusan_siswa);
    openModal();
  };

  // --- DELETE ---
  const handleDelete = (id) => {
    if (!window.confirm("Yakin hapus data?")) return;
    axios
      .delete(`${API_URL}/${id}`)
      .then(() => {
        alert("Berhasil dihapus!");
        fetchData();
      })
      .catch((error) => {
        alert(`Gagal: ${error.response?.data?.msg || error.message}`);
      });
  };

  // Filter
  const filteredStudents = students.filter(
    (item) =>
      item.nama_siswa.toLowerCase().includes(search.toLowerCase()) ||
      item.jurusan_siswa.toLowerCase().includes(search.toLowerCase()) ||
      item.kode_siswa.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-4">
      <h1 className="text-center">Data Siswa</h1>

      {/* === SEARCH BAR === */}
      <div className="row mb-4">
        <div className="col-md-10">
          <input
            type="text"
            className="form-control"
            placeholder="Cari kode, nama, atau jurusan siswa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <button
            className="btn btn-primary"
            onClick={() => {
              resetForm();
              openModal();
            }}
          >
            Tambah Siswa
          </button>
        </div>
      </div>

      {/* === TABEL DATA === */}
      <SiswaTable
        filteredStudents={filteredStudents}
        formatDate={formatDate}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* === MODAL === */}
      <SiswaModal
        modalId={MODAL_ID}
        idEdit={idEdit}
        kodeSiswa={kodeSiswa}
        namaSiswa={namaSiswa}
        setNamaSiswa={setNamaSiswa}
        alamatSiswa={alamatSiswa}
        setAlamatSiswa={setAlamatSiswa}
        tanggalSiswa={tanggalSiswa}
        setTanggalSiswa={setTanggalSiswa}
        jurusanSiswa={jurusanSiswa}
        setJurusanSiswa={setJurusanSiswa}
        minDate={minDate}
        maxDate={maxDate}
        handleSubmit={handleSubmit}
        closeModal={closeModal}
      />
    </div>
  );
}