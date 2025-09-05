<template>
  <div class="info-bg">
    <div class="info-container">
      <div class="info-header">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="logo" class="info-logo" />
        <div>
          <h1 class="title">ข้อมูลกิจกรรม</h1>
          <p class="subtitle">ศูนย์กิจกรรมนักเรียน | สร้างสรรค์ พัฒนา สู่อนาคต</p>
        </div>
      </div>
      <div class="activity-list">
        <div class="activity-card" v-for="(activity, idx) in activities" :key="idx">
          <img :src="activity.image" alt="activity" class="activity-img" />
          <div class="activity-content">
            <h2>{{ activity.name }}</h2>
            <p>{{ activity.detail }}</p>
          </div>
        </div>
      </div>
    </div>
    <!-- ลูกเล่นพื้นหลังแบบวงกลมโปร่งใส -->
    <div class="bg-circle circle1"></div>
    <div class="bg-circle circle2"></div>
    <div class="bg-circle circle3"></div>
  </div>
</template>

<script setup>
const activities = [
  {
    name: 'ค่ายวิทยาศาสตร์',
    detail: 'เรียนรู้และทดลองวิทยาศาสตร์กับเพื่อน ๆ อย่างสนุกสนาน',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b'
  },
  {
    name: 'กิจกรรมจิตอาสา',
    detail: 'ร่วมทำความดีเพื่อสังคมและสร้างประสบการณ์ใหม่',
    image: 'https://images.unsplash.com/photo-1503676382389-4809596d5290'
  },
  {
    name: 'ชมรมดนตรี',
    detail: 'ฝึกทักษะดนตรีและแสดงความสามารถบนเวที',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4'
  }
]
</script>

<style scoped>
.info-bg {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(120deg, #e3eafc 0%, #f8fafc 100%);
  overflow: hidden;
}
.bg-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.22;
  z-index: 0;
  pointer-events: none;
}
.circle1 {
  width: 260px;
  height: 260px;
  background: radial-gradient(circle, #2563eb 60%, transparent 100%);
  top: -60px;
  left: -60px;
  animation: float1 8s ease-in-out infinite;
}
.circle2 {
  width: 160px;
  height: 160px;
  background: radial-gradient(circle, #0ea5e9 60%, transparent 100%);
  bottom: 40px;
  right: 30px;
  animation: float2 10s ease-in-out infinite;
}
.circle3 {
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, #1e40af 60%, transparent 100%);
  top: 60%;
  left: 65%;
  animation: float3 12s ease-in-out infinite;
}
@keyframes float1 {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(20px) scale(1.08); }
}
@keyframes float2 {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-15px) scale(1.05); }
}
@keyframes float3 {
  0%, 100% { transform: translateX(0) scale(1); }
  50% { transform: translateX(18px) scale(1.07); }
}

.info-container {
  position: relative;
  z-index: 1;
  max-width: 900px;
  margin: 48px auto;
  padding: 32px 28px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 6px 32px rgba(30, 64, 175, 0.08);
  font-family: 'Prompt', 'Sarabun', 'Kanit', sans-serif;
}
.info-header {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
}
.info-logo {
  width: 54px;
  height: 54px;
  margin-right: 18px;
}
.title {
  color: #1e40af;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2px;
  letter-spacing: 1px;
}
.subtitle {
  color: #2563eb;
  font-size: 1.05rem;
  font-weight: 500;
  margin-bottom: 0;
}
.activity-list {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
}
.activity-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(14,165,233,0.08);
  width: 260px;
  transition: transform 0.2s, box-shadow 0.2s;
  overflow: hidden;
  cursor: pointer;
}
.activity-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 8px 24px rgba(14,165,233,0.18);
}
.activity-img {
  width: 100%;
  height: 140px;
  object-fit: cover;
}
.activity-content {
  padding: 16px;
}
.activity-content h2 {
  margin: 0 0 8px 0;
  color: #2563eb;
  font-size: 1.2rem;
}
.activity-content p {
  color: #64748b;
  font-size: 1rem;
}
</style>