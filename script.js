// بيانات الأركان: عدّل الجمل أو ضيف جمل جديدة من هنا
const pillars = [
  { title: "الشَّهَادَتَانِ", icon: "☝️", color: "#2a9d8f", lines: [
    "الرُّكْنُ الأَوَّلُ هُوَ الشَّهَادَتَانِ.",
    "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ.",
    "اللهُ وَاحِدٌ، وَهُوَ الَّذِي خَلَقَنَا." ] },
  { title: "الصَّلَاةُ", icon: "🕌", color: "#3a6ea5", lines: [
    "الرُّكْنُ الثَّانِي هُوَ إِقَامُ الصَّلَاةِ.",
    "نُصَلِّي خَمْسَ صَلَوَاتٍ فِي اليَوْمِ وَاللَّيْلَةِ.",
    "الفَجْرُ، وَالظُّهْرُ، وَالعَصْرُ، وَالمَغْرِبُ، وَالعِشَاءُ.",
    "نَتَوَضَّأُ قَبْلَ الصَّلَاةِ." ] },
  { title: "الزَّكَاةُ", icon: "🤲", color: "#e76f51", lines: [
    "الرُّكْنُ الثَّالِثُ هُوَ إِيتَاءُ الزَّكَاةِ.",
    "يُعْطِي المُسْلِمُ الغَنِيُّ جُزْءًا مِنْ مَالِهِ لِلْمُحْتَاجِينَ.",
    "الزَّكَاةُ تُعَلِّمُنَا الرَّحْمَةَ وَمُسَاعَدَةَ الآخَرِينَ." ] },
  { title: "صَوْمُ رَمَضَانَ", icon: "🌙", color: "#6d597a", lines: [
    "الرُّكْنُ الرَّابِعُ هُوَ صَوْمُ رَمَضَانَ.",
    "نَصُومُ مِنْ طُلُوعِ الفَجْرِ إِلَى غُرُوبِ الشَّمْسِ.",
    "الأَطْفَالُ يَتَدَرَّبُونَ عَلَى الصِّيَامِ بِالتَّدْرِيجِ." ] },
  { title: "حَجُّ البَيْتِ", icon: "🕋", color: "#b08900", lines: [
    "الرُّكْنُ الخَامِسُ هُوَ حَجُّ البَيْتِ لِمَنِ اسْتَطَاعَ.",
    "الكَعْبَةُ المُشَرَّفَةُ فِي مَكَّةَ المُكَرَّمَةِ.",
    "يَطُوفُ الحُجَّاجُ حَوْلَ الكَعْبَةِ سَبْعَ مَرَّاتٍ." ] }
];

const main = document.getElementById("pillars");
pillars.forEach(p => {
  const section = document.createElement("section");
  section.style.setProperty("--color", p.color);
  section.innerHTML = `<h2><span aria-hidden="true">${p.icon}</span>${p.title}</h2>` +
    p.lines.map(t => `<button type="button" class="say">${t}</button>`).join("");
  main.appendChild(section);
});

const notice = document.getElementById("notice");
const synth = window.speechSynthesis;
let current = null; // نحتفظ بالجملة الحالية

function showNotice(text) {
  notice.textContent = text;
  notice.hidden = false;
}

function clearHighlight() {
  document.querySelectorAll(".speaking").forEach(el => el.classList.remove("speaking"));
}

function speak(button) {
  if (!synth) return showNotice("المتصفح لا يدعم القراءة الصوتية، جرّب Chrome أو Edge.");
  synth.cancel();
  clearHighlight();

  current = new SpeechSynthesisUtterance(button.textContent.replace("ﷺ", "صلى الله عليه وسلم"));
  current.lang = "ar-SA";
  current.rate = 0.8; // سرعة هادئة للأطفال

  const voices = synth.getVoices();
  const arabic = voices.find(v => v.lang.toLowerCase().startsWith("ar"));
  if (arabic) {
    current.voice = arabic;
    notice.hidden = true;
  } else if (voices.length) {
    showNotice("لا يوجد صوت عربي على هذا الجهاز. أضفه من إعدادات اللغة ثم أعد فتح المتصفح.");
  }

  button.classList.add("speaking");
  current.onend = current.onerror = () => button.classList.remove("speaking");
  synth.speak(current);
}

document.addEventListener("click", e => {
  const button = e.target.closest(".say");
  if (button) speak(button);
});

document.getElementById("stop").addEventListener("click", () => {
  if (synth) synth.cancel();
  clearHighlight();
});

if (synth) synth.getVoices(); // تحميل الأصوات مبكرًا
