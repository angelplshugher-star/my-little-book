// ตั้งค่าการเชื่อมต่อ Supabase (ดูคู่มือ README ขั้นที่ 3)
// คีย์ publishable ใส่ในเว็บได้ปลอดภัย เพราะข้อมูลถูกป้องกันด้วย Row Level Security
// ห้ามใส่ secret key (sb_secret_...) หรือ service_role key ในไฟล์นี้เด็ดขาด
window.APP_CONFIG = {
  SUPABASE_URL: "https://nrvwgmzecgahvudqwomi.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_yNvNtz_eHsjRlD28LzHzIg_VJFEWwWN",
  // เปลี่ยนเป็น true หลังตั้งค่า Google ใน Supabase แล้ว (คู่มือ ขั้นที่ 8)
  GOOGLE_LOGIN: false
};
