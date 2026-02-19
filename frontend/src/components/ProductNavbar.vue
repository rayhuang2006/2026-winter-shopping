<template>
  <nav class="navbar">
    <div class="navbar-brand marquee-border">
      <router-link to="/" style="display: flex; align-items: center; text-decoration: none;">
        <img src="@/assets/logo2.png" alt="Logo" class="logo" />
      </router-link>
      <router-link to="/hidden-game" style="text-decoration: none;">
        <span class="navbar-title marquee-text">{{$t('ProductNavbar.Title')}}</span>
      </router-link>
    </div>
    <div class="navbar-menu">
      <div id="step1-account" class="account-area">
        <span class="golden-text" v-if="isLoggedIn">{{$t('ProductNavbar.Username')}}{{ username }}</span>
        <span class="golden-text" v-if="isLoggedIn">{{ $t('ProductNavbar.Role')}}{{ role }}</span>
        <button class="ticket-btn" v-if="!isLoggedIn" @click="goToLogin">{{ $t('ProductNavbar.SignIn') }}</button>
        <button class="ticket-btn" v-else @click="signOut">{{ $t('ProductNavbar.SignOut') }}</button>
      </div>
      <div id="step3-cart" class="cart-container" @mouseover="showCartPreview" @mouseleave="hideCartPreview">
        <button v-if="role !== 'admin'" @click="goToCart" class="cart-button round-ticket-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style="margin-bottom: 2px;">
            <path d="M12 8.5C13.5 8.5 15 10 15 12C15 14.5 13 18 12 18C11 18 9 14.5 9 12C9 10 10.5 8.5 12 8.5ZM7 7.5C8 7.5 9 8.5 9 9.5C9 10.5 8 12 7 12C5.5 12 4.5 10.5 4.5 9C4.5 8 5.5 7.5 7 7.5ZM17 7.5C18.5 7.5 19.5 8 19.5 9C19.5 10.5 18.5 12 17 12C16 12 15 10.5 15 9.5C15 8.5 16 7.5 17 7.5ZM9 4.5C10 4.5 11 5.5 11 6.5C11 7.5 10 9 9 9C7.5 9 6.5 7.5 6.5 6C6.5 5 7.5 4.5 9 4.5ZM15 4.5C16.5 4.5 17.5 5 17.5 6C17.5 7.5 16.5 9 15 9C14 9 13 7.5 13 6.5C13 5.5 14 4.5 15 4.5Z"/>
          </svg>
          {{ $t('ProductNavbar.Cart') }}
          <span v-if="cartItems.length > 0" class="cart-badge">{{ cartItems.length }}</span>
        </button>
        <div v-if="isCartPreviewVisible" class="cart-preview">
          <ul v-if="cartItems.length > 0">
            <li v-for="item in cartItems" :key="item.productId">
              <div class="cart-item">
                <span class="item-name">{{ item.Product.name }}</span>
                <span class="item-quantity">{{ item.quantity }}</span>
              </div>
            </li>
          </ul>
            <p v-else style="color: var(--cinema-red); font-weight: bold;">{{ $t('ProductNavbar.EmptyCart') }}</p>
        </div>
      </div>
      <button class="clapperboard-btn" v-if="role === 'admin'" @click="goToAddProduct">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style="margin-right: 4px; vertical-align: top;">
          <path d="M4 6V18C4 19.1 4.9 20 6 20H18C19.1 20 20 19.1 20 18V6C20 4.9 19.1 4 18 4H6C4.9 4 4 4.9 4 6ZM6 6H8L10 10H8L6 6ZM10 6H12L14 10H12L10 6ZM14 6H16L18 10H16L14 6Z"/>
        </svg>{{ $t('ProductNavbar.Add') }}
      </button>
      <button class="ticket-btn" @click="goToProductList">{{ $t('ProductNavbar.Home') }}</button>
      <img :src="localeImage" alt="locale" @click="changeLanguage" class="locale-image"/>
    </div>
  </nav>
</template>

<script>
import { useRouter } from 'vue-router';
import { isLoggedIn } from '../eventBus';
import { useI18n } from 'vue-i18n';
import { ref, watch, computed, onMounted } from 'vue';

