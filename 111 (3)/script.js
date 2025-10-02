// =====================
// Savol banklari
// =====================
const konstQuestions = [
  { q:"O‘zbekiston Konstitutsiyasi qachon qabul qilingan?", choices:["1990-yil","1991-yil","1992-yil","1993-yil"], answer:2 },
  { q:"O‘zbekiston Respublikasi Konstitutsiyasi nechanchi chaqiriq parlament tomonidan qabul qilingan?", choices:["1-chaqiriq","12-chaqiriq","10-chaqiriq","11-chaqiriq"], answer:1 },
  { q:"O‘zbekiston Konstitutsiyasining nechanchi moddasi davlat tili haqida?", choices:["2-modda","4-modda","6-modda","8-modda"], answer:1 },
  { q:"O‘zbekiston Respublikasida hokimiyatning nechta tarmog‘i mavjud?", choices:["2 ta","3 ta","4 ta","5 ta"], answer:1 },
  { q:"Prezident necha yilga saylanadi?", choices:["4 yil","5 yil","6 yil","7 yil"], answer:2 },
  { q:"O‘zbekiston davlat bayrog‘i qachon qabul qilingan?", choices:["1990-yil 18-noyabr","1991-yil 1-sentabr","1992-yil 8-dekabr","1993-yil 31-avgust"], answer:0 },
  { q:"O‘zbekiston Respublikasining poytaxti qaysi?", choices:["Buxoro","Samarqand","Toshkent","Xiva"], answer:2 },
  { q:"O‘zbekiston Respublikasining davlat madhiyasi qachon qabul qilingan?", choices:["1990-yil","1991-yil","1992-yil","1993-yil"], answer:2 },
  { q:"Konstitutsiyada nechta bo‘lim mavjud?", choices:["5 ta","6 ta","7 ta","8 ta"], answer:2 },
  { q:"O‘zbekiston mustaqillikka qachon erishgan?", choices:["1990-yil 18-noyabr","1991-yil 1-sentabr","1992-yil 8-dekabr","1993-yil 31-avgust"], answer:1 },
  { q:"O‘zbekiston Respublikasi davlat gerbi qachon qabul qilingan?", choices:["1991-yil 2-iyul","1992-yil 8-dekabr","1993-yil 31-avgust","1990-yil 18-noyabr"], answer:0 },
  { q:"Konstitutsiyaning asosiy vazifasi nima?", choices:["Qonunlarni bekor qilish","Jamiyatni boshqarish","Huquqiy asos yaratish","Iqtisodiyotni rivojlantirish"], answer:2 },
  { q:"Konstitutsiya nechanchi moddasida xalq davlat hokimiyatining birdan-bir manbai ekanligi belgilangan?", choices:["7-modda","10-modda","12-modda","5-modda"], answer:0 },
  { q:"O‘zbekiston Respublikasida davlat tili qaysi?", choices:["Rus tili","Ingliz tili","O‘zbek tili","Qoraqalpoq tili"], answer:2 },
  { q:"Qonun chiqaruvchi hokimiyat kimga tegishli?", choices:["Prezidentga","Oliy Majlisga","Vazirlar Mahkamasiga","Sud organlariga"], answer:1 }
];

