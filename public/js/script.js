// ==================== TAB MANAGEMENT ====================
function showTab(tabId) {
    // Ẩn tất cả tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Bỏ active tất cả buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Hiện tab được chọn
    document.getElementById(tabId).classList.add('active');
    
    // Active button tương ứng
    event.target.classList.add('active');
}

// ==================== TẠO DÀN SỐ CƠ BẢN ====================
document.getElementById('loaiDan')?.addEventListener('change', function() {
    const loaiDan = this.value;
    const tuSoInput = document.getElementById('tuSo');
    const denSoInput = document.getElementById('denSo');
    
    if (loaiDan === '2d') {
        tuSoInput.value = 0;
        denSoInput.value = 99;
    } else if (loaiDan === '3d') {
        tuSoInput.value = 0;
        denSoInput.value = 999;
    } else if (loaiDan === '4d') {
        tuSoInput.value = 0;
        denSoInput.value = 9999;
    }
});

async function taoDan() {
    const loaiDan = document.getElementById('loaiDan').value;
    const soLuong = document.getElementById('soLuong').value;
    const tuSo = document.getElementById('tuSo').value;
    const denSo = document.getElementById('denSo').value;
    
    if (!soLuong || soLuong <= 0) {
        alert('Vui lòng nhập số lượng hợp lệ!');
        return;
    }
    
    if (parseInt(tuSo) > parseInt(denSo)) {
        alert('Số bắt đầu phải nhỏ hơn số kết thúc!');
        return;
    }
    
    const khoangSo = parseInt(denSo) - parseInt(tuSo) + 1;
    if (parseInt(soLuong) > khoangSo) {
        alert(`Số lượng tối đa có thể tạo là ${khoangSo} số!`);
        return;
    }
    
    try {
        const response = await fetch('/api/tao-dan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ loaiDan, soLuong, tuSo, denSo })
        });
        
        const data = await response.json();
        
        if (data.success) {
            hienThiKetQua(data.data, 'ketQua', 'tongSo', 'stats', 'btnSaoChep');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Không thể kết nối đến server!');
    }
}

function hienThiKetQua(data, containerId, countId, statsId, btnId) {
    const ketQuaDiv = document.getElementById(containerId);
    const statsDiv = document.getElementById(statsId);
    const tongSoSpan = document.getElementById(countId);
    const btnSaoChep = document.getElementById(btnId);
    
    if (data.length === 0) {
        ketQuaDiv.innerHTML = '<p class="placeholder">Không có kết quả</p>';
        if (statsDiv) statsDiv.style.display = 'none';
        if (btnSaoChep) btnSaoChep.style.display = 'none';
        return;
    }
    
    let html = '<div class="result-grid">';
    data.forEach(so => {
        html += `<div class="number-item">${so}</div>`;
    });
    html += '</div>';
    
    ketQuaDiv.innerHTML = html;
    if (tongSoSpan) tongSoSpan.textContent = data.length;
    if (statsDiv) statsDiv.style.display = 'block';
    if (btnSaoChep) btnSaoChep.style.display = 'block';
}

// ==================== LỌC DÀN ====================
function locDan() {
    const soCanLoc = document.getElementById('soCanLoc').value.trim();
    const loaiLoc = document.getElementById('loaiLoc').value;
    
    if (!soCanLoc) {
        alert('Vui lòng nhập số cần lọc!');
        return;
    }
    
    // Parse số từ input (hỗ trợ dấu phẩy, space, enter)
    const danhSach = soCanLoc.split(/[\s,\n]+/).filter(s => s.length > 0);
    
    let ketQua = [];
    
    if (loaiLoc === 'them') {
        // Thêm vào dàn - chỉ lấy các số hợp lệ
        ketQua = danhSach.filter(s => {
            const num = parseInt(s);
            return num >= 0 && num <= 99 && s.length <= 2;
        }).map(s => s.padStart(2, '0'));
        
        // Loại bỏ trùng lặp và sắp xếp
        ketQua = [...new Set(ketQua)].sort();
    } else {
        // Bỏ khỏi dàn - tạo dàn đầy đủ rồi loại bỏ
        const danhSachBo = new Set(danhSach.map(s => s.padStart(2, '0')));
        ketQua = [];
        
        for (let i = 0; i <= 99; i++) {
            const so = i.toString().padStart(2, '0');
            if (!danhSachBo.has(so)) {
                ketQua.push(so);
            }
        }
    }
    
    hienThiKetQua(ketQua, 'ketQuaLoc', 'tongSoLoc', 'statsLoc', 'btnCopyLoc');
}

