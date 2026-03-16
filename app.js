// 1. O'zgaruvchilarni e'lon qilamiz
let seconds = 0, minutes = 0, hours = 0;
let timerId = null;

// 2. Vaqtni formatlash funksiyasi (00:00:00 ko'rinishida)
function formatTime() {
  const pad = (num) => num.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

// 3. Har soniyada vaqtni yangilash
function updateTime() {
  seconds++;
  if (seconds === 60) { seconds = 0; minutes++; }
  if (minutes === 60) { minutes = 0; hours++; }
  console.clear(); // Konsolni tozalab, yangi vaqtni chiqarish
  console.log("Vaqt ketmoqda: " + formatTime());
}

// 4. Taymerni boshqarish funksiyalari
const startTimer = () => {
  if (!timerId) timerId = setInterval(updateTime, 1000);
};

const stopTimer = () => {
  clearInterval(timerId);
  timerId = null;
  console.log("To'xtatildi: " + formatTime());
};

// 5. Amalga oshirish (Simulyatsiya)
startTimer(); // Boshlash
setTimeout(stopTimer, 5000); // 5 soniyadan keyin to'xtatish

