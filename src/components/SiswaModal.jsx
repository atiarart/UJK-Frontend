import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Komponen modal menerima state & setter dari parent (Beranda)
export default function SiswaModal({
  modalId,
  idEdit,
  kodeSiswa,
  namaSiswa,
  setNamaSiswa,
  alamatSiswa,
  setAlamatSiswa,
  tanggalSiswa,
  setTanggalSiswa,
  jurusanSiswa,
  setJurusanSiswa,
  minDate,
  maxDate,
  handleSubmit,
  closeModal,
}) {
  return (
    <div className="modal fade" id={modalId} tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">
                {idEdit ? "Edit Data Siswa" : "Tambah Data Siswa"}
              </h5>
              <button type="button" className="btn-close" onClick={closeModal} />
            </div>

            <div className="modal-body">
              {idEdit && (
                <div className="form-floating mb-2">
                  <input
                    className="form-control"
                    placeholder="Kode Siswa"
                    value={kodeSiswa}
                    disabled
                  />
                  <label>Kode Siswa</label>
                </div>
              )}

              {/* Nama Siswa */}
              <div className="form-floating mb-2">
                <input
                  className="form-control"
                  placeholder="Nama Siswa"
                  value={namaSiswa}
                  onChange={(e) => setNamaSiswa(e.target.value)}
                  required
                />
                <label>Nama Siswa</label>
              </div>

              {/* Alamat Siswa */}
              <div className="form-floating mb-2">
                <textarea
                  style={{ height: "100px" }}
                  className="form-control"
                  placeholder="Alamat Siswa"
                  value={alamatSiswa}
                  onChange={(e) => setAlamatSiswa(e.target.value)}
                  required
                />
                <label>Alamat Siswa</label>
              </div>

              {/* Tanggal Siswa */}
              <div className="form-floating mb-2">
                <input
                  type="date"
                  className="form-control"
                  placeholder="Tanggal Lahir"
                  value={tanggalSiswa}
                  onChange={(e) => setTanggalSiswa(e.target.value)}
                  required
                  min={minDate}
                  max={maxDate}
                />
                <label>Tanggal Lahir</label>
              </div>

              {/* Jurusan Siswa */}
              <div className="form-floating mb-2">
                <input
                  className="form-control"
                  placeholder="Jurusan Siswa"
                  value={jurusanSiswa}
                  onChange={(e) => setJurusanSiswa(e.target.value)}
                  required
                />
                <label>Jurusan Siswa</label>
              </div>
            </div>

            <div className="modal-footer">
              <button type="submit" className="btn btn-primary">
                {idEdit ? "Simpan Perubahan" : "Tambah Data"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}