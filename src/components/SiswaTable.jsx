import React from "react";

export default function SiswaTable({ filteredStudents, formatDate, onEdit, onDelete }) {
  return (
    <table className="table table-striped table-bordered mt-3">
      <thead>
        <tr>
          <th>Kode Siswa</th>
          <th>Nama Siswa</th>
          <th>Alamat</th>
          <th>Tanggal Lahir</th>
          <th>Jurusan</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {filteredStudents.map((item) => (
          <tr key={item.kode_siswa}>
            <td>{item.kode_siswa}</td>
            <td>{item.nama_siswa}</td>
            <td>{item.alamat_siswa}</td>
            <td>{formatDate(item.tanggal_siswa)}</td>
            <td>{item.jurusan_siswa}</td>
            <td>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => onEdit(item)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(item.kode_siswa)}
              >
                Hapus
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}