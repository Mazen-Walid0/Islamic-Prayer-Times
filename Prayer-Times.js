// =============================
// Cities by country (Arabic names + English values)
// =============================
const countriesCities = {
  // Egypt
  "Egypt": [
    "القاهرة", "الإسكندرية", "الجيزة", "بورسعيد", "السويس",
    "المنصورة", "طنطا", "أسيوط", "الأقصر", "أسوان",
    "قنا", "سوهاج", "بني سويف", "المنيا", "الفيوم",
    "مرسى مطروح", "دمنهور", "شبين الكوم", "الأحمـرية", "الزقازيق",
    "دراجـل", "السويس", "العريش", "شرم الشيخ", "الطور"
  ],
  "Egyptvalue": [
    "Cairo", "Alexandria", "Giza", "Port Said", "Suez",
    "Mansoura", "Tanta", "Asyut", "Luxor", "Aswan",
    "Qena", "Sohag", "Beni Suef", "Minya", "Faiyum",
    "Marsa Matruh", "Damanhur", "Shebin El Kom", "Al-Amiriya", "Zagazig",
    "Darajil", "Suez", "Arish", "Sharm El Sheikh", "El Tor"
  ],

  // Saudi Arabia
  "Saudi Arabia": [
    "الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام",
    "الطائف", "تبوك", "الباحة", "أبها", "جازان",
    "الخبر", "خرميش", "القصيم", "حائل", "حفر الباطن",
    "ينبع", "نجران", "بريدة", "خميس مشيط", "عرعر"
  ],
  "Saudi Arabiavalue": [
    "Riyadh", "Jeddah", "Mecca", "Medina", "Dammam",
    "Taif", "Tabuk", "Al Bahah", "Abha", "Jazan",
    "Khobar", "Khurmaish", "Al Qassim", "Hail", "Hafr Al-Batin",
    "Yanbu", "Najran", "Buraydah", "Khamis Mushait", "Arar"
  ],

  // United Arab Emirates
  "United Arab Emirates": [
    "أبوظبي", "دبي", "الشارقة", "العين", "رأس الخيمة",
    "الفجيرة", "أم القيوين"
  ],
  "United Arab Emiratesvalue": [
    "Abu Dhabi", "Dubai", "Sharjah", "Al Ain", "Ras Al Khaimah",
    "Fujairah", "Umm Al Quwain"
  ],

  // Kuwait
  "Kuwait": ["الكويت"],
  "Kuwaitvalue": ["Kuwait City"],

  // Oman
  "Oman": ["مسقط", "صلالة", "نزوى", "صحار", "صور"],
  "Omanvalue": ["Muscat", "Salalah", "Nizwa", "Sohar", "Sur"],

  // Qatar
  "Qatar": ["الدوحة", "الريان", "الوكرة"],
  "Qatarvalue": ["Doha", "Al Rayyan", "Al Wakrah"],

  // Bahrain
  "Bahrain": ["المنامة", "المحرق"],
  "Bahrainvalue": ["Manama", "Muharraq"],

  // Jordan
  "Jordan": ["عمان", "إربد", "الزرقاء", "العقبة", "الكرك"],
  "Jordanvalue": ["Amman", "Irbid", "Zarqa", "Aqaba", "Karak"],

  // Palestine
  "Palestine": ["القدس", "غزة", "رام الله", "نابلس", "الخليل"],
  "Palestinevalue": ["Jerusalem", "Gaza", "Ramallah", "Nablus", "Hebron"],

  // Iraq
  "Iraq": ["بغداد", "البصرة", "النجف", "كركوك", "الموصل", "أربيل"],
  "Iraqvalue": ["Baghdad", "Basra", "Najaf", "Kirkuk", "Mosul", "Erbil"],

  // Syria
  "Syria": ["دمشق", "حلب", "حمص", "اللاذقية", "حماة"],
  "Syriavalue": ["Damascus", "Aleppo", "Homs", "Latakia", "Hama"],

  // Lebanon
  "Lebanon": ["بيروت", "طرابلس", "صيدا", "صور", "بعلبك"],
  "Lebanonvalue": ["Beirut", "Tripoli", "Sidon", "Tyre", "Baalbek"],

  // Morocco
  "Morocco": ["الرباط", "الدار البيضاء", "مراكش", "فاس", "أغادير", "وجدة"],
  "Moroccovalue": ["Rabat", "Casablanca", "Marrakech", "Fes", "Agadir", "Oujda"],

  // Algeria
  "Algeria": ["الجزائر", "وهران", "قسنطينة", "عنابة", "سطيف"],
  "Algeriavalue": ["Algiers", "Oran", "Constantine", "Annaba", "Setif"],

  // Tunisia
  "Tunisia": ["تونس", "صفاقس", "سوسة", "قفصة", "بنزرت"],
  "Tunisiavalue": ["Tunis", "Sfax", "Sousse", "Gafsa", "Bizerte"],

  // Libya
  "Libya": ["طرابلس", "بنغازي", "مصراتة", "سبها"],
  "Libyavalue": ["Tripoli", "Benghazi", "Misrata", "Sabha"],

  // Sudan
  "Sudan": ["الخرطوم", "أم درمان", "بورتسودان"],
  "Sudanvalue": ["Khartoum", "Omdurman", "Port Sudan"],

  // Yemen
  "Yemen": ["صنعاء", "عدن", "تعز", "الحديدة", "إب"],
  "Yemenvalue": ["Sanaa", "Aden", "Taiz", "Al Hudaydah", "Ibb"]
};

