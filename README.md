# Lumina Residences 🏝️ — Premium Real Estate Portfolio

**Lumina Residences (Estate Luxe)** is a visually stunning, high-performance, and responsive single-page web application (SPA) designed to showcase luxury beachfront real estate listings (Luxury Condominiums, Private Pool Villas, and Premium Land Plots) in Thailand. Built entirely with clean semantic HTML5, modern Vanilla CSS (with rich Glassmorphism aesthetics), and Vanilla JavaScript.

[อ่านรายละเอียดภาษาไทยด้านล่าง / Read Thai Version Below]

---

## 📸 UI/UX Mockups

To present the design system and high-fidelity interface of this project, here are the desktop and mobile viewport mockups:

### 🖥️ Desktop UI Mockup
![Lumina Residences Desktop Mockup](assets/images/web_mockup.png)

### 📱 Mobile UI Mockup
![Lumina Residences Mobile Mockup](assets/images/mobile_mockup.png)

---

## 🌟 Key Features

1. **Premium Responsive Design (Aesthetics & UX):**
   - Clean, elegant Glassmorphic styling with blurred backdrops, smooth gradient outlines, and hover transformations.
   - Fully optimized for Mobile, Tablet, and Desktop screens.
2. **Dynamic Real-Time Filtering System:**
   - Advanced search options to filter properties instantaneously by type (Condo, Villa, Land), location, price range, and listing purpose (For Sale / Rent).
3. **Glassmorphic Interactive Details Modal:**
   - Click on any property card to view deep details, high-resolution AI-generated architectural graphics, property sizes, locations, and direct agent connection forms.
4. **Dynamic Mortgage Calculator:**
   - Interactive, slider-based monthly amortization loan calculator updating loan rates, principal, and payments in real-time.
5. **Interactive Forms & LocalStorage Persistence:**
   - Built-in forms for inquiries and newsletter subscriptions with full field validation.
   - Persistent favorite bookmarks letting users save and remove saved properties across sessions using `localStorage`.
6. **Smooth Light & Dark Theme Toggle:**
   - Clean theme switching transitions that remember the user's preference using `localStorage`.

---

## 🇹🇭 ภาษาไทย (Thai Version)

**Lumina Residences (Estate Luxe)** คือเว็บแอปพลิเคชันแบบหน้าเดียว (Single Page Application - SPA) แสดงข้อมูลโครงการอสังหาริมทรัพย์ระดับพรีเมียม (คอนโดมิเนียมหรูหราริมหาด, พูลวิลล่าส่วนตัว และที่ดินทำเลทอง) ในประเทศไทย ออกแบบด้วยดีไซน์อันประณีตสไตล์ Glassmorphism พร้อมระบบคัดกรองข้อมูล คีย์เวิร์ด และเครื่องคำนวณสินเชื่อบ้านแบบเรียลไทม์

### 🌟 คุณสมบัติโดดเด่น

1. **การออกแบบระดับพรีเมียม (Aesthetics & UX):**
   - ดีไซน์สไตล์กระจกฝ้า (Glassmorphism) สวยงามทันสมัย พร้อมแอนิเมชันการเปลี่ยนผ่านฉากหลัง โฟกัสขอบเรืองแสงไล่เฉด และการเปลี่ยนรูปตามการวางเม้าส์
   - รองรับการแสดงผลทุกหน้าจออย่างสมบูรณ์แบบ (Mobile, Tablet, Desktop)
2. **ระบบค้นหาและตัวกรองข้อมูลอัจฉริยะ (Real-Time Filter):**
   - ค้นหาอสังหาริมทรัพย์ได้ในทันทีด้วยการปรับเปลี่ยนประเภท (คอนโด, บ้านเดี่ยว, ที่ดิน), ทำเลที่ตั้ง, ช่วงราคา และวัตถุประสงค์ (ขาย / เช่า)
3. **หน้าต่างแสดงรายละเอียดแบบโต้ตอบ (Interactive Details Modal):**
   - คลิกที่การ์ดอสังหาริมทรัพย์ใด ๆ เพื่อเปิดหน้าต่างลอยแสดงรายละเอียดห้อง ขนาดพื้นที่ สิ่งอำนวยความสะดวก และฟอร์มติดต่อตัวแทนจำหน่าย
4. **เครื่องมือคำนวณเงินกู้และดอกเบี้ยอสังหาฯ (Mortgage Calculator):**
   - คำนวณค่างวดรายเดือนแบบเรียลไทม์เมื่อปรับแถบเลื่อนจำนวนเงินดาวน์ อัตราดอกเบี้ย และระยะเวลาผ่อนชำระ
5. **ระบบจัดเก็บข้อมูลบนเครื่องผู้ใช้ (LocalStorage Persistence):**
   - สามารถกดเพิ่มรายการที่ชอบ (Favorites) เก็บไว้ในเบราว์เซอร์ได้ ข้อมูลจะไม่หายไปแม้ปิดบราวเซอร์หรือกดรีเฟรชหน้าเว็บ
6. **การเปลี่ยนธีมสว่าง/มืด (Light & Dark Mode):**
   - ระบบสลับธีมหน้าเว็บด้วยความนุ่มนวล พร้อมบันทึกธีมที่เลือกไว้ใช้งานในครั้งถัดไปด้วย `localStorage`

---

## 🛠️ Architecture & Tech Stack

- **Frontend Core:** HTML5 (Semantic elements, SEO-optimized structure)
- **Styling:** Vanilla CSS3 (Custom properties / design tokens, backdrop-filter blur transitions, flexbox/grid layout)
- **Logic:** Vanilla JavaScript (ES6+, custom filtering algorithms, local storage integration, mathematical finance computations)
- **Icons:** FontAwesome v6.4

---

## 📦 How to View / Run Locally

No build steps are required. Simply open `index.html` in any modern web browser or serve it locally:

```bash
# Using Python to spin up a quick local server
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

---

## 👤 Author

- **EdmaeMongkon** - *Initial Work & Implementation*
- **Antigravity (AI Agent Team)** - *DevOps, Mockup Captures & Documentation Optimization*
