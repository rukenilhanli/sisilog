const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let mesajlar = [];

app.get('/api/mesajlar', (req, res) => {
    res.json(mesajlar);
});

app.post('/api/mesaj-ekle', (req, res) => {
    const { icerik, yazar } = req.body;
    
    if (!icerik || icerik.trim() === '') {
        return res.status(400).json({ basarili: false, mesaj: "Boş yankı bırakılamaz!" });
    }

    const yeniYanki = {
        id: Date.now(),
        icerik: icerik.trim(),
        yazar: yazar && yazar.trim() !== '' ? yazar.trim() : 'Anonim Yolcu',
        tarih: new Date().toLocaleDateString('tr-TR')
    };

    mesajlar.unshift(yeniYanki);
    res.json({ basarili: true, mesaj: "Yankı başarıyla bırakıldı!" });
});

app.listen(3000, '127.0.0.1', () => {
    console.log('Sisilog ruhuyla çalışıyor: http://127.0.0.1:3000');
});