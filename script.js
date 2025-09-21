const input = document.querySelector("input")
const resultArea = document.querySelector(".result-area")

const ankaraDistricts = [
  "Akyurt", "Altındağ", "Ayaş", "Bala", "Beypazarı", "Çamlıdere", 
  "Çankaya", "Çubuk", "Elmadağ", "Etimesgut", "Evren", "Gölbaşı", 
  "Güdül", "Haymana", "Kahramankazan", "Kalecik", "Keçiören", "Kızılcahamam", 
  "Mamak", "Nallıhan", "Polatlı", "Pursaklar", "Sincan", "Şereflikoçhisar", 
  "Yenimahalle"
]

const countryForRule = "singapur";

const rules = [
    {header:"Kural 1", text: "8 harften uzun olmalı", check: guess => guess.length>8, done: false},
    {header:"Kural 2", text: "En az bir harf içermeli", check: guess => /[a-zA-Z]/.test(guess), done: false},
    {header:"Kural 3", text: "En az bir sayı içermeli", check: guess => /\d/.test(guess), done: false},
    {header:"Kural 4", text: "En az bir türkçe harf içermeli", check: guess=> /[çğıöşüÇĞİÖŞÜ]/.test(guess), done: false},
    {header:"Kural 5", text: "Bir ankara ilçesi içermeli", check: guess => {
        const lowerGuess = guess.toLowerCase();
        return ankaraDistricts.some(district => lowerGuess.includes(district.toLowerCase()))
    }, done: false},
    {header:"Kural 6", text: "Şifrenin uzunluğu asal sayı olmalı", check: guess => {
        const len = guess.length;
        if(len < 2) return false;
        for(let i=2;i<=Math.sqrt(len);i++){
            if(len % i === 0) return false;
        }
        return true;
    }, done: false},
    {header:"Kural 7", text: "Şifre 2010 Dünya satranç şampiyonunun soy adını içermeli", check: guess => guess.toLowerCase().includes("anand") , done: false},
    {header:"Kural 8", text: "Şifreniz bu görseldeki ülkenin adını içermeli", check: guess => guess.toLowerCase().includes(countryForRule.toLowerCase()), done: false, img: "images/singapur.jpg"},
    {header:"Kural 9", text: "Şifreniz bu görseldeki bulmacanın doğru hamlesini içermeli(ör: Bxc3)", check: guess => guess.toLowerCase().includes("qxf6"), done: false, img: "images/chess1.png"}
]

function checkPw(){
    const guess = input.value;

    rules.forEach(rule => {
        rule.done = rule.check(guess);
    });

    const nextWrong = rules.find(r => !r.done);

    const sortedRules = [
        ...(nextWrong ? [nextWrong] : []),
        ...rules.filter(r => r.done)
    ];

    resultArea.innerHTML = sortedRules.map(rule => {
        let html = "";

        if(rule.done){
            html += `<p style="color: green">✔ ${rule.header}: ${rule.text}</p>`;
        }

        if(rule === nextWrong){
            html += `<p style="color:red">✘ ${rule.header}: ${rule.text}</p>`;
        }

        if(rule.img && rule === nextWrong){
            html += `<img src="${rule.img}" alt="Görsel" width="400" style="margin: 10px auto; display:block; border:2px solid #fff; border-radius:10px;">`;
        }

        return html;
    }).join("");

    const allDone = rules.every(r => r.done);
    const topH3 = document.getElementById("topH3");

    if(allDone){
        jumpscare()
        topH3.innerHTML = `<p style="color: gold; font-weight:bold;">🎉 şifreyi buldun</p>`;
    }
}
