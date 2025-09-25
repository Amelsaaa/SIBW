const express = require('express'); //Mengimpor modul express
const app = express(); //Membuat aplikasi express
const port = 3000; //Menentukan port untuk server

//Menambahkan rute dasar (root)
app.get('/', (req,res) => {
    res.send('Selamat datang...'); //Mengirim respons teks
});

//Rute untuk permintaan GET ke /home
app.get('/home', (req,res) => {
    res.send('Halaman Beranda (Home)..');
});

app.get('/profil', (req,res) => {
    res.send('Halaman Profil..');
});

app.get('/user/snack', (req,res) => {
    res.send('Halaman Produk Snack..');
});

app.get('/user/drink', (req,res) => {
    res.send('Halaman Soft Drink..');
});

app.get('/user/snack/:Id', (req,res) => {
    const Id = req.params.Id;
    res.send(`Halaman Produk Snack.. ${Id}`);
});

app.get('/user/drink/:Id', (req,res) => {
    const Id = req.params.Id;
    res.send(`Halaman Produk Soft Drink.. ${Id}`);
});

//Memulai server untuk mendengarkan permintaan di port yang di tentukan
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});