# my little book · คู่มือเปิดเว็บจริง

ใช้คู่มือนี้เปลี่ยนสมุดเป็นเว็บจริงที่ใครก็สมัครบัญชีและบันทึกข้อมูลได้ ใช้เวลาประมาณ 30–60 นาที ไม่ต้องติดตั้งโปรแกรมในเครื่อง

## ในโฟลเดอร์นี้มีอะไร

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | ตัวเว็บทั้งหมด (สมัคร / เข้าสู่ระบบ / ลืมรหัสผ่าน + สมุดทุกหน้า) |
| `config.js` | ที่ใส่ค่าเชื่อมต่อ Supabase (ต้องแก้ไฟล์นี้ไฟล์เดียว) |
| `privacy.html` | ร่างนโยบายความเป็นส่วนตัว (กรอกช่องสีเขียวก่อนเปิดใช้) |
| `supabase/schema.sql` | คำสั่งสร้างฐานข้อมูลและสิทธิ์ความปลอดภัย |

ระบบทำงานแบบนี้:
- Supabase ดูแลบัญชีผู้ใช้และเก็บข้อมูล ทุกคนเห็นได้เฉพาะข้อมูลของตัวเอง (Row Level Security)
- Vercel ฝากเว็บให้มีลิงก์จริง
- เปิดหลายเครื่องพร้อมกัน ข้อมูลจะซิงก์ให้เองแบบเรียลไทม์

---

## ขั้นที่ 1 · สมัคร Supabase และสร้างโปรเจกต์

1. ไปที่ https://supabase.com แล้วกด **Start your project** (สมัครด้วย GitHub หรืออีเมลก็ได้)
2. กด **New project**
   - Name: `my-little-book`
   - Database Password: ตั้งรหัสยากๆ แล้วจดเก็บไว้
   - Region: กด **Need a specific region?** แล้วเลือก **Southeast Asia (Singapore)** เพื่อให้เว็บเร็วสำหรับคนไทย (ปล่อย Auto ก็ได้)
   - Data access: ติ๊กให้ครบทั้ง 3 ช่อง (Enable Data API, Grant API access to new tables automatically, Enable RLS on new tables automatically)
3. กด **Create new project** แล้วรอประมาณ 1–2 นาที

## ขั้นที่ 2 · สร้างฐานข้อมูล

1. เมนูซ้าย → **SQL Editor** → **New query**
2. เปิดไฟล์ `supabase/schema.sql` คัดลอกทั้งหมดมาวาง แล้วกด **Run**
3. ต้องขึ้นว่า `Success. No rows returned` (รันซ้ำได้ไม่มีผลเสีย)

## ขั้นที่ 3 · เอาคีย์มาใส่ใน config.js

1. เมนูซ้าย → **Project Settings** (ไอคอนเฟือง) → **API Keys**
   - ถ้าเห็นปุ่ม **Create new API keys** ให้กดก่อน
2. คัดลอก **Publishable key** (ขึ้นต้นด้วย `sb_publishable_`)
3. คัดลอก **Project URL** (หน้า **Data API** หรือปุ่ม **Connect** ด้านบน) จะหน้าตาประมาณ `https://abcdxyz.supabase.co`
4. เปิด `config.js` แล้วแทนค่า:

```js
window.APP_CONFIG = {
  SUPABASE_URL: "https://abcdxyz.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_xxxxxxxx",
  GOOGLE_LOGIN: false
};
```

> ห้ามใช้ **secret key** (`sb_secret_...`) หรือ `service_role` ในเว็บเด็ดขาด คีย์พวกนี้เข้าถึงข้อมูลทุกคนได้

## ขั้นที่ 4 · เอาโค้ดขึ้น GitHub

1. สมัคร https://github.com
2. กด **+** มุมขวาบน → **New repository** → ตั้งชื่อ `my-little-book` → เลือก **Private** หรือ Public ก็ได้ → **Create repository**
3. ในหน้า repository ที่ว่างอยู่ กดลิงก์ **uploading an existing file**
4. ลากไฟล์ `index.html`, `config.js`, `privacy.html` และโฟลเดอร์ `supabase` ไปวาง แล้วกด **Commit changes**

## ขั้นที่ 5 · เปิดเว็บด้วย Vercel

1. ไปที่ https://vercel.com → **Sign Up** ด้วยบัญชี GitHub
2. กด **Add New… → Project** → เลือก repository `my-little-book` → **Import**
3. Framework Preset: เลือก **Other** แล้วกด **Deploy** (ไม่ต้องตั้งค่าอื่น)
4. รอสักครู่ จะได้ลิงก์ประมาณ `https://my-little-book.vercel.app`

## ขั้นที่ 6 · บอก Supabase ว่าเว็บอยู่ที่ไหน (สำคัญ)

