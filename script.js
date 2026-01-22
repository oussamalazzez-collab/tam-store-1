let time = 10;
let timer = document.getElementById("timer");
let notif = document.getElementById("notif");

let names = ["أحمد","محمد","سيف","ريم","سارة","أنيس"];
let cities = ["تونس","سوسة","صفاقس","نابل","بنزرت","قابس"];

let countdown = setInterval(() => {
    time--;
    let sec = time < 10 ? "0"+time : time;
    timer.innerText = "00:" + sec;
    if (time <= 0) clearInterval(countdown);
}, 1000);

setTimeout(() => {
    let n = names[Math.floor(Math.random()*names.length)];
    let c = cities[Math.floor(Math.random()*cities.length)];
    notif.innerText = "🔔 " + n + " من " + c + " طلب هذا المنتج الآن";
    notif.style.display = "block";
}, 2500);

setTimeout(() => {
    window.location.href = "https://store-13.converty.shop/product/alexander-mcqueen-white?utm_medium={{campaign.name}}&utm_campaign={{adset.name}}&utm_content={{ad.name}}&ad_id={{ad.id}}&adset_id={{adset.id}}&campaign_id={{campaign.id}}&placement={{placement}}&site_source_name={{site_source_name}}&cuid=mknvvnjt26j5eql7o";
}, 10000);
