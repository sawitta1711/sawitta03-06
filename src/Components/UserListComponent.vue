<template>
  <ion-content class="userlist-bg">
    <div class="userlist-header">
      <h2>รายชื่อผู้ใช้</h2>
    </div>
    <ion-list>
      <ion-item v-for="user in users" :key="user.id">
        <ion-avatar slot="start">
          <img :src="user.avatar" alt="avatar" />
        </ion-avatar>
        <ion-label>
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
        </ion-label>
      </ion-item>
    </ion-list>
    <!-- ลูกเล่นพื้นหลังแบบวงกลมโปร่งใส -->
    <div class="bg-circle circle1"></div>
    <div class="bg-circle circle2"></div>
    <div class="bg-circle circle3"></div>
  </ion-content>
</template>

<script setup>
const users = [
  { id: 1, name: 'สมชาย ใจดี', email: 'somchai@email.com', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: 2, name: 'สุดา สวยงาม', email: 'suda@email.com', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: 3, name: 'ธีระ กล้าหาญ', email: 'teera@email.com', avatar: 'https://randomuser.me/api/portraits/men/65.jpg' }
]
</script>

<style scoped>
.userlist-bg {
  --background: linear-gradient(120deg, #e3eafc 0%, #f8fafc 100%);
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}
.userlist-header {
  text-align: center;
  padding: 32px 0 12px 0;
  color: #1e40af;
  font-family: 'Prompt', 'Sarabun', 'Kanit', sans-serif;
}
ion-list {
  background: transparent;
}
ion-item {
  border-radius: 12px;
  margin: 8px 12px;
  box-shadow: 0 2px 8px rgba(30, 64, 175, 0.07);
  background: #fff;
}
ion-label h3 {
  color: #222;
  margin-bottom: 2px;
}
ion-label p {
  color: #2563eb;
  font-size: 0.95rem;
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