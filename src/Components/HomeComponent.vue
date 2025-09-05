<template>
  <div class="home-bg">
    <div class="home-container">
      <div class="org-header">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="logo" class="org-logo" />
        <div>
          <h1 class="org-name">ศูนย์กิจกรรมนักเรียน</h1>
          <p class="org-slogan">สร้างสรรค์ พัฒนา สู่อนาคต</p>
        </div>
      </div>
      <div class="home-content">
        <h2 class="home-title">กิจกรรมนักเรียน</h2>
        <p class="home-description">
          ยินดีต้อนรับสู่ศูนย์รวมกิจกรรมสำหรับนักเรียน ค้นพบกิจกรรมและโครงการที่ช่วยพัฒนาทักษะ สร้างเครือข่าย และเติบโตอย่างมืออาชีพ
        </p>
        <div class="home-links">
          <router-link to="/info" class="home-link">ดูข้อมูลกิจกรรม</router-link>
          <router-link to="/contact" class="home-link">ติดต่อเรา</router-link>
          <router-link to="/register" class="home-link">สมัครเข้าร่วมกิจกรรม</router-link>
          <router-link to="/user-list" class="home-link">ดูรายชื่อผู้ใช้</router-link>
          <router-link to="/photo-list" class="home-link">ดูแกลเลอรีภาพถ่าย</router-link>
          <router-link to="/camera" class="home-link">เปิดกล้อง</router-link>
        </div>
      </div>
    </div>
    <!-- ลูกเล่นพื้นหลังแบบวงกลมโปร่งใส -->
    <div class="bg-circle circle1"></div>
    <div class="bg-circle circle2"></div>
    <div class="bg-circle circle3"></div>
    <VisitorCounter />
  </div>
</template>

<script setup>
import VisitorCounter from '../Components/VisitorCounter.vue'
</script>

<style scoped>
.home-bg {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(120deg, #e3eafc 0%, #f8fafc 100%);
  overflow: hidden;
}
.bg-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.25;
  z-index: 0;
  pointer-events: none;
}
.circle1 {
  width: 340px;
  height: 340px;
  background: radial-gradient(circle, #2563eb 60%, transparent 100%);
  top: -80px;
  left: -80px;
  animation: float1 8s ease-in-out infinite;
}
.circle2 {
  width: 220px;
  height: 220px;
  background: radial-gradient(circle, #0ea5e9 60%, transparent 100%);
  bottom: 60px;
  right: 40px;
  animation: float2 10s ease-in-out infinite;
}
.circle3 {
  width: 160px;
  height: 160px;
  background: radial-gradient(circle, #1e40af 60%, transparent 100%);
  top: 60%;
  left: 60%;
  animation: float3 12s ease-in-out infinite;
}
@keyframes float1 {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(30px) scale(1.08); }
}
@keyframes float2 {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-20px) scale(1.05); }
}
@keyframes float3 {
  0%, 100% { transform: translateX(0) scale(1); }
  50% { transform: translateX(25px) scale(1.07); }
}

.home-container {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 48px;
}
.org-header {
  display: flex;
  align-items: center;
  background: rgba(30, 64, 175, 0.08);
  padding: 18px 36px;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(30, 64, 175, 0.07);
  margin-bottom: 32px;
}
.org-logo {
  width: 64px;
  height: 64px;
  margin-right: 22px;
}
.org-name {
  font-size: 2.2rem;
  color: #1e40af;
  font-weight: 700;
  margin-bottom: 4px;
  letter-spacing: 1px;
}
.org-slogan {
  color: #2563eb;
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 0;
}
.home-content {
  max-width: 700px;
  width: 100%;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 6px 32px rgba(30, 64, 175, 0.08);
  text-align: center;
  font-family: 'Prompt', 'Sarabun', 'Kanit', sans-serif;
  border: 1px solid #e5e7eb;
  padding: 32px 28px;
}
.home-title {
  color: #1e40af;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 18px;
  letter-spacing: 1px;
}
.home-description {
  color: #334155;
  font-size: 1.15rem;
  margin-bottom: 32px;
  line-height: 1.7;
}
.home-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}
.home-link {
  padding: 14px 28px;
  background: linear-gradient(90deg, #2563eb 0%, #0ea5e9 100%);
  color: #fff;
  border-radius: 10px;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(30, 64, 175, 0.07);
  transition: background 0.3s, transform 0.2s;
  border: none;
}
.home-link:hover {
  background: linear-gradient(90deg, #1e40af 0%, #2563eb 100%);
  transform: translateY(-2px) scale(1.04);
}
</style>