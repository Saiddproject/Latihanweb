// Fungsi untuk membuka modal
function openModal(imgElement) {
    const modal = document.getElementById("myModal");
    const modalImg = document.getElementById("modalImg");
    const caption = document.getElementById("caption");

    modal.style.display = "block";
    modalImg.src = imgElement.src;
    caption.innerHTML = imgElement.alt;
}

// Tutup modal jika klik tombol X
function closeModal() {
    document.getElementById("myModal").style.display = "none";
}

// Tutup modal jika klik area luar gambar
window.addEventListener("click", function(e) {
    const modal = document.getElementById("myModal");
    if (e.target === modal) {
        closeModal();
    }
});


