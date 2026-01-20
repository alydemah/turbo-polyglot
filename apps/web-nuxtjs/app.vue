<script setup lang="ts">
const apiStatus = ref('checking');

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:3000/api/health');
    const data = await response.json();
    apiStatus.value = data.data.status;
  } catch {
    apiStatus.value = 'offline';
  }
});
</script>

<template>
  <div class="container">
    <div class="card">
      <div class="logo">
        <svg viewBox="0 0 100 100" width="80" height="80">
          <polygon points="50,10 90,85 70,85 50,50 30,85 10,85" fill="#00DC82" />
        </svg>
      </div>
      <h1>Nuxt.js</h1>
      <p class="subtitle">Turbo Polyglot</p>
      <div class="status" :class="apiStatus === 'ok' ? 'online' : 'offline'">
        <span class="dot"></span>
        {{ apiStatus === 'ok' ? 'API Connected' : 'API Offline' }}
      </div>
      <p class="port">Running on port 3200</p>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  text-align: center;
  color: white;
}

.card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.logo {
  margin-bottom: 20px;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.subtitle {
  opacity: 0.8;
  margin-bottom: 20px;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
}

.status.online {
  background: rgba(34, 197, 94, 0.2);
}

.status.offline {
  background: rgba(239, 68, 68, 0.2);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.online .dot {
  background: #22c55e;
}

.offline .dot {
  background: #ef4444;
}

.port {
  margin-top: 20px;
  opacity: 0.6;
  font-size: 0.85rem;
}
</style>