const huquqQuestions = [
  { q:"Huquq nima?", choices:["Davlat qonunlari majmui","Jamiyatdagi tartib-qoidalar","Inson huquqlari","Davlatning irodasi"], answer:0 },
  { q:"Huquqning asosiy manbasi nima?", choices:["Odat","Qonun","Axloq","Urf-odat"], answer:1 },
  { q:"Huquqiy davlat deganda nimani tushunasiz?", choices:["Faqat qonunlar mavjud bo‘lgan davlat","Qonun ustuvor bo‘lgan davlat","Sud hokimiyati yo‘q davlat","Prezident boshqaradigan davlat"], answer:1 },
  { q:"Shaxsning asosiy huquqlari qayerda belgilangan?", choices:["Konstitutsiyada","Qonunlarda","Farmonlarda","Qoidalarda"], answer:0 },
  { q:"Insonning yashash huquqi qayerda kafolatlanadi?", choices:["Sud qarorida","Konstitutsiyada","Qonunda","Farmonda"], answer:1 },
  { q:"Huquqiy madaniyat nima?", choices:["Huquqlarni bilish va ularga amal qilish","Madaniyatni bilish","Odatlarni bilish","Qonunni yodlash"], answer:0 },
  { q:"Majburiyat nima?", choices:["Erkinlik","Qonuniy talab","Vazifa","Huquq"], answer:2 },
  { q:"Voyaga yetmaganlar uchun jinoiy javobgarlik necha yoshdan boshlanadi?", choices:["14 yosh","15 yosh","16 yosh","18 yosh"], answer:0 },
  { q:"Sud hokimiyati qanday vazifani bajaradi?", choices:["Qonun chiqaradi","Ijro etadi","Adolatni ta’minlaydi","Farmon chiqaradi"], answer:2 },
  { q:"Huquqbuzarlik nima?", choices:["Qonunga xilof xatti-harakat","Huquqiy madaniyat","Qonunlarni bajarish","Majburiyatni ado etish"], answer:0 },
  { q:"Inson huquqlari qachon tug‘iladi?", choices:["Voyaga yetganda","Tug‘ilganda","Pasport olganda","18 yoshda"], answer:1 },
  { q:"Konstitutsiyaviy huquqlar nechta turga bo‘linadi?", choices:["2","3","4","5"], answer:2 },
  { q:"Qaysi huquq siyosiy huquqqa kiradi?", choices:["Saylash huquqi","Ta’lim olish huquqi","Dam olish huquqi","Yashash huquqi"], answer:0 },
  { q:"Huquqiy ong nima?", choices:["Qonunlarni bilish va unga munosabat","Madaniyat","Odat","Huquqni buzish"], answer:0 },
  { q:"Huquqiy javobgarlik turlari nechta?", choices:["2","3","4","5"], answer:2 }
];

// =====================
// Global o‘zgaruvchilar
// =====================
let quiz = [];
let userAnswers = [];
let currentIndex = 0;
let userName = "";

// =====================
// Boshlash tugmasi
// =====================
document.getElementById("startBtn").addEventListener("click", () => {
  userName = document.getElementById("name").value.trim();
  const category = document.getElementById("category").value;

  if (!userName) {
    alert("Ismingizni kiriting!");
    return;
  }
  if (!category) {
    alert("Test turini tanlang!");
    return;
  }

  quiz = (category === "konst") ? konstQuestions : huquqQuestions;
  userAnswers = new Array(quiz.length).fill(null);
  currentIndex = 0;

  document.getElementById("userName").textContent = userName;
  document.getElementById("startScreen").classList.remove("active");
  document.getElementById("quizScreen").classList.add("active");

  renderQuestion();
});

// =====================
// Savol chiqarish
// =====================
function renderQuestion() {
  const q = quiz[currentIndex];
  document.getElementById("current").textContent = currentIndex + 1;
  document.getElementById("total").textContent = quiz.length;

  const percent = ((currentIndex + 1) / quiz.length) * 100;
  document.getElementById("progressFill").style.width = percent + "%";

  document.getElementById("qText").textContent = q.q;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.choices.forEach((choice, idx) => {
    const opt = document.createElement("div");
    opt.className = "option";
    opt.textContent = `${String.fromCharCode(65 + idx)}. ${choice}`;
    opt.dataset.idx = idx;

    if (userAnswers[currentIndex] === idx) {
      opt.classList.add("selected");
    }

    opt.addEventListener("click", () => {
      userAnswers[currentIndex] = idx;
      renderQuestion(); 
    });

    optionsDiv.appendChild(opt);
  });

  // Tugmalar boshqaruvi
  document.getElementById("prevBtn").style.display = currentIndex > 0 ? "inline-block" : "none";
  document.getElementById("nextBtn").style.display = (currentIndex < quiz.length - 1) ? "inline-block" : "none";
  document.getElementById("skipBtn").style.display = (currentIndex < quiz.length - 1) ? "inline-block" : "none";
  document.getElementById("finishBtn").style.display = currentIndex === quiz.length - 1 ? "inline-block" : "none";
}

