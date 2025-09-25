const express = require('express'); //Mengimpor modul express
const app = express(); //Membuat aplikasi express
const port = 3000; //Menentukan port untuk server

//Menambahkan rute dasar (root)

app.use((req, res, next) => {
    console.log('Time:', Date.now()); //Middleware sebagai pencegat saat user mau masuk ke aplikasi, dia harus login dulu
    next();
});

app.get('/', (req,res) => {
    res.send('Ini adalah halaman pembuka!'); //Mengirim respons teks
    res.send('Middleware sedang berjalan'); //Mengirim respons teks
});

//Rute untuk permintaan GET ke /home
app.get('/home', (req,res) => {
    res.send('Ini adalah halaman home');
});

app.get('/api/users', (req,res) => {
    res.send('Ini adalah halaman user!');
});

app.get('/api/users/:userId', (req,res) => {
    const userId = req.params.userId;
    res.send(`Detail untuk pengguna ID: ${userId}`);
});

//Memulai server untuk mendengarkan permintaan di port yang di tentukan
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});