// Hàm mở thư
function openGift() {
    const giftBox = document.getElementById('giftBox');
    const letter = document.getElementById('letter');
    
    // Ẩn hộp quà
    giftBox.style.display = 'none';
    
    // Hiện thư
    letter.classList.remove('hidden');
    
    // Animation scale ra
    setTimeout(() => {
        letter.classList.add('show');
    }, 10);
}

// Hàm đóng thư
function closeGift() {
    const letter = document.getElementById('letter');
    const giftBox = document.getElementById('giftBox');
    
    // Ẩn thư
    letter.classList.remove('show');
    
    // Đợi animation xong rồi hiện lại hộp quà
    setTimeout(() => {
        letter.classList.add('hidden');
        giftBox.style.display = 'block';
        
        // Reset về tab thơ khi mở lại
        showTab('poem');
    }, 500);
}

// Hàm chuyển đổi tab
function showTab(tabName) {
    // Ẩn tất cả tab content
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Bỏ active tất cả buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Hiện tab được chọn
    document.getElementById(tabName).classList.add('active');
    
    // Active button được chọn
    const activeBtn = document.querySelector(`[onclick="showTab('${tabName}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}