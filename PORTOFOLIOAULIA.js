import express from 'express';

const app = express();

/* AGAR CSS BISA TERBACA */
app.use(express.static('public'));

/* HALAMAN UTAMA */
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Portofolio Aulia</title>

        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

    <div class="bg"></div>

    <nav>
        <h2 class="logo">Aulia</h2>

        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
        </ul>
    </nav>

    <header>
        <div class="hero-text">

            <p class="hello">Hello, Saya</p>

            <h1>Aulia Julianti</h1>

            <h2>D4 Teknik Elektronika Industri</h2>

            <p class="desc">
                Saya adalah mahasiswi Politeknik Negeri Padang 
                yang memiliki minat pada bidang robotika, 
                sistem kendali, dan otomasi industri.
            </p>

            <div class="buttons">
                <a href="/about" class="btn">Tentang Saya</a>
            </div>

        </div>
    </header>

    <section class="card">
        <h2>Pengalaman</h2>

        <div class="skills">
            <div class="skill">UKM Robotik</div>
            <div class="skill">Infokom</div>
            <div class="skill">PLC</div>
            <div class="skill">Arduino</div>
        </div>
    </section>

    <footer>
        © 2026 Aulia Julianti
    </footer>

    </body>
    </html>
    `);
});

/* ABOUT API */
app.get('/about', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Tentang Saya',
        data: {
            nama: 'Aulia Julianti',
            ttl: 'Sei. Tangah, 19 Juli 2005',
            kampus: 'Politeknik Negeri Padang',
            prodi: 'D4 Teknik Elektronika Industri',
            organisasi: 'UKM-Robotik',
            jabatan: 'Koor Departemen Infokom'
        }
    });
});

/* SERVER */
app.listen(5000, () => {
    console.info('Aplikasi jalan di http://localhost:5000');
});