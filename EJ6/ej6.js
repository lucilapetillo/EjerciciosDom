const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");


tabs[0].classList.add("tab-activo");
panels[0].classList.add("panel-activo");


tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const panelId = tab.dataset.panel; 

 
    tabs.forEach(t => t.classList.remove("tab-activo"));
    panels.forEach(p => p.classList.remove("panel-activo"));

   
    tab.classList.add("tab-activo");
    document.getElementById(panelId).classList.add("panel-activo");
  });
});