ไม่ทำขั้นนี้ ลิงก์ยืนยันอีเมลกับลิงก์ลืมรหัสผ่านจะพาไปผิดที่

1. Supabase → **Authentication** → **URL Configuration**
2. **Site URL**: ใส่ลิงก์เว็บจาก Vercel เช่น `https://my-little-book.vercel.app` (ไม่ต้องมี `/` ท้าย)
3. **Redirect URLs** → **Add URL**: ใส่ `https://my-little-book.vercel.app/**`
4. กด **Save**

## ขั้นที่ 7 · ทดสอบ

1. เปิดลิงก์เว็บ → แท็บ **สมัครสมาชิก** → ใส่อีเมลและรหัสผ่าน
2. เช็กอีเมล (และโฟลเดอร์สแปม) → กดลิงก์ยืนยัน → ระบบพากลับมาที่เว็บ
3. ตั้งชื่อเล่นแล้วลองจดอะไรสักอย่าง
4. เปิดเว็บอีกเครื่อง ล็อกอินด้วยบัญชีเดียวกัน ต้องเห็นข้อมูลเดียวกัน
5. สมัครอีกบัญชีด้วยอีเมลอื่น ต้องไม่เห็นข้อมูลของบัญชีแรก

เสร็จแล้ว ส่งลิงก์ให้เพื่อนสมัครได้เลย

---

## ขั้นที่ 8 · (ไม่บังคับ) เปิดปุ่ม "เข้าสู่ระบบด้วย Google"

1. ไปที่ https://console.cloud.google.com → สร้างโปรเจกต์ → **APIs & Services → OAuth consent screen** → ตั้งค่าแบบ External
2. **Credentials → Create credentials → OAuth client ID** → ประเภท **Web application**
3. ใน **Authorized redirect URIs** ใส่ Callback URL ที่ Supabase ให้มา (Supabase → Authentication → **Sign In / Providers** → **Google** จะแสดงลิงก์ให้คัดลอก)
4. นำ **Client ID** กับ **Client Secret** ไปใส่ในหน้า Google ของ Supabase แล้วเปิดสวิตช์ **Enable**
5. แก้ `config.js` เป็น `GOOGLE_LOGIN: true` แล้วอัปโหลดไฟล์นี้ขึ้น GitHub ใหม่ Vercel จะอัปเดตเว็บให้เอง

## ก่อนเปิดให้คนจำนวนมากใช้

- **อีเมลระบบ:** อีเมลยืนยันจากระบบของ Supabase เองส่งได้จำนวนจำกัดต่อชั่วโมง เหมาะกับการทดสอบ ถ้าจะมีผู้ใช้จริงหลายคน ให้ต่ออีเมลของตัวเองที่ Authentication → **Emails → SMTP Settings** (เช่น Resend หรือ Brevo)
- **นโยบายความเป็นส่วนตัว:** กรอกช่องสีเขียวใน `privacy.html` ให้ครบ
- **ลบบัญชีให้ผู้ใช้:** Supabase → Authentication → **Users** → เลือกผู้ใช้ → **Delete user** ข้อมูลทั้งหมดของคนนั้นจะถูกลบตามไปด้วย
- **สำรองข้อมูล:** ดูได้ที่ Database → **Backups** (ขึ้นกับแพ็กเกจที่ใช้)
- **โดเมนของตัวเอง:** Vercel → Project → Settings → **Domains** และอย่าลืมเพิ่มโดเมนใหม่ในขั้นที่ 6

## แก้เว็บทีหลัง

แก้ไฟล์ใน GitHub (กดไฟล์ → ไอคอนดินสอ → Commit) แล้ว Vercel จะอัปเดตเว็บให้ภายในไม่กี่วินาที

## เจอปัญหา?

| อาการ | ทางแก้ |
|---|---|
| เว็บขึ้นว่า "ยังไม่ได้ตั้งค่า" | ยังไม่ได้แก้ `config.js` หรือแก้แล้วยังไม่ได้อัปโหลดขึ้น GitHub |
| สมัครแล้วไม่ได้อีเมล | ดูโฟลเดอร์สแปม รอสักครู่ หรือเช็ก Authentication → Users ว่ามีชื่อขึ้นไหม |
| กดลิงก์ในอีเมลแล้วไปหน้า localhost | ทำขั้นที่ 6 ให้ครบ แล้วขอลิงก์ใหม่ |
| บันทึกไม่สำเร็จ | เช็กว่ารัน `schema.sql` สำเร็จแล้ว (ขั้นที่ 2) |
| ข้อมูลไม่ซิงก์ข้ามเครื่องทันที | รีเฟรชหน้า ถ้ายังไม่ได้ ให้รัน `schema.sql` อีกรอบ (ส่วนท้ายเปิด Realtime) |
