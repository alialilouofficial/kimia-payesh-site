// منوی موبایل
(function(){
  var b=document.getElementById('navToggle'),n=document.getElementById('mainNav');
  if(!b||!n)return;
  b.addEventListener('click',function(){
    var o=n.classList.toggle('open');
    b.setAttribute('aria-expanded',o?'true':'false')
  })
})();

// Dropdown Menu - برای موبایل
(function(){
  var navItems = document.querySelectorAll('.nav-item.has-dropdown');
  
  navItems.forEach(function(item) {
    var link = item.querySelector('.nav-link');
    
    // برای موبایل - کلیک روی لینک اصلی
    link.addEventListener('click', function(e) {
      // فقط در موبایل dropdown را toggle کن
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle('active');
        
        // بستن سایر منوها
        navItems.forEach(function(otherItem) {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
          }
        });
      }
    });
  });
  
  // بستن منو با کلیک خارج از آن
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav-item')) {
      navItems.forEach(function(item) {
        item.classList.remove('active');
      });
    }
  });
})();