// =====================
// Tugmalar
// =====================
document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (userAnswers[currentIndex] === null) {
    alert("Avval javob tanlang!");
    return;
  }
  if (currentIndex < quiz.length - 1) {
    currentIndex++;
    renderQuestion();
  }
});

document.getElementById("skipBtn").addEventListener("click", () => {
  if (currentIndex < quiz.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    alert("Bu oxirgi savol!");
  }
});

document.getElementById("finishBtn").addEventListener("click", () => {
  if (userAnswers[currentIndex] === null) {
    alert("Oxirgi savolga ham javob bering!");
    return;
  }
  showResult();
});

// =====================
// Natijani ko‘rsatish
// =====================
function showResult() {
  let correct = 0;
  const detailsDiv = document.getElementById("details");
  detailsDiv.innerHTML = "";

  quiz.forEach((q, i) => {
    const userAns = userAnswers[i];
    const isCorrect = userAns === q.answer;
    if (isCorrect) correct++;

    const yourAnswer = userAns !== null 
      ? `${String.fromCharCode(65 + userAns)}. ${q.choices[userAns]}` 
      : "Tanlanmagan";

    const correctAnswer = `${String.fromCharCode(65 + q.answer)}. ${q.choices[q.answer]}`;

    const block = document.createElement("div");
    block.className = "detail";
    block.innerHTML = `
      <p><strong>${i + 1}. ${q.q}</strong></p>
      <p>Siz: ${yourAnswer}</p>
      <p>To‘g‘ri javob: ${correctAnswer}</p>
    `;
    detailsDiv.appendChild(block);
  });

  document.getElementById("scoreNum").textContent = `${correct} / ${quiz.length}`;
  document.getElementById("summary").textContent = `Siz ${quiz.length} ta savoldan ${correct} tasiga to‘g‘ri javob berdingiz.`;

  document.getElementById("quizScreen").classList.remove("active");
  document.getElementById("resultScreen").classList.add("active");
}

// =====================
// Qayta boshlash
// =====================
document.getElementById("restartBtn").addEventListener("click", () => {
  document.getElementById("resultScreen").classList.remove("active");
  document.getElementById("startScreen").classList.add("active");
  document.getElementById("name").value = "";
  document.getElementById("category").value = "";
});

// =====================
// DOCX yuklash
// =====================
function ensureDocxLoaded() {
  if (window.docx) return Promise.resolve(window.docx);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://unpkg.com/docx@8.3.0/build/index.umd.js";
    s.onload = () => resolve(window.docx);
    s.onerror = () => reject(new Error("docx yuklanmadi"));
    document.head.appendChild(s);
  });
}

document.getElementById("downloadDocx").addEventListener("click", async () => {
  try {
    const { Document, Packer, Paragraph, TextRun } = await ensureDocxLoaded();

    const children = [
      new Paragraph({ children: [new TextRun({ text: `Test natijasi: ${userName}`, bold: true, size: 28 })] }),
      new Paragraph({ text: "" })
    ];

    quiz.forEach((q, i) => {
      const userAns = userAnswers[i];
      const yourAnswer = userAns !== null ? q.choices[userAns] : "Tanlanmagan";
      const correctAnswer = q.choices[q.answer];

      children.push(new Paragraph({ text: `${i + 1}. ${q.q}` }));
      children.push(new Paragraph({ text: `   Sizning javobingiz: ${yourAnswer}` }));
      children.push(new Paragraph({ text: `   To‘g‘ri javob: ${correctAnswer}` }));
      children.push(new Paragraph({ text: "" }));
    });

    const doc = new Document({ sections: [{ children }] });
    const blob = await Packer.toBlob(doc);

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `natija_${userName || "foydalanuvchi"}.docx`;
    a.click();
    URL.revokeObjectURL(a.href);
  } catch (err) {
    alert("Docx yaratishda xato: " + err.message);
  }
});
