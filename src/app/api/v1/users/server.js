// 1. เรียกใช้งาน Express
const express = require('express');
const app = express();

// 2. ตั้งค่าให้สามารถรับข้อมูลแบบ JSON จาก Request Body ได้
app.use(express.json());

// (จำลองฐานข้อมูลชั่วคราว สำหรับตอนที่ยังไม่ได้ต่อ Database จริง)
let users = [
    { id: "1", name: "สมชาย", email: "somchai@email.com", age: 25 },
    { id: "2", name: "สมหญิง", email: "somying@email.com", age: 22 }
];

// ==========================================
// 3. ฟังก์ชันทั้งหมดที่คุณครูสั่ง (เอามาวางตรงนี้)
// ==========================================

// --- GET: ดึงข้อมูลทั้งหมด ---
app.get('/api/users', (req, res) => {
    return res.status(200).json({ success: true, data: users });
});

// --- GET By ID: ดึงข้อมูลเฉพาะตัว ---
app.get('/api/users/:id', (req, res) => {
    const userId = req.params.id;
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.status(404).json({ message: "ไม่พบข้อมูลผู้ใช้นี้" });
    }
    return res.status(200).json({ success: true, data: user });
});

// --- POST: สร้างข้อมูลใหม่ ---
app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;
    const newUser = {
        id: String(users.length + 1), // สร้า้ง ID ชั่วคราว
        name, email, age
    };
    users.push(newUser);
    
    return res.status(201).json({
        success: true,
        message: "สร้างข้อมูลสำเร็จ",
        data: newUser
    });
});

// --- PUT: อัปเดตข้อมูล ---
app.put('/api/users/:id', (req, res) => {
    const userId = req.params.id;
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.status(404).json({ message: "ไม่พบข้อมูลที่ต้องการแก้ไข" });
    }
    
    // อัปเดตข้อมูลทับของเดิม
    users[userIndex] = { ...users[userIndex], ...req.body };
    
    return res.status(200).json({
        success: true,
        message: "อัปเดตข้อมูลสำเร็จ",
        data: users[userIndex]
    });
});

// --- DELETE: ลบข้อมูล ---
app.delete('/api/users/:id', (req, res) => {
    const userId = req.params.id;
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.status(404).json({ message: "ไม่พบข้อมูลที่ต้องการลบ" });
    }
    
    users.splice(userIndex, 1); // ลบออกจากอาเรย์
    
    return res.status(200).json({
        success: true,
        message: "ลบข้อมูลสำเร็จ"
    });
});

// ==========================================
// 4. สั่งให้เซิร์ฟเวอร์เปิดรันที่พอร์ต (Port) 3000
// ==========================================
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});