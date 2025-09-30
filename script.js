// Custom Alert Function
function customAlert(message, callback) {
  const overlay = document.createElement('div');
  overlay.className = 'custom-alert-overlay';
  
  overlay.innerHTML = `
    <div class="custom-alert-box">
      <p>${message}</p>
      <button onclick="closeAlert(this)">OK</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  // Close function
  window.closeAlert = function(button) {
    button.closest('.custom-alert-overlay').remove();
    if (callback) callback();
  };
}

// Show alerts in sequence
function showAlerts() {
  const messages = [
    "Halo Selamat Datang di informasi panduan",
    "Berikut ini sedikit penjelasan mengenai fungsi dari tombol yang ditampilkan pada halaman utama",
    "1. Tombol Klik Here Jika di klik akan menampilkan halaman yang berisikan penjelasan mengenai fungsi dari setiap tombol yang muncul",
    "2. Tombol Materi jika di klik akan menampilkan materi pelajaran Bahasa Indonesia tentang Teks Prosedur",
    "3. Tombol Challange jika di klik akan menampilkan halaman yang berisi video animasi dan perintah soal untuk menguji pemahaman siswa",
    "4. Tombol Evaluasi jika di klik akan menampilkan halaman yang berisi soal-soal tentang Materi Teks Prosedur"
  ];
  
  let index = 0;
  
  function showNext() {
    if (index < messages.length) {
      customAlert(messages[index], showNext);
      index++;
    }
  }
  
  showNext();
}

// Start showing alerts when page loads
window.addEventListener('load', showAlerts);