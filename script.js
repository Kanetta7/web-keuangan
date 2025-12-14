if (localStorage.getItem("isLogin") !== "true") {
  window.location.href = "login.html";
}

const loginUser = localStorage.getItem("loginUser");
const storageKey = "transaksi_" + loginUser;

let transaksi = JSON.parse(localStorage.getItem(storageKey)) || [];
let editId = null;

function tampilkanData() {
  const tbody = document.getElementById("dataTransaksi");
  tbody.innerHTML = "";

  transaksi.forEach((item, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${item.tanggal}</td>
        <td>${item.jenis}</td>
        <td>Rp ${formatRupiah(item.jumlah)}</td>
        <td>${item.keterangan}</td>
        <td>
          <button onclick="editData(${index})">Edit</button>
          <button onclick="hapusData(${index})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

document.getElementById("formTransaksi").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    tanggal: tanggal.value,
    jenis: jenis.value,
    jumlah: Number(jumlah.value), 
    keterangan: keterangan.value
  };

  if (editId === null) {
    transaksi.push(data);
  } else {
    transaksi[editId] = data;
    editId = null;
  }

  simpanData();
  this.reset();
  tampilkanData();
});

function editData(index) {
  const data = transaksi[index];
  tanggal.value = data.tanggal;
  jenis.value = data.jenis;
  jumlah.value = data.jumlah;
  keterangan.value = data.keterangan;
  editId = index;
}

function hapusData(index) {
  transaksi.splice(index, 1);
  simpanData();
  tampilkanData();
}

function simpanData() {
  localStorage.setItem(storageKey, JSON.stringify(transaksi));
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID").format(angka);
}

function logout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("loginUser");
  window.location.href = "login.html";
}

function hitungSaldo() {
  let saldo = 0;

  transaksi.forEach(item => {
    if (item.jenis === "Pemasukan") {
      saldo += item.jumlah;
    } else if (item.jenis === "Pengeluaran") {
      saldo -= item.jumlah;
    }
  });

  document.getElementById("saldo").innerText =
    "Saldo : Rp " + formatRupiah(saldo);
}

hitungSaldo();
tampilkanData();
