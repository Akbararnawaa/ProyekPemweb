// efek klik pada aside
const asides = document.querySelectorAll("aside");

asides.forEach(aside => {
    aside.addEventListener("click", () => {
        aside.classList.add("selected");
        setTimeout(() => {
            aside.classList.remove("selected");
        }, 300);
    });
});

//Modal popup untuk tombol "Pilih" menggunakan Bootstrap modal
const selectButtons = document.querySelectorAll('.btn-primary');
selectButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productName = button.previousElementSibling.textContent;
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Konfirmasi Pilihan</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Anda memilih: <strong>${productName}</strong></p>
                        <p>Fitur pemesanan akan segera hadir!</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    });
});

//Tooltip untuk card
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    const title = card.querySelector('.card-title').textContent;
    card.setAttribute('data-bs-toggle', 'tooltip');
    card.setAttribute('data-bs-placement', 'top');
    card.setAttribute('title', `Klik untuk melihat detail ${title}`);
    card.style.cursor = 'pointer';
});

//Inisialisasi tooltip Bootstrap
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

//Hover effect tambahan untuk card
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

//Toggle navbar untuk mobile view
const navbarToggler = document.querySelector('.navbar-toggler');
if (navbarToggler) {
    navbarToggler.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        navbarCollapse.classList.toggle('show');
    });
}
