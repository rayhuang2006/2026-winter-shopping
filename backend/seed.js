const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 連結到目前專案的 db
const dbPath = path.resolve(__dirname, 'shopping.db');
const db = new sqlite3.Database(dbPath);

console.log('連線至資料庫...');

db.serialize(() => {
  // 注意：雖然需求中有提到 description, image_url, stock
  // 但為了配合現有 Sequelize Model 與前端 vue 元件的顯示邏輯 (desc, imageUrl)，
  // 這裡調整為對應的欄位名稱以防止破圖或出現錯誤，並加入 createdAt 與 updatedAt。
  db.run(`
    CREATE TABLE IF NOT EXISTS Products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name VARCHAR(255),
      desc VARCHAR(255),
      price FLOAT,
      category VARCHAR(255),
      imageUrl VARCHAR(255),
      createdAt DATETIME,
      updatedAt DATETIME
    )
  `);

  console.log('清空目前的 Products 資料表...');
  db.run("DELETE FROM Products");

  const stmt = db.prepare(`
    INSERT INTO Products (name, desc, price, category, imageUrl, createdAt, updatedAt) 
    VALUES (?, ?, ?, ?, ?, datetime('now'), datetime('now'))
  `);

  const generatePicUrl = (seed) => `https://picsum.photos/seed/${seed}/400/300`;

  const products = [
    // 熱映電影
    {
      name: '貓眼看世界',
      desc: '靈感貓年度鉅獻，透過貓咪視角探索人類世界的奇妙電影。',
      price: 300,
      category: '熱映電影',
      imageUrl: generatePicUrl('cats_eye')
    },
    {
      name: '呼嚕呼嚕交響曲',
      desc: '獲獎無數的音樂紀錄片，深入解析各種貓咪呼嚕聲背後的情感。',
      price: 250,
      category: '熱映電影',
      imageUrl: generatePicUrl('purr')
    },
    {
      name: '飛天喵星人',
      desc: '科幻喜劇，講述三隻胖橘貓意外搭乘火箭前往火星展開救援任務的故事。',
      price: 320,
      category: '熱映電影',
      imageUrl: generatePicUrl('astro')
    },
    {
      name: '罐罐大作戰',
      desc: '動作大片，深夜時分，貓咪們如何突破重圍奪取最後一罐頂級鮪魚罐頭。',
      price: 280,
      category: '熱映電影',
      imageUrl: generatePicUrl('canwars')
    },

    // 影廳餐飲
    {
      name: '喵掌肉球拿鐵',
      desc: '濃郁咖啡配上細緻奶泡，表面撒上可可粉製成的可愛肉球圖案。',
      price: 120,
      category: '影廳餐飲',
      imageUrl: generatePicUrl('latte')
    },
    {
      name: '貓草風味特調冰茶',
      desc: '清涼解渴，獨家草本萃取，充滿獨特森林香氣的解膩好選擇。',
      price: 90,
      category: '影廳餐飲',
      imageUrl: generatePicUrl('tea')
    },
    {
      name: '酥脆小魚乾爆米花',
      desc: '影廳獨家特製，鹹甜交織的爆米花中混入香脆小魚乾，越吃越順口。',
      price: 150,
      category: '影廳餐飲',
      imageUrl: generatePicUrl('popcorn')
    },
    {
      name: '起司貓抓熱狗堡',
      desc: '濃郁起司醬淋在熱狗上，麵包表面有烤出的貓爪造型，飽足感十足。',
      price: 180,
      category: '影廳餐飲',
      imageUrl: generatePicUrl('hotdog')
    },

    // 專屬周邊
    {
      name: '靈感貓絨毛抱枕',
      desc: '柔軟舒適的絨毛抱枕，造型為影院吉祥物靈感貓，陪伴你看電影。',
      price: 590,
      category: '專屬周邊',
      imageUrl: generatePicUrl('pillow')
    },
    {
      name: '夜光貓眼帆布袋',
      desc: '簡約設計，黑暗中貓眼圖案會發出微光，實用又充滿神祕感。',
      price: 450,
      category: '專屬周邊',
      imageUrl: generatePicUrl('tote')
    },
    {
      name: '紀念票根收集冊',
      desc: '精裝收集冊，內頁有貓咪插畫，讓你珍藏每一次在靈感貓的回憶。',
      price: 350,
      category: '專屬周邊',
      imageUrl: generatePicUrl('book')
    },
    {
      name: '貓咪追劇專用毯',
      desc: '超柔絨毯，保暖透氣，上面印滿各種看電影的貓咪圖案。',
      price: 790,
      category: '專屬周邊',
      imageUrl: generatePicUrl('blanket')
    }
  ];

  console.log('開始寫入假資料...');
  products.forEach((p) => {
    stmt.run(p.name, p.desc, p.price, p.category, p.imageUrl);
  });
  
  stmt.finalize();
  console.log('寫入完成！總共寫入了 12 筆資料。');
});

db.close(() => {
  console.log('資料庫連線已關閉。');
});
