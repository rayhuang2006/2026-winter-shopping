<template>
  <div class="product-list">
    <div class="sidebar velvet-curtain">
      <h3 class="category-title">{{ $t("ProductList.Categories") }}</h3>
      <ul>
        <li v-for="category in categories" :key="category" @click="goToCategory(category)">
          <span class="cat-paw-icon">🐾</span> {{ category }}
        </li>
      </ul>
    </div>
    <div class="main-content">
      <h2 class="main-title">{{ $t("ProductList.ProductList") }}</h2>
      <div class="search film-reel-search">
        <span class="search-icon">🔍🐾</span>
        <input type="text" v-model="searchQuery" placeholder="Search products..." />
      </div>
      <div class="products">
        <div v-for="(product, index) in filteredProducts" :key="product.id" class="product poster-card" :id="index === 0 ? 'step2-first-product' : undefined">
          <h3 class="poster-title">{{ product.name }}</h3>
          <p class="poster-desc">{{ product.desc }}</p>
          <div class="poster-image-container">
            <img :src="product.imageUrl" alt="Product Image" />
          </div>
          <div class="product-footer film-reel-bottom">
            <p class="product-price">${{ product.price }}</p>
            <button class="ticket-btn action-btn" v-if="role === 'admin'" @click="deleteProduct(product.id)">{{ $t("ProductList.Delete") }}</button>
            <button class="ticket-btn action-btn" v-else-if="isLoggedIn" @click="addToCart(product.id)">貓貓購票 (Paws & Buy)</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { isLoggedIn } from '../eventBus';

