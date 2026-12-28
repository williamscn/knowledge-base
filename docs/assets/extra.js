document.addEventListener("DOMContentLoaded",function(){
  var input=document.getElementById("kb-filter");
  if(!input)return;
  input.addEventListener("input",function(){
    var kw=input.value.trim().toLowerCase();
    document.querySelectorAll(".kb-card").forEach(function(card){
      card.style.display=(!kw||card.textContent.toLowerCase().includes(kw))?"":"none";
    });
  });
});
