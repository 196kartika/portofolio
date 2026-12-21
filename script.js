const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.getElementById("scrollProgress").style.width=(max>0?window.scrollY/max*100:0)+"%";});
const projectData={
 thesis:{eyebrow:"PROJECT 01 · THESIS RESEARCH · 2026",title:"IoT-Based Environmental Monitoring System for Corn Farming",description:"An ESP32-based monitoring system developed to measure light intensity, air temperature, and humidity across two agricultural locations in Tanjungpinang. The work integrated environmental sensors with Firebase Realtime Database and MicroSD for real-time monitoring and data logging, followed by sensor calibration, statistical analysis, system performance evaluation, and comparison with BMKG Tanjungpinang reference data."},
 angin:{eyebrow:"PROJECT 02 · TEAM PROJECT · 2024",title:"Angin Melayu — IoT-Based Maritime Technology",description:"A collaborative IoT-based technology project focused on supporting fishermen and maritime activities. Kartika served as Project Manager, leading and coordinating the team and applying IoT concepts to explore technology-driven solutions for maritime-sector challenges. The project was recognized among the Top 8 Best Projects at Indobot Academy."},
 bintan:{eyebrow:"PROJECT 03 · FIRMWARE DEVELOPMENT · 2024",title:"IoT-Based Temperature & Humidity Monitoring in Three Locations on Bintan Island",description:"Contributed as Firmware Engineer to an IoT-based environmental monitoring system using ThingsBoard. Supported firmware development and system integration for temperature and humidity monitoring across three locations on Bintan Island."}
};
const dialog=document.getElementById("projectDialog");
document.querySelectorAll(".project-open").forEach(btn=>btn.addEventListener("click",()=>{const p=projectData[btn.dataset.project];document.getElementById("dialogEyebrow").textContent=p.eyebrow;document.getElementById("dialogTitle").textContent=p.title;document.getElementById("dialogDescription").textContent=p.description;dialog.showModal();}));
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});