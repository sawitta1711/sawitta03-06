<template>
  <div class="camera-bg">
    <div class="camera-container">
      <h1>Camera Page</h1>
      <video ref="video" autoplay playsinline width="320" height="240" class="camera-video"></video>
      <br>
      <button @click="takePhoto" class="camera-btn">
        ถ่ายรูป
      </button>
      <br>
      <img v-if="photo" :src="photo" alt="ถ่ายรูปแล้ว" width="320" height="240" class="camera-photo" />
      <br v-if="photo">
      <button v-if="photo" @click="deletePhoto" class="delete-btn">
        ลบรูปภาพ
      </button>
      <hr style="margin:2rem 0;">
      <div>
        <h2>ตำแหน่งปัจจุบัน</h2>
        <div v-if="lat !== null && lng !== null">
          <b>Latitude:</b> {{ lat }}<br>
          <b>Longitude:</b> {{ lng }}
        </div>
        <div v-else>
          <i>ไม่สามารถดึงพิกัดได้</i>
        </div>
        <button @click="getLocation" class="refresh-btn">
          รีเฟรชพิกัด
        </button>
      </div>
    </div>
    <!-- ลูกเล่นพื้นหลังแบบวงกลมโปร่งใส -->
    <div class="bg-circle circle1"></div>
    <div class="bg-circle circle2"></div>
    <div class="bg-circle circle3"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const video = ref<HTMLVideoElement | null>(null);
const photo = ref<string | null>(localStorage.getItem('camera-photo'));

const lat = ref<number | null>(null);
const lng = ref<number | null>(null);

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        lat.value = pos.coords.latitude;
        lng.value = pos.coords.longitude;
      },
      () => {
        lat.value = null;
        lng.value = null;
      }
    );
  } else {
    lat.value = null;
    lng.value = null;
  }
}

onMounted(async () => {
  // Camera
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (video.value) {
      video.value.srcObject = stream;
    }
  }
  // Get location on load
  getLocation();
});

function takePhoto() {
  if (!video.value) return;
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(video.value, 0, 0, 320, 240);
    const dataUrl = canvas.toDataURL('image/png');
    photo.value = dataUrl;
    localStorage.setItem('camera-photo', dataUrl);
  }
}

function deletePhoto() {
  photo.value = null;
  localStorage.removeItem('camera-photo');
}
</script>

<style scoped>
.camera-bg {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(120deg, #e3eafc 0%, #f8fafc 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.camera-container {
  position: relative;
  z-index: 1;
  max-width: 500px;
  margin: 48px auto;
  padding: 32px 28px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 6px 32px rgba(30, 64, 175, 0.08);
  font-family: 'Prompt', 'Sarabun', 'Kanit', sans-serif;
  text-align: center;
}
.camera-video {
  border-radius: 12px;
  border: 2px solid #4ec948;
  margin-bottom: 8px;
}
.camera-photo {
  border-radius: 12px;
  border: 2px solid #3880ff;
  margin-bottom: 8px;
}
.camera-btn {
  margin: 1rem 0;
  padding: 0.7rem 1.5rem;
  font-size: 1.1rem;
  border-radius: 8px;
  background: linear-gradient(90deg, #4ec948 0%, #0ea5e9 100%);
  color: #fff;
  border: none;
  cursor: pointer;
  transition: background 0.3s, transform 0.2s;
}
.camera-btn:hover {
  background: linear-gradient(90deg, #3880ff 0%, #4ec948 100%);
  transform: translateY(-2px) scale(1.04);
}
.delete-btn {
  margin-bottom: 1rem;
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  background: linear-gradient(90deg, #ff4e4e 0%, #ffb347 100%);
  color: #fff;
  border: none;
  cursor: pointer;
  transition: background 0.3s, transform 0.2s;
}
.delete-btn:hover {
  background: linear-gradient(90deg, #ffb347 0%, #ff4e4e 100%);
  transform: translateY(-2px) scale(1.04);
}
.refresh-btn {
  margin-top: 1rem;
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  background: linear-gradient(90deg, #3880ff 0%, #0ea5e9 100%);
  color: #fff;
  border: none;
  cursor: pointer;
  transition: background 0.3s, transform 0.2s;
}
.refresh-btn:hover {
  background: linear-gradient(90deg, #0ea5e9 0%, #3880ff 100%);
  transform: translateY(-2px) scale(1.04);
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
  background: radial-gradient(circle, #4ec948 60%, transparent 100%);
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