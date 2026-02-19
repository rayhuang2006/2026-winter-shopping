<template>
  <div class="login-container">
    <h2>{{ isRegistering ? $t("UserLogin.Register") : $t('UserLogin.Login') }}</h2>
    <form @submit.prevent="isRegistering ? register() : login()">
      <div class="form-group">
        <label for="username">{{ $t("UserLogin.username") }}</label>
        <input type="text" id="username" v-model="username" required />
      </div>
      <div class="form-group">
        <label for="password">{{ $t("UserLogin.password") }}</label>
        <input type="password" id="password" v-model="password" required />
      </div>
      <button type="submit" class="submit-button">{{ isRegistering ? $t("UserLogin.Register") : $t('UserLogin.Login') }}</button>
    </form>
    <button @click="toggleForm" class="toggle-button">{{ isRegistering ? $t('UserLogin.AlreadyHaveAccount') : $t('UserLogin.DontHaveAccount') }}</button>
    <div id="googleButton" class="google-button"></div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { isLoggedIn } from '../eventBus';

const CLIENT_ID = "873334368949-2fh00u2lq1v5ks9ae96bqdgmnq29opp6.apps.googleusercontent.com";

export default {
  setup() {
    const API_BASE_URL = process.env.VUE_APP_API_BASE_URL;
    const router = useRouter();
    const username = ref('');
    const password = ref('');
    const isRegistering = ref(false);

    const toggleForm = () => {
      isRegistering.value = !isRegistering.value;
    };

    const login = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: username.value, password: password.value }),
        });
        const data = await response.json();
        if (response.ok) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('username', username.value); 
          localStorage.setItem('role', data.role); 
          isLoggedIn.value = true; 
          router.push('/products/list');
        } else {
          alert(data.error);
        }
      } catch (error) {
        console.error('Error:', error);
      }
    };

    const register = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: username.value, password: password.value }),
        });
        const data = await response.json();
        if (response.ok) {
          alert('Registration successful');
          isRegistering.value = false; 
        } else {
          alert(data.error);
        }
      } catch (error) {
        console.error('Error:', error);
      }
    };

    const onLogin = async (res) => {
      try {
        const response = await fetch(`${API_BASE_URL}/verify-token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': 'http://localhost:8080' },
          body: JSON.stringify(res),
        });
        const data = await response.json();
        if (response.ok) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('username', data.name);
          localStorage.setItem('role', 'user'); 
          isLoggedIn.value = true;
          router.push('/products/list');
        } else {
          alert(data.error);
        }
      } catch (error) {
        console.error('Error:', error);
      }
    };

    onMounted(() => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: onLogin,
          cancel_on_tap_outside: true,
          context: 'signin',
        });

        window.google.accounts.id.renderButton(
          document.getElementById('googleButton'),
          { theme: 'outline', size: 'large' }
        );

        window.google.accounts.id.prompt();
      } else {
        console.error("Google API client library not loaded!");
      }
    });

    return {
      username,
      password,
      isRegistering,
      toggleForm,
      login,
      register,
    };
  },
};
</script>

<style scoped>
.login-container {
  max-width: 400px;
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

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #f5eeda;
  letter-spacing: 1px;
}

.form-group input {
  width: 100%;
  padding: 10px;
  background-color: rgba(0,0,0,0.5);
  border: 1px solid rgba(212, 175, 55, 0.5);
  border-radius: 4px;
  box-sizing: border-box;
  color: #f5eeda;
  font-family: var(--cinema-font-body);
  transition: all 0.3s ease;
}

.form-group input:focus {
  border-color: var(--cinema-gold);
  box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
  outline: none;
}

.submit-button, .toggle-button {
  font-family: var(--cinema-font-title);
  background: var(--cinema-gold);
  color: var(--cinema-red);
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0,0,0,0.6);
  font-weight: bold;
  letter-spacing: 1px;
  border: 2px dashed #4a0404;
  padding: 12px;
  background-image: radial-gradient(circle at 0 50%, transparent 4px, var(--cinema-gold) 5px),
                    radial-gradient(circle at 100% 50%, transparent 4px, var(--cinema-gold) 5px);
  background-size: 51% 100%;
  background-position: left, right;
  background-repeat: no-repeat;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  width: 100%;
  font-size: 1.1rem;
  margin-top: 15px;
}

.submit-button:hover, .toggle-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.8), 0 8px 15px rgba(0,0,0,0.5);
  background-color: var(--cinema-gold-glow);
}

.google-button {
  margin-top: 25px;
  display: flex;
  justify-content: center;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
}
</style>