// ==================== TÁCH DÀN ====================
function tachDan() {
    const danCanTach = document.getElementById('danCanTach').value.trim();
    const soLuongTach = parseInt(document.getElementById('soLuongTach').value);
    
    if (!danCanTach) {
        alert('Vui lòng nhập dàn cần tách!');
        return;
    }
    
    // Parse số từ input
    const danhSach = danCanTach.split(/[\s,\n]+/).filter(s => s.length > 0);
    
    if (danhSach.length === 0) {
        alert('Không có số nào để tách!');
        return;
    }
    
    // Tách thành các dàn con
    const ketQua = [];
    for (let i = 0; i < danhSach.length; i += soLuongTach) {
        ketQua.push(danhSach.slice(i, i + soLuongTach));
    }
    
    // Hiển thị kết quả
    const ketQuaDiv = document.getElementById('ketQuaTach');
    const btnCopyTach = document.getElementById('btnCopyTach');
    
    let html = '';
    ketQua.forEach((dan, index) => {
        html += `<div class="dan-group">
            <h4>Dàn ${index + 1} (${dan.length} số)</h4>
            <div class="result-grid">`;
        
        dan.forEach(so => {
            html += `<div class="number-item">${so}</div>`;
        });
        
        html += '</div></div>';
    });
    
    ketQuaDiv.innerHTML = html;
    btnCopyTach.style.display = 'block';
}

// ==================== DÀN ĐẶC BIỆT ====================

// Dàn theo Đầu
function taoDanDau() {
    const dau = document.getElementById('danDau').value;
    
    if (dau === '' || dau < 0 || dau > 9) {
        alert('Vui lòng nhập số đầu từ 0-9!');
        return;
    }
    
    const ketQua = [];
    for (let i = 0; i <= 9; i++) {
        ketQua.push(dau + i.toString());
    }
    
    hienThiKetQuaInline(ketQua, 'ketQuaDau', 'btnCopyDau');
}

// Dàn theo Đuôi
function taoDanDuoi() {
    const duoi = document.getElementById('danDuoi').value;
    
    if (duoi === '' || duoi < 0 || duoi > 9) {
        alert('Vui lòng nhập số đuôi từ 0-9!');
        return;
    }
    
    const ketQua = [];
    for (let i = 0; i <= 9; i++) {
        ketQua.push(i.toString() + duoi);
    }
    
    hienThiKetQuaInline(ketQua, 'ketQuaDuoi', 'btnCopyDuoi');
}

// Dàn theo Tổng
function taoDanTong() {
    const tong = parseInt(document.getElementById('danTong').value);
    
    if (isNaN(tong) || tong < 0 || tong > 18) {
        alert('Vui lòng nhập tổng từ 0-18!');
        return;
    }
    
    const ketQua = [];
    for (let i = 0; i <= 9; i++) {
        for (let j = 0; j <= 9; j++) {
            if (i + j === tong) {
                ketQua.push(i.toString() + j.toString());
            }
        }
    }
    
    hienThiKetQuaInline(ketQua, 'ketQuaTong', 'btnCopyTong');
}

// Dàn theo Chạm
function taoDanCham() {
    const cham = document.getElementById('danCham').value;
    
    if (cham === '' || cham < 0 || cham > 9) {
        alert('Vui lòng nhập số chạm từ 0-9!');
        return;
    }
    
    const ketQua = [];
    for (let i = 0; i <= 99; i++) {
        const so = i.toString().padStart(2, '0');
        if (so.includes(cham)) {
            ketQua.push(so);
        }
    }
    
    hienThiKetQuaInline(ketQua, 'ketQuaCham', 'btnCopyCham');
}

// Dàn Kép
function taoDanKep() {
    const ketQua = [];
    for (let i = 0; i <= 9; i++) {
        ketQua.push(i.toString() + i.toString());
    }
    
    hienThiKetQuaInline(ketQua, 'ketQuaKep', 'btnCopyKep');
}

function hienThiKetQuaInline(data, containerId, btnId) {
    const ketQuaDiv = document.getElementById(containerId);
    const btnCopy = document.getElementById(btnId);
    
    let html = '<div class="result-grid">';
    data.forEach(so => {
        html += `<div class="number-item">${so}</div>`;
    });
    html += '</div>';
    
    ketQuaDiv.innerHTML = html;
    if (btnCopy) btnCopy.style.display = 'inline-block';
}