// =============================
// Prayer calculation methods by country
// =============================
const countryMethods = {
  "Egypt": 8,
  "Saudi Arabia": 5,
  "United Arab Emirates": 4,
  "Kuwait": 4,
  "Oman": 4,
  "Qatar": 4,
  "Bahrain": 4,
  "Jordan": 2,
  "Palestine": 4,
  "Iraq": 4,
  "Syria": 4,
  "Lebanon": 4,
  "Morocco": 3,
  "Algeria": 3,
  "Tunisia": 3,
  "Libya": 3,
  "Sudan": 4,
  "Yemen": 4
};

// =============================
// Default country setup
// =============================
let defaultCountry = document.querySelector(".country-and-date .country option");
let defaultCities = countriesCities[defaultCountry.value];
let defaultValues = countriesCities[defaultCountry.value + "value"];

let countrySelect = document.querySelector(".country-and-date .country");
let citySelect = document.querySelector(".country-and-date .city");

localStorage.setItem("country", defaultCountry.value);
citySelect.innerHTML = "";

defaultCities.forEach((city, index) => {
  citySelect.innerHTML += `<option value="${defaultValues[index]}">${city}</option>`;
});

let showCountry = document.querySelector(".show-country");
localStorage.setItem("city", document.querySelector(".city option").value);
let countryMethod = localStorage.getItem("country");
localStorage.setItem("method", countryMethods[countryMethod] || 4);
showCountry.innerHTML = document.querySelector(".city option").innerHTML;

// =============================
// Country & City change events
// =============================
countrySelect.addEventListener("change", (e) => {
  const selectedCountry = e.target.value;
  const cityOptions = countriesCities[selectedCountry];
  const cityValues = countriesCities[selectedCountry + "value"];
  citySelect.innerHTML = "";
  localStorage.setItem("country", selectedCountry);
  localStorage.setItem("method", countryMethods[selectedCountry] || 4);
  cityOptions.forEach((city, index) => {
    citySelect.innerHTML += `<option value="${cityValues[index]}">${city}</option>`;
  });
  prayerTime();
});

citySelect.addEventListener("change", (e) => {
  const selectedCity = e.target.options[e.target.selectedIndex].text;
  localStorage.setItem("city", e.target.value);
  showCountry.innerHTML = selectedCity;
  prayerTime();
});

// =============================
// Dates (Hijri & Gregorian)
// =============================
let today = new Date();
let showDateHijri = document.querySelector(".date-hijry");
showDateHijri.innerHTML = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
}).format(today);