export default {
  setup() {
    const API_BASE_URL = process.env.VUE_APP_API_BASE_URL;
    const products = ref([]);
    const categories = ref([]);
    const selectedCategory = ref('');
    const searchQuery = ref('');
    const route = useRoute();
    const router = useRouter();
    const role = ref(localStorage.getItem('role') || '');

    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/product/list`, {
          credentials: 'include',
        });
        const data = await response.json();
        products.value = data;
        categories.value = ['All', ...new Set(data.map(product => product.category))];
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };

    const filterByCategory = (category) => {
      selectedCategory.value = category;
    };

    const addToCart = async (productId) => {
      const response = await fetch(`${API_BASE_URL}/cart/add`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ productId }),
      });
      const data = await response.json();
      if (!response.ok) {
        alert(data.error);
      }
    };

    const deleteProduct = async (productId) => {
      const response = await fetch(`${API_BASE_URL}/product/delete/${productId}`, {
        method: 'DELETE',
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        products.value = products.value.filter(product => product.id !== productId);
      } else {
        alert(data.error);
      }
    };

    const goToCategory = (category) => {
      if (category === 'All') {
        router.push('/products/list');
      } else {
        router.push(`/products/category/${category}`);
      }
    };

    onMounted(fetchProducts);

    const filteredProducts = computed(() => {
      const category = route.params.category || selectedCategory.value;
      let filtered = products.value;

      if (category && category !== 'All') {
        filtered = filtered.filter(product => product.category === category);
      }

      if (searchQuery.value) {
        filtered = filtered.filter(product => product.name.toLowerCase().includes(searchQuery.value.toLowerCase()));
      }

      return filtered;
    });

    return {
      products,
      categories,
      selectedCategory,
      searchQuery,
      filterByCategory,
      addToCart,
      deleteProduct,
      filteredProducts,
      goToCategory,
      role,
      isLoggedIn,
    };
  },
};
</script>

<style scoped>
.product-list {
  display: flex;
  padding: 20px;
}

/* Sidebar Velvet Curtain Style - Overridden to Lightweight */
.velvet-curtain {
  background: transparent;
  border-right: 1px solid rgba(212, 175, 55, 0.3);
  border-left: none;
  box-shadow: none;
  border-radius: 0;
  padding: 20px 30px 20px 0;
  color: var(--cinema-gold-glow);
}

.sidebar {
  width: 220px;
  margin-right: 40px;
}

.category-title {
  margin-bottom: 20px;
  font-family: var(--cinema-font-title);
  color: var(--cinema-gold-glow);
  text-shadow: 0 0 5px var(--cinema-gold);
  text-align: center;
  font-size: 1.5rem;
  border-bottom: 2px dashed var(--cinema-gold);
  padding-bottom: 10px;
}

.sidebar ul {
  list-style-type: none;
  padding: 0;
}

.sidebar li {
  margin-bottom: 20px;
  cursor: pointer;
  color: var(--cinema-gold-glow);
  font-family: var(--cinema-font-body);
  font-weight: bold;
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
}

.sidebar li:hover {
  text-decoration: none;
  transform: translateX(8px);
  color: #fff;
  text-shadow: 0 0 10px var(--cinema-gold), 0 0 20px #ffd700;
}

.cat-paw-icon {
  margin-right: 8px;
  font-size: 1.2rem;
  opacity: 0.8;
}

.main-content {
  flex: 1;
}

.main-title {
  font-family: var(--cinema-font-title);
  color: var(--cinema-gold);
  font-size: 2.5rem;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

/* Elegant Search Bar */
.film-reel-search {
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(212, 175, 55, 0.7);
  border-radius: 9999px;
  padding: 8px 20px;
  transition: all 0.3s;
}

.film-reel-search:focus-within {
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.4);
  background-color: rgba(0, 0, 0, 0.5);
}

.search-icon {
  margin-right: 12px;
  font-size: 1.5rem;
}

.search input {
  flex-grow: 1;
  padding: 8px;
  border: none;
  background: transparent;
  color: #fff;
  font-family: var(--cinema-font-body);
  font-size: 1.1rem;
  outline: none;
}

.search input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.products {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
}

/* Poster Card Style */
.poster-card {
  background: #1a1a1a;
  border: 4px solid var(--cinema-gold);
  outline: 2px solid var(--cinema-gold);
  outline-offset: -10px;
  border-radius: 4px;
  box-shadow: 0 40px 60px rgba(0, 0, 0, 0.8), /* Ambient widespread soft shadow */
              0 0 0 2px rgba(89, 13, 23, 0.9), /* Exterior sharp physical edge */
              inset 0 0 50px rgba(0, 0, 0, 0.95); /* Intense inner depth occlusion */
  padding: 20px;
  width: calc(33.333% - 30px);
  box-sizing: border-box;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.poster-card:hover {
  transform: translateY(-5px);
}

.poster-title {
  font-family: var(--cinema-font-title);
  color: var(--cinema-gold-glow);
  font-size: 1.4rem;
  margin-top: 0;
  margin-bottom: 10px;
}

.poster-desc {
  font-family: var(--cinema-font-body);
  color: #ccc;
  font-size: 0.9rem;
  margin-bottom: 15px;
  flex-grow: 1;
}

.poster-image-container {
  border: 2px solid #5e0b0b;
  padding: 2px;
  background: #000;
  margin-bottom: 15px;
}

.product img {
  max-width: 100%;
  height: auto;
  display: block;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}

.film-reel-bottom {
  padding-bottom: 15px;
  border-bottom: 15px dashed #000;
  border-image: repeating-linear-gradient(90deg, #111, #111 10px, #fff 10px, #fff 15px) 15;
}

.product-price {
  font-family: var(--cinema-font-price);
  font-size: 28px;
  color: #ff3b3b;
  text-shadow: 0 0 5px #ff3b3b;
  margin: 0;
}

/* Ticket Button Styling for Actions */
.action-btn {
  font-family: var(--cinema-font-title);
  background: var(--cinema-gold);
  color: var(--cinema-red);
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0,0,0,0.6);
  font-weight: bold;
  letter-spacing: 1px;
  border: 2px dashed #4a0404;
  padding: 10px 18px;
  background-image: radial-gradient(circle at 0 50%, transparent 4px, var(--cinema-gold) 5px),
                    radial-gradient(circle at 100% 50%, transparent 4px, var(--cinema-gold) 5px);
  background-size: 51% 100%;
  background-position: left, right;
  background-repeat: no-repeat;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.8), 0 8px 15px rgba(0,0,0,0.5);
  background-color: var(--cinema-gold-glow);
}
</style>