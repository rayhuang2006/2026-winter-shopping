<template>
  <div id="app">
    <ProductNavbar />
    <router-view />
    <button class="intro-help-button" @click="startIntro">💡 新手教學</button>
  </div>
</template>

<script>
import ProductNavbar from './components/ProductNavbar.vue';
import introJs from 'intro.js';
import 'intro.js/introjs.css';

export default {
  components: {
    ProductNavbar,
  },
  setup() {
    const startIntro = () => {
      introJs().setOptions({
        steps: [
          {
            element: '#step1-account',
            intro: '第一步：在這裡管理您的帳號狀態。'
          },
          {
            element: '#step2-first-product',
            intro: '第二步：點擊商品即可查看電影或周邊詳情並加入購物車。'
          },
          {
            element: '#step3-cart',
            intro: '第三步：選購完成後，點擊這裡準備結帳！'
          }
        ]
      }).start();
    };

    return { startIntro };
  }
};
</script>

<style>
:root {
  --cinema-gold: #d4af37;
  --cinema-gold-glow: #f3e5ab;
  --cinema-red: #4a0404;
  --cinema-red-light: #5e0b0b;
  --cinema-green: #043927;
  --cinema-font-title: 'Limelight', cursive;
  --cinema-font-price: 'VT323', monospace;
  --cinema-font-body: 'Noto Sans TC', sans-serif;
}

body {
  margin: 0;
  padding: 0;
  font-family: var(--cinema-font-body) !important;
  background-color: #3b0918;
  /* Ultimate Velvet & Noise Texture */
  background-image: radial-gradient(rgba(0,0,0,0.2) 2px, transparent 2px),
                    radial-gradient(rgba(0,0,0,0.2) 2px, transparent 2px),
                    radial-gradient(circle, rgba(94, 11, 11, 0.4) 0%, rgba(59, 9, 24, 0.9) 100%);
  background-size: 20px 20px, 20px 20px, 100% 100%;
  background-position: 0 0, 10px 10px, 0 0;
  background-attachment: fixed;
  color: #fff;
}

.introjs-tooltip {
  background: var(--cinema-red) !important;
  border: 4px solid var(--cinema-gold) !important;
  box-shadow: 0 0 15px var(--cinema-gold) !important;
  border-radius: 12px !important;
  color: var(--cinema-gold-glow) !important;
  font-family: var(--cinema-font-body) !important;
}

.introjs-tooltiptext {
  font-family: var(--cinema-font-body) !important;
  font-weight: bold;
}

.introjs-arrow.top {
  border-bottom-color: var(--cinema-gold) !important;
}
.introjs-arrow.bottom {
  border-top-color: var(--cinema-gold) !important;
}

.introjs-button {
  background-color: var(--cinema-gold) !important;
  color: var(--cinema-red) !important;
  text-shadow: none !important;
  border: 1px solid #000 !important;
  border-radius: 4px !important;
  font-weight: bold;
}

.intro-help-button {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 1000;
  background: linear-gradient(135deg, var(--cinema-gold) 0%, #b8860b 100%);
  color: var(--cinema-red);
  border: 2px dashed var(--cinema-red);
  padding: 12px 24px;
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
  cursor: pointer;
  font-family: var(--cinema-font-title);
  font-size: 18px;
  border-radius: 8px;
  text-shadow: 1px 1px 0px rgba(255,255,255,0.4);
}
.intro-help-button:hover {
  background: linear-gradient(135deg, #f3e5ab 0%, var(--cinema-gold) 100%);
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.6);
}
</style>