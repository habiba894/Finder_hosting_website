 var icon = document.getElementById('icon');
  var swiper_icon = document.getElementById('swiper_icon');

  icon.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    if(document.body.classList.contains('dark-mode')){
      icon.src = 'imgs/moon-regular-full.svg ';
      swiper_icon1.src = 'imgs/floor (1).png';
      swiper_icon2.src = 'imgs/vacuum (1).png';
      swiper_icon3.src = 'imgs/paint-roller (1).png';
      swiper_icon4.src = 'imgs/water (1).png';
      swiper_icon5.src = 'imgs/plug (1).png';
      swiper_icon6.src = 'imgs/roof (1).png';
      swiper_icon7.src = 'imgs/carpentry (1).png';
      icon1.src ='imgs/floor (1).png';
      icon2.src = 'imgs/cement-truck_2251285 (1).png';
      icon3.src ='imgs/vacuum (1).png';
      icon4.src = 'imgs/man (1).png';
      icon5.src = 'imgs/paint-roller (1).png';
      icon6.src = 'imgs/water (1).png';
      icon7.src = 'imgs/flea-control (1).png';
      icon8.src = 'imgs/heater (1).png';
      icon9.src = 'imgs/plug (1).png';
      icon10.src= 'imgs/roof (1).png';
      icon11.src= 'imgs/carpentry (1).png';
      icon12.src= 'imgs/nature (1).png';
      icon13.src= 'imgs/job-search - Copy.png';
      icon14.src='imgs/testimonial - Copy.png';
      icon15.src='imgs/data-entry - Copy.png';
    } else {
      icon.src = 'imgs/sun.ico';
      swiper_icon1.src = 'imgs/floor.png';
      swiper_icon2.src = 'imgs/vacuum.png';
      swiper_icon3.src = 'imgs/paint-roller.png';
      swiper_icon4.src = 'imgs/water.png';
      swiper_icon5.src = 'imgs/plug.png';
      swiper_icon6.src = 'imgs/roof.png';
      swiper_icon7.src = 'imgs/carpentry.png';
      icon1.src ='imgs/floor.png';
      icon2.src = 'imgs/cement-truck_2251285.png';
      icon3.src ='imgs/vacuum.png';
      icon4.src = 'imgs/man.png';
      icon5.src = 'imgs/paint-roller.png';
      icon6.src = 'imgs/water.png';
      icon7.src = 'imgs/flea-control.png';
      icon8.src = 'imgs/heater.png';
      icon9.src = 'imgs/plug.png';
      icon10.src= 'imgs/roof.png';
      icon11.src= 'imgs/carpentry.png';
      icon12.src= 'imgs/nature.png';
    }
  });
  var button = document.createElement('button');
button.className = 'customize-btn';
button.addEventListener('click', function() {
  document.querySelector('.sidebar').classList.toggle('open');
});

var img = document.createElement('img');
img.src = 'imgs/settings.png'; 
img.alt = 'Customize';
img.className = 'gear-icon';

button.appendChild(img);
button.appendChild(document.createTextNode('CUSTOMIZE'));
document.body.appendChild(button);

 const root = document.documentElement;
const defaultColors = {
  primary: "#d85151",
  info: "#198589"
};

const savedColors = JSON.parse(localStorage.getItem('themeColors')) || defaultColors;
const savedDirection = localStorage.getItem('themeDir') || "ltr";

root.style.setProperty('--primary', savedColors.primary);
root.style.setProperty('--info', savedColors.info);

document.getElementById("primaryDisplay").style.backgroundColor = savedColors.primary;
document.getElementById("primaryCode").textContent = savedColors.primary;
document.getElementById("primaryColor").value = savedColors.primary;

document.getElementById("infoDisplay").style.backgroundColor = savedColors.info;
document.getElementById("infoCode").textContent = savedColors.info;
document.getElementById("infoColor").value = savedColors.info;

document.body.dir = savedDirection;
document.getElementById("rtlSwitch").checked = savedDirection === "rtl";

