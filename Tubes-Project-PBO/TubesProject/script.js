// ====================== FIREBASE INIT ======================
const firebaseConfig = {
  apiKey: "AIzaSyDnzjeBUDO1O2h2DFdYia3bqTnSBQj2c0", // GANTI dengan milik Anda
  authDomain: "sistem-ekskul-saya.firebaseapp.com",
  projectId: "sistem-ekskul-saya",
  storageBucket: "sistem-ekskul-saya.firebasestorage.app",
  messagingSenderId: "71278301345",
  appId: "1:71278301345:web:7677b0262034243553a9e0"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();   // <-- INI YANG HILANG

// ====================== LOGIN CHECK ======================
if (localStorage.getItem("isLogin") !== "true") {
  window.location.href = "login.html";
}

// ====================== GLOBAL ======================
let editIndex = "", editLatihanIndex = "", editPrestasiIndex = "", editDisiplinIndex = "";

// ====================== ANGGOTA ======================
async function tambahAnggota() {
  const nis = document.getElementById("nis").value;
  const nama = document.getElementById("nama").value;
  const kelas = document.getElementById("kelas").value;
  const telepon = document.getElementById("telepon").value;
  const tahun = document.getElementById("tahun").value;
  const jenis = document.getElementById("jenis").value;
  if (!nis || !nama || !kelas || !telepon || !tahun) return alert("Lengkapi data!");
  const anggota = { nis, nama, kelas, telepon, tahun, jenis, bonus: jenis === "Inti" ? 100000 : 50000 };
  if (editIndex) {
    await db.collection("anggota").doc(editIndex).update(anggota);
    editIndex = "";
  } else {
    await db.collection("anggota").add(anggota);
  }
  resetForm();
  tampilkanAnggota();
}

async function tampilkanAnggota() {
  const snapshot = await db.collection("anggota").get();
  let html = "";
  snapshot.forEach(doc => {
    const a = doc.data();
    html += `<tr>
      <td>${a.nis}</td><td>${a.nama}</td><td>${a.kelas}</td>
      <td>${a.telepon}</td><td>${a.tahun}</td><td>${a.jenis}</td>
      <td>Rp ${a.bonus}</td>
      <td><button onclick='editAnggota("${doc.id}")'>Edit</button>
      <button onclick='hapusAnggota("${doc.id}")'>Hapus</button></td>
    </tr>`;
  });
  document.getElementById("dataAnggota").innerHTML = html;
  document.getElementById("totalAnggota").innerText = snapshot.size;
  updateLaporan();
  updateSelect();
}

async function editAnggota(id) {
  const doc = await db.collection("anggota").doc(id).get();
  const a = doc.data();
  document.getElementById("nis").value = a.nis;
  document.getElementById("nama").value = a.nama;
  document.getElementById("kelas").value = a.kelas;
  document.getElementById("telepon").value = a.telepon;
  document.getElementById("tahun").value = a.tahun;
  document.getElementById("jenis").value = a.jenis;
  editIndex = id;
}

async function hapusAnggota(id) {
  if (confirm("Yakin hapus?")) {
    await db.collection("anggota").doc(id).delete();
    tampilkanAnggota();
  }
}

function resetForm() {
  ["nis","nama","kelas","telepon","tahun"].forEach(id => document.getElementById(id).value = "");
}

// ====================== PRESTASI ======================
async function tambahPrestasi() {
  const nama = document.getElementById("anggotaPrestasi").value;
  const prestasi = document.getElementById("namaPrestasi").value;
  const tingkat = document.getElementById("tingkatPrestasi").value;
  const tahun = document.getElementById("tahunPrestasi").value;
  const keterangan = document.getElementById("keteranganPrestasi").value;
  if (!nama || !prestasi || !tahun) return alert("Lengkapi data prestasi!");
  const data = { nama, prestasi, tingkat, tahun, keterangan };
  if (editPrestasiIndex) {
    await db.collection("prestasi").doc(editPrestasiIndex).update(data);
    editPrestasiIndex = "";
  } else {
    await db.collection("prestasi").add(data);
  }
  tampilkanPrestasi();
  resetPrestasi();
}

async function tampilkanPrestasi() {
  const snapshot = await db.collection("prestasi").get();
  let html = "";
  snapshot.forEach(doc => {
    const p = doc.data();
    html += `<tr>
      <td>${p.nama}</td><td>${p.prestasi}</td><td>${p.tingkat}</td>
      <td>${p.tahun}</td><td>${p.keterangan}</td>
      <td><button onclick='editPrestasi("${doc.id}")'>Edit</button>
      <button onclick='hapusPrestasi("${doc.id}")'>Hapus</button></td>
    </tr>`;
  });
  document.getElementById("dataPrestasi").innerHTML = html;
  document.getElementById("totalPrestasi").innerText = snapshot.size;
  updateLaporan();
}

async function editPrestasi(id) {
  const doc = await db.collection("prestasi").doc(id).get();
  const p = doc.data();
  document.getElementById("anggotaPrestasi").value = p.nama;
  document.getElementById("namaPrestasi").value = p.prestasi;
  document.getElementById("tingkatPrestasi").value = p.tingkat;
  document.getElementById("tahunPrestasi").value = p.tahun;
  document.getElementById("keteranganPrestasi").value = p.keterangan;
  editPrestasiIndex = id;
}

async function hapusPrestasi(id) {
  if (confirm("Yakin hapus prestasi?")) {
    await db.collection("prestasi").doc(id).delete();
    tampilkanPrestasi();
  }
}

function resetPrestasi() {
  document.getElementById("namaPrestasi").value = "";
  document.getElementById("tahunPrestasi").value = "";
  document.getElementById("keteranganPrestasi").value = "";
}

// ====================== DISIPLIN ======================
async function tambahDisiplin() {
  const nama = document.getElementById("anggotaDisiplin").value;
  const pelanggaran = document.getElementById("pelanggaran").value;
  const poin = document.getElementById("poinPelanggaran").value;
  const catatan = document.getElementById("catatanDisiplin").value;
  if (!nama || !pelanggaran || !poin) return alert("Lengkapi data disiplin!");
  const data = { nama, pelanggaran, poin, catatan };
  if (editDisiplinIndex) {
    await db.collection("disiplin").doc(editDisiplinIndex).update(data);
    editDisiplinIndex = "";
  } else {
    await db.collection("disiplin").add(data);
  }
  tampilkanDisiplin();
  resetDisiplin();
}

async function tampilkanDisiplin() {
  const snapshot = await db.collection("disiplin").get();
  let html = "";
  snapshot.forEach(doc => {
    const d = doc.data();
    html += `<tr>
      <td>${d.nama}</td><td>${d.pelanggaran}</td><td>${d.poin}</td>
      <td>${d.catatan}</td>
      <td><button onclick='editDisiplin("${doc.id}")'>Edit</button>
      <button onclick='hapusDisiplin("${doc.id}")'>Hapus</button></td>
    </tr>`;
  });
  document.getElementById("dataDisiplin").innerHTML = html;
  document.getElementById("totalDisiplin").innerText = snapshot.size;
  updateLaporan();
}

async function editDisiplin(id) {
  const doc = await db.collection("disiplin").doc(id).get();
  const d = doc.data();
  document.getElementById("anggotaDisiplin").value = d.nama;
  document.getElementById("pelanggaran").value = d.pelanggaran;
  document.getElementById("poinPelanggaran").value = d.poin;
  document.getElementById("catatanDisiplin").value = d.catatan;
  editDisiplinIndex = id;
}

async function hapusDisiplin(id) {
  if (confirm("Yakin hapus disiplin?")) {
    await db.collection("disiplin").doc(id).delete();
    tampilkanDisiplin();
  }
}

function resetDisiplin() {
  document.getElementById("pelanggaran").value = "";
  document.getElementById("poinPelanggaran").value = "";
  document.getElementById("catatanDisiplin").value = "";
}

// ====================== FUNGSI PENDUKUNG ======================
async function updateSelect() {
  const snapshot = await db.collection("anggota").get();
  let options = '<option value="">Pilih Anggota</option>';
  snapshot.forEach(doc => {
    const nama = doc.data().nama;
    options += `<option value="${nama}">${nama}</option>`;
  });
  ["anggotaLatihan", "anggotaManajemen", "anggotaPrestasi", "anggotaDisiplin"].forEach(id => {
    if (document.getElementById(id)) document.getElementById(id).innerHTML = options;
  });
}

async function updateLaporan() {
  const anggota = (await db.collection("anggota").get()).size;
  const prestasi = (await db.collection("prestasi").get()).size;
  const disiplin = (await db.collection("disiplin").get()).size;
  document.getElementById("laporanAnggota").innerText = anggota;
  document.getElementById("laporanPrestasi").innerText = prestasi;
  document.getElementById("laporanDisiplin").innerText = disiplin;
}

function logout() {
  localStorage.removeItem("isLogin");
  window.location.href = "login.html";
}

window.onload = () => {
  tampilkanAnggota();
  tampilkanPrestasi();
  tampilkanDisiplin();
  updateSelect();
};