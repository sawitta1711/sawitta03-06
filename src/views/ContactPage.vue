<template>
  <div class="contact-bg">
    <div class="contact-container">
      <div class="contact-header">
        <img src="https://cdn-icons-png.flaticon.com/512/597/597177.png" alt="contact" class="contact-logo" />
        <div>
          <h1 class="title">ติดต่อเรา</h1>
          <p class="subtitle">ศูนย์กิจกรรมนักเรียน | สร้างสรรค์ พัฒนา สู่อนาคต</p>
        </div>
      </div>
      <form @submit.prevent="submitForm" class="contact-form">
        <div class="form-group">
          <label for="name">ชื่อ:</label>
          <input type="text" id="name" v-model="form.name" required />
        </div>
        <div class="form-group">
          <label for="email">อีเมล:</label>
          <input type="email" id="email" v-model="form.email" required />
        </div>
        <div class="form-group">
          <label for="message">ข้อความ:</label>
          <textarea id="message" v-model="form.message" required></textarea>
        </div>
        <button type="submit">ส่งข้อความ</button>
      </form>
    </div>
    <!-- ลูกเล่นพื้นหลังแบบวงกลมโปร่งใส -->
    <div class="bg-circle circle1"></div>
    <div class="bg-circle circle2"></div>
    <div class="bg-circle circle3"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({
  name: '',
  email: '',
  message: ''
});

const submitForm = () => {
  // Handle form submission logic here
  console.log('Form submitted:', form.value);
  // Reset form after submission
  form.value = { name: '', email: '', message: '' };
};
</script>

<style scoped>
.contact-bg {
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

.contact-container {
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 48px auto;
  padding: 32px 28px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 6px 32px rgba(30, 64, 175, 0.08);
  font-family: 'Prompt', 'Sarabun', 'Kanit', sans-serif;
  color: #222;
}
.contact-header {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
}
.contact-logo {
  width: 54px;
  height: 54px;
  margin-right: 18px;
}
.title {
  color: #222;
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
.contact-form {
  display: flex;
  flex-direction: column;
}
.form-group {
  margin-bottom: 16px;
  text-align: left;
}
.form-group label {
  margin-bottom: 8px;
  color: #222;
  font-weight: 500;
  display: block;
}
.form-group input,
.form-group textarea {
  padding: 10px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  width: 100%;
  background: #f8fafc;
  color: #222;
  transition: border 0.2s;
}
.form-group input:focus,
.form-group textarea:focus {
  border: 1.5px solid #2563eb;
  outline: none;
}
button {
  padding: 12px;
  background: linear-gradient(90deg, #2563eb 0%, #0ea5e9 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(30, 64, 175, 0.07);
  transition: background 0.3s, transform 0.2s;
}
button:hover {
  background: linear-gradient(90deg, #1e40af 0%, #2563eb 100%);
  transform: translateY(-2px) scale(1.04);
}
</style>