function initColor(id, cssVar) {
  const display = document.getElementById(id + "Display");
  const picker = document.getElementById(id + "Color");
  const code = document.getElementById(id + "Code");

  display.addEventListener("click", function() {
    picker.click();
  });

  picker.addEventListener("input", function() {
    const color = picker.value;
    display.style.backgroundColor = color;
    code.textContent = color;
    root.style.setProperty(`--${cssVar}`, color);
    applyTheme();

    const currentColors = {
      primary: document.getElementById("primaryColor").value,
      info: document.getElementById("infoColor").value
    };
    localStorage.setItem('themeColors', JSON.stringify(currentColors));
  });
}

function applyTheme() {
  const infoColor = getComputedStyle(root).getPropertyValue("--info").trim();
  document.querySelector(".hero").style.backgroundColor = infoColor;
  document.querySelector(".left-section").style.backgroundColor = infoColor;

  const primaryColor = getComputedStyle(root).getPropertyValue("--primary").trim();

  document.querySelectorAll(".search-box button, .join-btn, .add-business, .subscribe-btn").forEach(btn => {
    btn.style.backgroundColor = primaryColor;
    btn.style.cursor = 'pointer';
    btn.style.transition = 'all 0.3s';

    btn.onmouseenter = function() {
      btn.style.filter = 'brightness(85%)';
    };
    btn.onmouseleave = function() {
      btn.style.filter = 'brightness(100%)';
    };
  });

  document.querySelectorAll(
    ".logo svg path[fill='#000'], .logo1 svg path[fill='#000'], .logo svg path[fill='currentColor'], .logo1 svg path[fill='currentColor']"
  ).forEach(path => {
    path.style.fill = primaryColor;
    path.style.color = primaryColor;
    path.style.cursor = 'pointer';
    path.onmouseenter = null;
    path.onmouseleave = null;
    path.style.filter = 'none';
    path.style.transition = 'none';
  });

  document.querySelectorAll(".logo svg path[fill='#fff'], .logo1 svg path[fill='#fff']").forEach(path => {
    path.style.fill = "#fff";
    path.style.fillOpacity = 1;
    path.style.cursor = 'default';
    path.style.pointerEvents = 'none';
    path.style.filter = 'none';
    path.style.transition = 'none';
  });
}

initColor("primary", "primary");
initColor("info", "info");


document.getElementById("rtlSwitch").addEventListener("change", function(e) {
  document.body.dir = e.target.checked ? "rtl" : "ltr";
  
  localStorage.setItem('themeDir', document.body.dir);
});

document.getElementById("resetBtn").addEventListener("click", function() {
  root.style.setProperty('--primary', defaultColors.primary);
  root.style.setProperty('--info', defaultColors.info);

  document.getElementById("primaryDisplay").style.backgroundColor = defaultColors.primary;
  document.getElementById("primaryCode").textContent = defaultColors.primary;
  document.getElementById("primaryColor").value = defaultColors.primary;

  document.getElementById("infoDisplay").style.backgroundColor = defaultColors.info;
  document.getElementById("infoCode").textContent = defaultColors.info;
  document.getElementById("infoColor").value = defaultColors.info;

  document.body.dir = "ltr";
  document.getElementById("rtlSwitch").checked = false;

  localStorage.removeItem('themeColors');
  localStorage.removeItem('themeDir');

  applyTheme();
});
applyTheme();


var toggleBtn = document.getElementById("menu-toggle");
var closeBtn = document.getElementById("menu-close");
var navMenu = document.getElementById("nav-menu");

  toggleBtn.addEventListener("click",function () {
    navMenu.classList.add("active");
    closeBtn.classList.add("active");
    toggleBtn.classList.add("hide");
  });

  closeBtn.addEventListener("click", function() {
    navMenu.classList.remove("active");
    closeBtn.classList.remove("active");
    toggleBtn.classList.remove("hide");
  });
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const dropdown = document.querySelector('.dropdown');

  dropdownToggle.addEventListener('click', function(e) {
    e.preventDefault();
    dropdown.classList.toggle('open'); 
  });