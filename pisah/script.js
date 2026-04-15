document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    // 1. Handling Submit Form
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Mengambil input
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            // Efek Loading Sederhana
            const btn = this.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Mengirim...";
            btn.disabled = true;

            // Simulasi Pengiriman (2 detik)
            setTimeout(() => {
                alert(`Halo ${name}, pesan Anda telah terkirim! Kami akan menghubungi kembali melalui email: ${email}`);
                btn.innerText = originalText;
                btn.disabled = false;
                contactForm.reset();
            }, 2000);
        });
    }

    // 2. Smooth Scroll untuk Link Navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70, // offset untuk tinggi navbar
                    behavior: 'smooth'
                });
            }
        });
    });
});