(function(){
var b=document.getElementById('burger'),m=document.getElementById('mobmenu');
if(!b||!m)return;
b.addEventListener('click',function(){
var o=m.classList.toggle('open');
b.setAttribute('aria-expanded',o?'true':'false');
b.textContent=o?'✕':'☰';
});
var mq=window.matchMedia('(min-width:901px)');
function reset(e){if(e.matches){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='☰';}}
if(mq.addEventListener){mq.addEventListener('change',reset);}else if(mq.addListener){mq.addListener(reset);}
})();
