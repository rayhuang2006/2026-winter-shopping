<template>
  <div class="game-container flex flex-col items-center justify-center min-h-screen">
    <h1 class="neon-title text-4xl mb-4 text-center">Sugar Rush Cinema</h1>
    <p class="score-display text-2xl mb-8">Score: <span>{{ score }}</span></p>

    <div class="grid-container">
      <div 
        v-for="candy in gridFlat" 
        :key="candy.id"
        class="candy-cell"
        :class="{'popping': candy.popping}"
        @click="handleCandyClick(candy.row, candy.col)"
      >
        <div class="candy-emoji" v-if="candy.type">{{ candy.type }}</div>
        <!-- Particle Effects -->
        <div class="particles" v-if="candy.popping">
          <div class="particle p1"></div>
          <div class="particle p2"></div>
          <div class="particle p3"></div>
          <div class="particle p4"></div>
          <div class="particle p5"></div>
          <div class="particle p6"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';

const CANDY_TYPES = ['🍬', '🍭', '🐾', '🐟', '⭐', '💎'];

export default {
  name: 'EasterEgg',
  setup() {
    const ROWS = 8;
    const COLS = 8;
    const score = ref(0);
    const grid = ref([]);

    let idCounter = 0;

    const createCandy = (r, c) => ({
      id: idCounter++,
      row: r,
      col: c,
      type: CANDY_TYPES[Math.floor(Math.random() * CANDY_TYPES.length)],
      popping: false
    });

    // Initialize Grid
    for (let r = 0; r < ROWS; r++) {
      const rowArr = [];
      for (let c = 0; c < COLS; c++) {
        rowArr.push(createCandy(r, c));
      }
      grid.value.push(rowArr);
    }

    const gridFlat = computed(() => {
      let flat = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          flat.push(grid.value[r][c]);
        }
      }
      return flat;
    });

    const handleCandyClick = (r, c) => {
      const targetCandy = grid.value[r][c];
      if (!targetCandy || targetCandy.popping) return;

      const type = targetCandy.type;
      const matched = [];
      const visited = new Set();

      const dfs = (row, col) => {
        if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return;
        const candy = grid.value[row][col];
        const key = `${row},${col}`;
        if (visited.has(key) || candy.popping || candy.type !== type) return;
        
        visited.add(key);
        matched.push(candy);

        dfs(row + 1, col);
        dfs(row - 1, col);
        dfs(row, col + 1);
        dfs(row, col - 1);
      };

      dfs(r, c);

      if (matched.length >= 3) {
        score.value += matched.length * 100;
        
        // Trigger popping animation
        matched.forEach(candy => candy.popping = true);
        
        // Wait for animation, then remove and apply gravity
        setTimeout(() => {
          applyGravity(matched);
        }, 300); // 300ms matches the animation duration
      }
    };

    const applyGravity = (matched) => {
      // Mark matched as empty temporarily
      matched.forEach(candy => {
        grid.value[candy.row][candy.col].type = null;
      });

      // Gravity: For each column, start from bottom
      for (let c = 0; c < COLS; c++) {
        let emptySpaces = 0;
        for (let r = ROWS - 1; r >= 0; r--) {
          if (grid.value[r][c].type === null) {
            emptySpaces++;
          } else if (emptySpaces > 0) {
            // Drop down existing candy
            const dropToRow = r + emptySpaces;
            grid.value[dropToRow][c].type = grid.value[r][c].type;
            grid.value[dropToRow][c].id = grid.value[r][c].id;
            // Clear current pos
            grid.value[r][c].type = null;
          }
        }
        
        // Fill top empty spaces with new random candies
        for (let r = 0; r < emptySpaces; r++) {
            grid.value[r][c].type = CANDY_TYPES[Math.floor(Math.random() * CANDY_TYPES.length)];
            grid.value[r][c].id = idCounter++;
            grid.value[r][c].popping = false;
        }
      }
      
      // Update logic rows/cols consistency
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          grid.value[r][c].row = r;
          grid.value[r][c].col = c;
          grid.value[r][c].popping = false;
        }
      }
    };

    return { gridFlat, score, handleCandyClick };
  }
};
</script>

<style scoped>
.game-container {
  padding: 40px;
  background-color: transparent; 
}

.neon-title {
  font-family: var(--cinema-font-title, 'Limelight');
  color: #fff;
  text-shadow: 0 0 5px #fff, 0 0 10px #ffd700, 0 0 20px #ffd700, 0 0 40px var(--cinema-red, #4a0404);
  letter-spacing: 3px;
}

.score-display {
  font-family: var(--cinema-font-price, 'VT323');
  color: #ff3b3b;
  text-shadow: 0 0 5px rgba(255, 59, 59, 0.5);
  font-size: 2.8rem;
  font-weight: bold;
}
.score-display span {
  color: #ffd700;
  text-shadow: 0 0 10px #d4af37;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(8, 60px);
  grid-template-rows: repeat(8, 60px);
  gap: 8px;
  background: rgba(42, 5, 16, 0.7);
  padding: 15px;
  border: 4px solid var(--cinema-gold, #d4af37);
  outline: 2px solid var(--cinema-gold, #d4af37);
  outline-offset: -10px;
  border-radius: 8px;
  box-shadow: 0 30px 60px rgba(0,0,0,0.8), inset 0 0 30px rgba(0,0,0,0.9);
}

.candy-cell {
  width: 60px;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  border-radius: 12px;
  background-color: transparent;
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s;
  position: relative;
}

.candy-cell:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: scale(1.15);
  z-index: 10;
}

.candy-emoji {
  font-size: 44px;
  filter: drop-shadow(0 6px 8px rgba(0,0,0,0.7));
  user-select: none;
  transition: transform 0.3s, opacity 0.3s;
}

.popping .candy-emoji {
  transform: scale(0);
  opacity: 0;
}

/* Particle Effects */
.particles {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background-color: #ffd700;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  opacity: 0;
  box-shadow: 0 0 10px #fff;
}

.popping .p1 { animation: shoot 0.3s ease-out forwards; transform-origin: center; --dx: -30px; --dy: -30px; background-color: #ff6b6b; }
.popping .p2 { animation: shoot 0.3s ease-out forwards; transform-origin: center; --dx: 30px; --dy: -30px; }
.popping .p3 { animation: shoot 0.3s ease-out forwards; transform-origin: center; --dx: -30px; --dy: 30px; }
.popping .p4 { animation: shoot 0.3s ease-out forwards; transform-origin: center; --dx: 30px; --dy: 30px; background-color: #ff6b6b;}
.popping .p5 { animation: shoot 0.3s ease-out forwards; transform-origin: center; --dx: 0px; --dy: -40px; }
.popping .p6 { animation: shoot 0.3s ease-out forwards; transform-origin: center; --dx: 0px; --dy: 40px; }

@keyframes shoot {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0); opacity: 0; }
}

/* General Layout Utilities */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.min-h-screen { min-height: 100vh; }
.mb-4 { margin-bottom: 1rem; }
.mb-8 { margin-bottom: 2rem; }
.text-center { text-align: center; }
</style>
