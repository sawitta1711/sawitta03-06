<template>
  <ion-content class="photolist-bg">
    <div class="photolist-header">
      <h2>แกลเลอรี่กิจกรรม</h2>
    </div>
    <div class="photo-list">
      <ion-img
        v-for="(photo, idx) in photos"
        :key="idx"
        :src="photo"
        class="photo-img"
      />
    </div>
    <!-- ลูกเล่นพื้นหลังแบบวงกลมโปร่งใส -->
    <div class="bg-circle circle1"></div>
    <div class="bg-circle circle2"></div>
    <div class="bg-circle circle3"></div>
  </ion-content>
</template>

<script setup>
const photos = [
  'https://images.unsplash.com/photo-1464983953574-0892a716854b',
  'https://images.unsplash.com/photo-1503676382389-4809596d5290',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4',
  'https://images.unsplash.com/photo-1465101046530-73398c7f28ca'
]
</script>

<style scoped>
.photolist-bg {
  --background: linear-gradient(120deg, #e3eafc 0%, #f8fafc 100%);
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}
.photolist-header {
  text-align: center;
  padding: 32px 0 12px 0;
  color: #1e40af;
  font-family: 'Prompt', 'Sarabun', 'Kanit', sans-serif;
}
.photo-list {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  padding: 24px 0;
}
.photo-img {
  width: 220px;
  height: 160px;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(14,165,233,0.08);
  object-fit: cover;
  background: #fff;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}
.photo-img:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 8px 24px rgba(14,165,233,0.18);
}
.bg-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.22;
  z-index: 0;
  pointer-events: none;
}
.circle1 {
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, #2563eb 60%, transparent 100%);
  top: -40px;
  left: -40px;
  animation: float1 8s ease-in-out infinite;
}
.circle2 {
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, #0ea5e9 60%, transparent 100%);
  bottom: 30px;
  right: 20px;
  animation: float2 10s ease-in-out infinite;
}
.circle3 {
  width: 90px;
  height: 90px;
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
</style>