const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route trang chủ
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// API tạo dàn đề
app.post('/api/tao-dan', (req, res) => {
    const { loaiDan, soLuong, tuSo, denSo } = req.body;
    
    let ketQua = [];
    
    if (loaiDan === '2d') {
        ketQua = taoDan2D(parseInt(soLuong), parseInt(tuSo), parseInt(denSo));
    } else if (loaiDan === '3d') {
        ketQua = taoDan3D(parseInt(soLuong), parseInt(tuSo), parseInt(denSo));
    } else if (loaiDan === '4d') {
        ketQua = taoDan4D(parseInt(soLuong), parseInt(tuSo), parseInt(denSo));
    }
    
    res.json({ success: true, data: ketQua });
});

// Hàm tạo dàn 2D
function taoDan2D(soLuong, tuSo, denSo) {
    const dan = [];
    const soSet = new Set();
    
    while (soSet.size < soLuong) {
        const so = Math.floor(Math.random() * (denSo - tuSo + 1)) + tuSo;
        const soFormatted = so.toString().padStart(2, '0');
        soSet.add(soFormatted);
    }
    
    return Array.from(soSet).sort();
}

// Hàm tạo dàn 3D
function taoDan3D(soLuong, tuSo, denSo) {
    const dan = [];
    const soSet = new Set();
    
    while (soSet.size < soLuong) {
        const so = Math.floor(Math.random() * (denSo - tuSo + 1)) + tuSo;
        const soFormatted = so.toString().padStart(3, '0');
        soSet.add(soFormatted);
    }
    
    return Array.from(soSet).sort();
}

// Hàm tạo dàn 4D
function taoDan4D(soLuong, tuSo, denSo) {
    const dan = [];
    const soSet = new Set();
    
    while (soSet.size < soLuong) {
        const so = Math.floor(Math.random() * (denSo - tuSo + 1)) + tuSo;
        const soFormatted = so.toString().padStart(4, '0');
        soSet.add(soFormatted);
    }
    
    return Array.from(soSet).sort();
}

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