export default {
  setup() {
    const router = useRouter();
    const username = ref(localStorage.getItem('username') || '');
    const role = ref(localStorage.getItem('role') || '');
    const { locale } = useI18n();
    const localeImage = computed(() => require(`@/assets/${locale.value}.png`));
    const isCartPreviewVisible = ref(false);
    const cartItems = ref([]);

    watch(isLoggedIn, (newVal) => {
      if (newVal) {
        username.value = localStorage.getItem('username') || '';
        role.value = localStorage.getItem('role') || '';
      } else {
        username.value = '';
        role.value = '';
      }
    });

    const fetchCartItems = async () => {
      const API_BASE_URL = process.env.VUE_APP_API_BASE_URL;
      const response = await fetch(`${API_BASE_URL}/cart/list`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      cartItems.value = data;
    };

    const showCartPreview = () => {
      fetchCartItems();
      isCartPreviewVisible.value = true;
    };

    const hideCartPreview = () => {
      isCartPreviewVisible.value = false;
    };

    const changeLanguage = () => {
      locale.value = locale.value === "zh" ? "en" : "zh"; // Toggle between `zh` and `en`
      localStorage.setItem("user-locale", locale.value); // Save language to localStorage
    };

    const goToLogin = () => {
      router.push('/login');
    };

    const signOut = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      localStorage.removeItem('role');
      isLoggedIn.value = false; 
      router.push('/products/list');
    };

    const goToCart = () => {
      router.push('/cart');
    };

    const goToAddProduct = () => {
      router.push('/products/add');
    };

    const goToProductList = () => {
      router.push('/products/list');
    };

    onMounted(fetchCartItems);

    return {
      isLoggedIn,
      username,
      role,
      goToLogin,
      signOut,
      goToCart,
      goToAddProduct,
      goToProductList,
      localeImage,
      changeLanguage,
      isCartPreviewVisible,
      cartItems,
      showCartPreview,
      hideCartPreview,
    };
  },
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background-color: #111;
  color: #fff;
  border-bottom: 3px solid var(--cinema-gold);
  box-shadow: 0 4px 15px rgba(0,0,0,0.8);
}

.marquee-border {
  border: 2px dashed var(--cinema-gold);
  padding: 5px 15px;
  background: var(--cinema-red);
  box-shadow: inset 0 0 10px #000, 0 0 10px var(--cinema-gold-glow);
  border-radius: 8px;
}

.navbar-brand {
  display: flex;
  align-items: center;
}

.logo {
  width: 40px;
  height: 40px;
  margin-right: 10px;
}

.navbar-title {
  color: #fff;
  text-decoration: none;
  font-family: var(--cinema-font-title);
  font-size: 2.2rem;
  letter-spacing: 2px;
  /* Glowing Neon Effect */
  text-shadow: 0 0 5px #fff,
               0 0 10px #ffd700, 
               0 0 20px #ffd700, 
               0 0 30px #d4af37, 
               0 0 40px var(--cinema-red);
}

.navbar-menu {
  display: flex;
  align-items: center;
}

.navbar-menu span {
  margin-right: 15px;
}

.account-area {
  display: flex;
  align-items: center;
}

.navbar-menu button {
  margin-right: 10px;
  position: relative;
}

.golden-text {
  color: var(--cinema-gold-glow);
  font-family: var(--cinema-font-body);
  font-weight: bold;
}

.ticket-btn, .round-ticket-btn, .clapperboard-btn {
  font-family: var(--cinema-font-title);
  background: var(--cinema-gold);
  color: var(--cinema-red);
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0,0,0,0.5);
  font-weight: bold;
  letter-spacing: 1px;
  transition: all 0.2s ease-in-out;
}
.ticket-btn {
  border: 1px dashed #111;
  padding: 8px 15px;
  background-image: radial-gradient(circle at 0 50%, transparent 4px, var(--cinema-gold) 5px),
                    radial-gradient(circle at 100% 50%, transparent 4px, var(--cinema-gold) 5px);
  background-size: 51% 100%;
  background-position: left, right;
  background-repeat: no-repeat;
}
.ticket-btn:hover, .round-ticket-btn:hover, .clapperboard-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 15px rgba(212, 175, 55, 0.6), 0 0 15px rgba(212, 175, 55, 0.4);
  background-color: var(--cinema-gold-glow);
}

.round-ticket-btn {
  border-radius: 50%;
  width: 60px;
  height: 60px;
  border: 2px dotted #111;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 0.8rem;
  padding: 0;
}
.round-ticket-btn svg { margin-bottom: 2px !important; margin-right: 0px !important; }

.clapperboard-btn {
  padding: 8px 15px;
  background: repeating-linear-gradient(45deg, #111, #111 8px, #fff 8px, #fff 16px);
  color: var(--cinema-gold);
  text-shadow: 1px 1px 2px #000;
  border: 2px solid #111;
  border-radius: 4px;
}

.locale-image {
  width: 30px;
  height: 30px;
  cursor: pointer;
  margin-left: 10px;
}

.cart-container {
  position: relative;
}

.cart-preview {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: var(--cinema-gold-glow);
  color: var(--cinema-red);
  border: 4px solid var(--cinema-gold);
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
  padding: 15px;
  z-index: 1000;
  width: 250px;
  font-family: var(--cinema-font-body);
}

.cart-preview ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.cart-preview li {
  margin-bottom: 10px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-name {
  font-weight: bold;
}

.item-quantity {
  background-color: #f0f0f0;
  border-radius: 5px;
  padding: 2px 5px;
}

.cart-preview p {
  text-align: center;
  font-weight: bold;
  color: #555;
}

.cart-badge {
  position: absolute;
  top: -10px;
  right: -20px;
  background-color: red;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>