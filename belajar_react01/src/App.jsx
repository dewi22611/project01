import { useState } from "react";
import "./App.css";

function Header() {
  return (
    <div className="title">
      <h1>Inventaris Sanggar Satria Cadhibika</h1>
    </div>
  );
}

// COMPONENT + PROPS
function Barang({ nama, jumlah, kondisi }) {
  return (
    <div className="card">
      <h2>{nama}</h2>
      <p>
        <strong>Jumlah:</strong> {jumlah}
      </p>
      <p>
        <strong>Kondisi:</strong> {kondisi}
      </p>
    </div>
  );
}

export default function App() {
  const [showForm, setShowForm] = useState(false);

  // DATA ARRAY
  const [inventaris, setInventaris] = useState([
    { nama: "Tenda Guardian 8P", jumlah: 2, kondisi: "Baik" },
    { nama: "Tenda Cina", jumlah: 3, kondisi: "Baik" },
    { nama: "Tenda Guardian Keong Merah", jumlah: 1, kondisi: "Cukup" },
    { nama: "Tongkat Pramuka", jumlah: 20, kondisi: "Baik" },
    { nama: "Tenda Pleton", jumlah: 1, kondisi: "Baik" },
  ]);

  // STATE FORM
  const [formData, setFormData] = useState({
    nama: "",
    jumlah: "",
    kondisi: "",
  });

  // AMBIL DATA DARI FORM
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setInventaris([...inventaris, formData]);
    setFormData({ nama: "", jumlah: "", kondisi: "" });
    setShowForm(false);
  };

  return (
    <>
      <Header />

      <div className="action-bar">
        <button className="btn btn-add" onClick={() => setShowForm(true)}>
          Tambah Barang
        </button>
      </div>

      {/* TAMPILKAN DATA ARRAY */}
      <div className="card-container">
        {inventaris.map((item, index) => (
          <Barang
            key={index}
            nama={item.nama}
            jumlah={item.jumlah}
            kondisi={item.kondisi}
          />
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Form Tambah Inventaris</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="nama"
                placeholder="Nama Barang"
                value={formData.nama}
                onChange={handleChange}
              />
              <input
                type="number"
                name="jumlah"
                placeholder="Jumlah"
                value={formData.jumlah}
                onChange={handleChange}
              />
              <select
                name="kondisi"
                value={formData.kondisi}
                onChange={handleChange}
              >
                <option value="">--Pilih Kondisi--</option>
                <option value="Baik">Baik</option>
                <option value="Cukup">Cukup</option>
                <option value="Rusak">Rusak</option>
              </select>

              <div className="modal-actions">
                <button type="submit" className="btn btn-add">
                  Simpan
                </button>
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