// ==================== GHÉP XIÊN ====================
function ghepXien() {
    const dan1Text = document.getElementById('dan1').value.trim();
    const dan2Text = document.getElementById('dan2').value.trim();
    const dan3Text = document.getElementById('dan3').value.trim();
    const loaiXien = parseInt(document.getElementById('loaiXien').value);
    
    if (!dan1Text || !dan2Text) {
        alert('Vui lòng nhập ít nhất 2 dàn!');
        return;
    }
    
    // Parse các dàn
    const dan1 = dan1Text.split(/[\s,\n]+/).filter(s => s.length > 0);
    const dan2 = dan2Text.split(/[\s,\n]+/).filter(s => s.length > 0);
    const dan3 = dan3Text ? dan3Text.split(/[\s,\n]+/).filter(s => s.length > 0) : [];
    
    const ketQua = [];
    
    if (loaiXien === 2) {
        // Xiên 2
        for (const so1 of dan1) {
            for (const so2 of dan2) {
                ketQua.push(`${so1} - ${so2}`);
            }
        }
    } else if (loaiXien === 3) {
        // Xiên 3
        if (dan3.length === 0) {
            alert('Vui lòng nhập dàn 3 cho xiên 3!');
            return;
        }
        for (const so1 of dan1) {
            for (const so2 of dan2) {
                for (const so3 of dan3) {
                    ketQua.push(`${so1} - ${so2} - ${so3}`);
                }
            }
        }
    } else if (loaiXien === 4) {
        // Xiên 4 (cần 4 dàn - tạm thời dùng 2 dàn ghép 2 lần)
        for (const so1 of dan1) {
            for (const so2 of dan2) {
                for (const so3 of dan1) {
                    for (const so4 of dan2) {
                        if (so1 !== so3 || so2 !== so4) {
                            ketQua.push(`${so1} - ${so2} - ${so3} - ${so4}`);
                        }
                    }
                }
            }
        }
    }
    
    // Hiển thị kết quả
    const ketQuaDiv = document.getElementById('ketQuaXien');
    const statsDiv = document.getElementById('statsXien');
    const tongBoSpan = document.getElementById('tongBoXien');
    const btnCopy = document.getElementById('btnCopyXien');
    
    let html = '';
    ketQua.forEach(xien => {
        html += `<div class="xien-item">${xien}</div>`;
    });
    
    ketQuaDiv.innerHTML = html;
    tongBoSpan.textContent = ketQua.length;
    statsDiv.style.display = 'block';
    btnCopy.style.display = 'block';
}

// ==================== XÓA KẾT QUẢ ====================
function xoaKetQua(containerId) {
    const ketQuaDiv = document.getElementById(containerId);
    ketQuaDiv.innerHTML = '<p class="placeholder">Nhấn nút tạo để xem kết quả</p>';
    
    // Ẩn các buttons và stats tương ứng
    const mapping = {
        'ketQua': ['stats', 'btnSaoChep'],
        'ketQuaLoc': ['statsLoc', 'btnCopyLoc'],
        'ketQuaTach': ['btnCopyTach'],
        'ketQuaDau': ['btnCopyDau'],
        'ketQuaDuoi': ['btnCopyDuoi'],
        'ketQuaTong': ['btnCopyTong'],
        'ketQuaCham': ['btnCopyCham'],
        'ketQuaKep': ['btnCopyKep'],
        'ketQuaXien': ['statsXien', 'btnCopyXien']
    };
    
    if (mapping[containerId]) {
        mapping[containerId].forEach(id => {
            const elem = document.getElementById(id);
            if (elem) elem.style.display = 'none';
        });
    }
}

// ==================== SAO CHÉP ====================
function saoChep(containerId) {
    const container = document.getElementById(containerId);
    
    // Lấy text từ các number-item hoặc xien-item
    const items = container.querySelectorAll('.number-item, .xien-item');
    
    if (items.length === 0) {
        alert('Không có dữ liệu để sao chép!');
        return;
    }
    
    const numbers = Array.from(items).map(item => item.textContent.trim());
    const text = numbers.join(', ');
    
    // Copy vào clipboard
    navigator.clipboard.writeText(text).then(() => {
        // Tìm button copy tương ứng
        const btnId = {
            'ketQua': 'btnSaoChep',
            'ketQuaLoc': 'btnCopyLoc',
            'ketQuaTach': 'btnCopyTach',
            'ketQuaDau': 'btnCopyDau',
            'ketQuaDuoi': 'btnCopyDuoi',
            'ketQuaTong': 'btnCopyTong',
            'ketQuaCham': 'btnCopyCham',
            'ketQuaKep': 'btnCopyKep',
            'ketQuaXien': 'btnCopyXien'
        }[containerId];
        
        const btn = document.getElementById(btnId);
        if (btn) {
            const originalText = btn.textContent;
            btn.textContent = '✓ Đã Sao Chép!';
            btn.style.background = '#28a745';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2000);
        }
    }).catch(err => {
        console.error('Lỗi khi sao chép:', err);
        alert('Không thể sao chép. Vui lòng thử lại!');
    });
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        // Tìm tab đang active và trigger function tương ứng
        const activeTab = document.querySelector('.tab-content.active');
        if (activeTab && activeTab.id === 'tab-tao-dan') {
            taoDan();
        }
    }
});