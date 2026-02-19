<template>
  <div class="shopping-cart">
    <h2>{{ $t("ShoppingCart.Title") }}</h2>
    <div v-if="cartItems.length === 0">
      <p>{{ $t("ShoppingCart.Empty") }}</p>
    </div>
    <div v-else>
      <ul class="cart-items">
        <li v-for="item in cartItems" :key="item.productId" class="cart-item">
          <div class="item-details">
            <h3>{{ item.Product.name }}</h3>
            <p>{{ $t("ShoppingCart.Price") }}{{ item.Product.price }}</p>
            <p>{{ $t("ShoppingCart.Quantity") }}{{ item.quantity }}</p>
          </div>
          <button @click="removeFromCart(item.productId)" class="remove-button">{{ $t("ShoppingCart.Remove") }}</button>
        </li>
      </ul>
      <p class="total-price">{{ $t("ShoppingCart.Total") }}{{ totalPrice }}</p>
      <button class="checkout-button" @click="checkout">{{ $t("ShoppingCart.Checkout") }}</button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';

export default {
  setup() {
    const cartItems = ref([]);
    const API_BASE_URL = process.env.VUE_APP_API_BASE_URL;

    const fetchCartItems = async () => {
      const response = await fetch(`${API_BASE_URL}/cart/list`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();

      if (Array.isArray(data)) {
        cartItems.value = data;  
      } else {
        console.error('Unexpected data format:', data);
      }
    };

    const removeFromCart = async (productId) => {
      const response = await fetch(`${API_BASE_URL}/cart/del`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ productId }),
      });

      if (response.ok) {
        cartItems.value = cartItems.value.filter(item => item.productId !== productId);
      } else {
        const data = await response.json();
        alert(data.error);
      }
    };

    const checkout = async () => {
      const response = await fetch(`${API_BASE_URL}/cart/checkout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        alert('Checkout successful');
        cartItems.value = [];
      } else {
        const data = await response.json();
        alert(`Checkout failed: ${data.error}`);
      }
    };

    const totalPrice = computed(() => {
      return cartItems.value.reduce((total, item) => total + item.Product.price * item.quantity, 0);
    });

    onMounted(fetchCartItems);

    return {
      cartItems,
      removeFromCart,
      checkout,
      totalPrice,
    };
  },
};
</script>

<style scoped>
.shopping-cart {
  max-width: 800px;
  margin: 50px auto;
  padding: 30px;
  background-color: rgba(42, 5, 16, 0.9);
  color: #f5eeda;
  border: 4px solid var(--cinema-gold);
  outline: 2px solid var(--cinema-gold);
  outline-offset: -10px;
  border-radius: 4px;
  box-shadow: 0 40px 60px rgba(0, 0, 0, 0.8), inset 0 0 50px rgba(0, 0, 0, 0.95);
  font-family: var(--cinema-font-body);
}

h2 {
  text-align: center;
  margin-bottom: 25px;
  font-family: var(--cinema-font-title);
  color: var(--cinema-gold-glow);
  text-shadow: 0 0 5px var(--cinema-gold);
  font-size: 2rem;
}

.cart-items {
  list-style-type: none;
  padding: 0;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px dashed rgba(212, 175, 55, 0.5);
  padding: 15px 0;
}

.item-details {
  flex-grow: 1;
}

.cart-item h3 {
  margin: 0;
  color: var(--cinema-gold-glow);
  font-family: var(--cinema-font-title);
}

.cart-item p {
  margin: 5px 0;
  color: #ccc;
}

.remove-button {
  padding: 5px 12px;
  background-color: #8c1e1e;
  color: #fff;
  border: 1px dashed #f5eeda;
  border-radius: 4px;
  cursor: pointer;
  font-family: var(--cinema-font-body);
  transition: all 0.2s;
}

.remove-button:hover {
  background-color: #ff3b3b;
}

.total-price {
  text-align: right;
  font-size: 24px;
  font-weight: bold;
  margin-top: 20px;
  color: #ff3b3b;
  text-shadow: 0 0 5px rgba(255, 59, 59, 0.5);
  font-family: var(--cinema-font-price);
}

.checkout-button {
  width: 100%;
  padding: 12px;
  background: var(--cinema-gold);
  color: var(--cinema-red);
  border: none;
  border-radius: 0;
  cursor: pointer;
  font-size: 1.2rem;
  margin-top: 25px;
  font-family: var(--cinema-font-title);
  font-weight: bold;
  letter-spacing: 1px;
  border: 2px dashed #4a0404;
  background-image: radial-gradient(circle at 0 50%, transparent 4px, var(--cinema-gold) 5px),
                    radial-gradient(circle at 100% 50%, transparent 4px, var(--cinema-gold) 5px);
  background-size: 51% 100%;
  background-position: left, right;
  background-repeat: no-repeat;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.checkout-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.8), 0 8px 15px rgba(0,0,0,0.5);
  background-color: var(--cinema-gold-glow);
}
</style>