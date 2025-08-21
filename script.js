document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    registerForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Mencegah pengiriman form default

        let isValid = true;

        // Reset pesan error
        usernameError.textContent = '';
        passwordError.textContent = '';
        confirmPasswordError.textContent = '';

        // Validasi Nama Pengguna
        if (usernameInput.value.trim().length < 3) {
            usernameError.textContent = 'Nama pengguna minimal 3 karakter.';
            isValid = false;
        } else if (usernameInput.value.trim().includes(' ')) {
            usernameError.textContent = 'Nama pengguna tidak boleh mengandung spasi.';
            isValid = false;
        }

        // Validasi Kata Sandi
        if (passwordInput.value.length < 6) {
            passwordError.textContent = 'Kata sandi minimal 6 karakter.';
            isValid = false;
        }

        // Validasi Konfirmasi Kata Sandi
        if (passwordInput.value !== confirmPasswordInput.value) {
            confirmPasswordError.textContent = 'Konfirmasi kata sandi tidak cocok.';
            isValid = false;
        }

        if (isValid) {
            // Jika semua validasi sukses, Anda bisa melanjutkan proses pendaftaran
            // Di sini Anda akan mengirim data ke server (misalnya dengan Fetch API atau XMLHttpRequest)
            console.log('Formulir valid! Mengirim data...');
            alert('Pendaftaran Berhasil! (Ini hanya simulasi)');

            // Contoh pengiriman data (Anda perlu implementasi server-side)
            // fetch('/api/register', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         username: usernameInput.value,
            //         password: passwordInput.value
            //     })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     if (data.success) {
            //         alert('Pendaftaran berhasil!');
            //         window.location.href = 'link-ke-halaman-dashboard.html';
            //     } else {
            //         alert('Pendaftaran gagal: ' + data.message);
            //     }
            // })
            // .catch(error => {
            //     console.error('Error:', error);
            //     alert('Terjadi kesalahan saat pendaftaran.');
            // });
        }
    });

    // Event listener untuk tombol Google (hanya log di konsol)
    const googleSignInButton = document.querySelector('.btn-google');
    googleSignInButton.addEventListener('click', () => {
        alert('Fitur "Daftar dengan Google" akan segera diimplementasikan!');
        console.log('Mengarahkan ke otentikasi Google...');
        // Di sini Anda akan menginisiasi alur otentikasi Google OAuth
        // Perlu integrasi dengan Google API Client Library
    });
});