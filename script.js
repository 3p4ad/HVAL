// Loader

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {
loader.style.opacity = "0";

setTimeout(() => {
loader.style.display = "none";
}, 500);

}, 1500);

});


// Dark & Light Mode

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){
localStorage.setItem("theme","light");
themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}else{
localStorage.setItem("theme","dark");
themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
}

});

if(localStorage.getItem("theme")==="light"){
document.body.classList.add("light");
themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}


// Fade In Animation

const fades = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){
entry.target.classList.add("show");
}

});

},{
threshold:0.2
});

fades.forEach(item=>{
observer.observe(item);
});


// Languages

const translations = {

ar:{

navHome:"الرئيسية",
navCars:"السيارات",
navServices:"الخدمات",
navGallery:"المعرض",
navContact:"اتصل بنا",

heroTitle:"معرض HVAL للسيارات",
heroText:"أفضل السيارات للبيع والتأجير في أربيل",
contactBtn:"اتصل بنا",

aboutTitle:"عن المعرض",
aboutText:"يقع معرض HVAL في أربيل شارع كوية مقابل Mega Mall ويقدم أفضل السيارات للبيع والتأجير مع خدمات نقل الملكية وإنجاز الأوراق.",

carsTitle:"السيارات المتوفرة",
price:"السعر",

servicesTitle:"الخدمات",
service1:"بيع سيارات",
service2:"تأجير سيارات",
service3:"تحويل السيارة باسم الزبون",
service4:"التكفل بمصاريف الأوراق",

galleryTitle:"معرض الصور",

locationTitle:"الموقع والخرائط",
airport:"يبعد عن مطار أربيل 10 كم",
citadel:"يبعد عن قلعة أربيل 3 كم",
mall:"يبعد عن Family Mall 7 كم",

reviewsTitle:"آراء العملاء",
review1:"خدمة ممتازة وأسعار مناسبة جداً.",
review2:"أفضل معرض تعاملت معه في أربيل.",

contactTitle:"اتصل بنا",

quickLinks:"روابط سريعة",

policyTitle:"السياسات",
policy1:"السيارة المباعة لا ترد ولا تسترجع.",
policy2:"تحويل السيارة باسم الزبون مباشرة بعد الشراء."

},


ku:{

navHome:"سەرەکی",
navCars:"ئۆتۆمبێلەکان",
navServices:"خزمەتگوزارییەکان",
navGallery:"گەلەری",
navContact:"پەیوەندی",

heroTitle:"پێشانگای ئۆتۆمبێلی HVAL",
heroText:"باشترین ئۆتۆمبێل بۆ فرۆشتن و کرێدان لە هەولێر",
contactBtn:"پەیوەندیمان پێوە بکە",

aboutTitle:"دەربارەی پێشانگا",
aboutText:"پێشانگای HVAL لە هەولێر شەقامی کۆیە بەرامبەر Mega Mall هەڵکەوتووە و باشترین ئۆتۆمبێلەکان بۆ فرۆشتن و کرێدان دابین دەکات.",

carsTitle:"ئۆتۆمبێلە بەردەستەکان",
price:"نرخ",

servicesTitle:"خزمەتگوزارییەکان",
service1:"فرۆشتنی ئۆتۆمبێل",
service2:"کرێدانی ئۆتۆمبێل",
service3:"گواستنەوەی ناوی خاوەن",
service4:"هەموو مەسرەفی بەڵگەنامەکان",

galleryTitle:"گەلەری وێنەکان",

locationTitle:"شوێن و نەخشە",
airport:"10 کیلۆمەتر لە فڕۆکەخانەی هەولێر",
citadel:"3 کیلۆمەتر لە قەڵای هەولێر",
mall:"7 کیلۆمەتر لە Family Mall",

reviewsTitle:"بۆچوونی کڕیاران",
review1:"خزمەتگوزارییەکی زۆر باش و نرخە گونجاوەکان.",
review2:"باشترین پێشانگایە کە مامەڵەم لەگەڵ کردووە.",

contactTitle:"پەیوەندی",

quickLinks:"بەستەرە خێراکان",

policyTitle:"سیاسەتەکان",
policy1:"ئۆتۆمبێلی فرۆشراو ناگەڕێندرێتەوە.",
policy2:"ناوی ئۆتۆمبێل ڕاستەوخۆ دەگوازرێتەوە بۆ کڕیار."

},


en:{

navHome:"Home",
navCars:"Cars",
navServices:"Services",
navGallery:"Gallery",
navContact:"Contact",

heroTitle:"HVAL Car Showroom",
heroText:"Best Cars For Sale & Rental In Erbil",
contactBtn:"Contact Us",

aboutTitle:"About Us",
aboutText:"HVAL showroom is located on Koya Road opposite Mega Mall in Erbil and offers quality cars for sale and rent with ownership transfer services.",

carsTitle:"Available Cars",
price:"Price",

servicesTitle:"Services",
service1:"Car Sales",
service2:"Car Rental",
service3:"Ownership Transfer",
service4:"Document Expenses Coverage",

galleryTitle:"Gallery",

locationTitle:"Location & Maps",
airport:"10 KM From Erbil Airport",
citadel:"3 KM From Erbil Citadel",
mall:"7 KM From Family Mall",
reviewsTitle:"Customer Reviews",
review1:"Excellent service and great prices.",
review2:"Best showroom I have dealt with in Erbil.",

contactTitle:"Contact Us",

quickLinks:"Quick Links",

policyTitle:"Policies",
policy1:"Sold vehicles cannot be returned.",
policy2:"Vehicle ownership transferred immediately after purchase."

}

};


// Language Switcher

const languageSwitcher = document.getElementById("languageSwitcher");

languageSwitcher.addEventListener("change",(e)=>{

const lang = e.target.value;

localStorage.setItem("language",lang);

changeLanguage(lang);

});


function changeLanguage(lang){

document.querySelectorAll("[data-key]").forEach(element=>{

const key = element.getAttribute("data-key");

if(translations[lang][key]){
element.textContent = translations[lang][key];
}

});

if(lang === "en"){

document.documentElement.lang = "en";
document.documentElement.dir = "ltr";

}else{

document.documentElement.dir = "rtl";
document.documentElement.lang = lang;

}

}


// Load Saved Language

const savedLanguage = localStorage.getItem("language") || "ar";

languageSwitcher.value = savedLanguage;

changeLanguage(savedLanguage);
