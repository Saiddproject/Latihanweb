/**
 * Fungsi untuk menampilkan modal bukti pembayaran.
 */
function openModal() {
    document.getElementById("buktiModal").style.display = "flex";
}

/**
 * Fungsi untuk menyembunyikan modal bukti pembayaran.
 */
function closeModal() {
        document.getElementById('buktiPembayaranModal').style.display = 'none';
    }

/**
 * Fungsi untuk mencetak detail bukti pembayaran dalam jendela baru.
 */
function printBukti() {
    const buktiDetail = document.querySelector('#buktiModal .bukti-detail');
    if (!buktiDetail) {
        alert('Data bukti pembayaran tidak ditemukan!');
        return;
    }

    // Membuka jendela cetak baru
    const printWindow = window.open('', '', 'width=800,height=600');
    
    // Gaya CSS khusus untuk tampilan cetak (agar hasil cetak rapi)
    const printStyles = `
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 20px;
                color: #000;
            }
            h2 {
                text-align: center;
                margin-bottom: 20px;
            }
            .bukti-detail p {
                margin: 8px 0;
                font-size: 16px;
            }
            .bukti-detail strong {
                width: 150px;
                display: inline-block;
            }
        </style>
    `;

    // Menulis konten ke jendela cetak
    printWindow.document.write(`
        <html>
        <head>
            <title>Bukti Pembayaran</title>
            ${printStyles}
        </head>
        <body>
            <h2>Bukti Pembayaran</h2>
            ${buktiDetail.innerHTML}
        </body>
        </html>
    `);

    printWindow.document.close();

    // Mencetak setelah konten dimuat
    printWindow.onload = function () {
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };
}

/**
 * Fungsi untuk menyaring daftar tagihan berdasarkan semester dan jenis tagihan.
 */
function filterTagihan() {
    const semester = document.getElementById('semesterSelect').value;
    const jenis = document.getElementById('jenisSelect').value;
    const tagihanCards = document.querySelectorAll('.tagihan-card');

    tagihanCards.forEach(card => {
        let isVisible = true;

        // Filter berdasarkan Semester
        if (semester && !card.classList.contains(`tagihan-${semester}`)) {
            isVisible = false;
        }

        // Filter berdasarkan Jenis Tagihan
        if (jenis && !card.classList.contains(`tagihan-${jenis}`)) {
            isVisible = false;
        }

        card.style.display = isVisible ? 'block' : 'none';
    });
}

// Fungsi untuk menutup modal
function closeModal() {
    document.getElementById("buktiModal").style.display = "none";
}

// Pasang event pada tombol "Kembali"
document.getElementById("btnKembali").onclick = function() {
    closeModal();
};