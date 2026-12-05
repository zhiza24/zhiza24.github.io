(function(){
  "use strict";
  var cfg = window.LANDING || {};
  var purchaseUrl = cfg.purchaseUrl || "";
  var price = cfg.price || "4 999 ₽";
  document.querySelectorAll("[data-price]").forEach(function(node){ node.textContent = price; });
  document.querySelectorAll(".buy").forEach(function(link){
    if(purchaseUrl){
      link.href = purchaseUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#buy";
      link.addEventListener("click", function(event){
        event.preventDefault();
        var note = document.querySelector(".offer-note");
        if(note) note.textContent = "Ссылка на оплату пока настраивается.";
      });
    }
  });
  var year = document.getElementById("year");
  if(year) year.textContent = String(new Date().getFullYear());
  var bar = document.getElementById("mobile-buy");
  var purchase = document.getElementById("buy");
  if(bar && purchase && "IntersectionObserver" in window){
    var observer = new IntersectionObserver(function(entries){
      bar.classList.toggle("is-hidden", entries[0].isIntersecting);
    }, {threshold:0.12});
    observer.observe(purchase);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener("click", function(){
      var target = document.querySelector(anchor.getAttribute("href"));
      if(target) target.setAttribute("tabindex","-1");
    });
  });
})();