let showDateGregorian = document.querySelector(".date-gregorian");
showDateGregorian.innerHTML = today.toLocaleDateString("ar-EG", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
}) + " م";

// =============================
// Digital Clock
// =============================
let hourNow = document.querySelector(".hour span");

function updateClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? "م" : "ص";
  hours = hours % 12 || 12;
  hourNow.innerHTML = `الساعة الآن ${hours}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")} ${ampm}`;
}
updateClock();
setInterval(updateClock, 1000);

// =============================
// API: Prayer Times
// =============================
function prayerTime() {
  let localCountry = encodeURIComponent(localStorage.getItem("country"));
  let localCity = encodeURIComponent(localStorage.getItem("city"));
  let localMethod = localStorage.getItem("method");

  axios
    .get(
      `https://api.aladhan.com/v1/timingsByCity?country=${localCountry}&city=${localCity}&method=${localMethod}`
    )
    .then((re) => {
      let prayer = re.data.data.timings;
      let Namesprayers = {
        Fajr: "الفجر",
        Sunrise: "الشروق",
        Dhuhr: "الظهر",
        Asr: "العصر",
        Maghrib: "المغرب",
        Isha: "العشاء"
      };

      for (let key in Namesprayers) {
        let el = document.querySelector(`.${key.toLowerCase()}`);
        if (!el) continue;
        let [h, m] = prayer[key].split(":").map(Number);
        let ampm = h >= 12 ? "م" : "ص";
        let h12 = h % 12 || 12;
        el.innerHTML = `${m.toString().padStart(2, "0")} : ${h12
          .toString()
          .padStart(2, "0")} ${ampm}`;
      }

      // Countdown until next prayer
      function timeUntilPrayer() {
        let nameNextPrayer = document.querySelector(".rest-prayer span");
        let HourNextPrayer = document.querySelector(".time-prayer .hour");
        let MinutesNextPrayer = document.querySelector(".time-prayer .minutes");
        let secondsNextPrayer = document.querySelector(".time-prayer .seconds");
        let order = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
        let now = new Date();
        let gregorianEnglish = now.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric"
        });

        for (let i = 0; i < order.length; i++) {
          let [h, m] = prayer[order[i]].split(":").map(Number);
          let target = new Date(`${gregorianEnglish} ${h}:${m}:00`);
          if (target - now > 0) {
            nameNextPrayer.innerHTML = Namesprayers[order[i]];
            let remaining = Math.floor((target - now) / 1000);
            let hr = Math.floor(remaining / 3600);
            let min = Math.floor((remaining % 3600) / 60);
            let sec = remaining % 60;
            HourNextPrayer.innerHTML = hr.toString().padStart(2, "0");
            MinutesNextPrayer.innerHTML = min.toString().padStart(2, "0");
            secondsNextPrayer.innerHTML = sec.toString().padStart(2, "0");
            return;
          }
        }

        // If all today's prayers passed → next is tomorrow's Fajr
        let [fh, fm] = prayer.Fajr.split(":").map(Number);
        let tomorrow = new Date(now);
        tomorrow.setDate(now.getDate() + 1);
        let nextFajr = new Date(
          `${tomorrow.toLocaleDateString("en-US")} ${fh}:${fm}:00`
        );
        let remaining = Math.floor((nextFajr - now) / 1000);
        nameNextPrayer.innerHTML = "الفجر";
        let hr = Math.floor(remaining / 3600);
        let min = Math.floor((remaining % 3600) / 60);
        let sec = remaining % 60;
        HourNextPrayer.innerHTML = hr.toString().padStart(2, "0");
        MinutesNextPrayer.innerHTML = min.toString().padStart(2, "0");
        secondsNextPrayer.innerHTML = sec.toString().padStart(2, "0");
      }

      timeUntilPrayer();
    })
    .catch((err) => console.log("Error:", err));
}

prayerTime();
setInterval(prayerTime, 1000); // update every minute
