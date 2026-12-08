// Google Analytics: page visits and clicks to Udemy. Advertising features are switched off.
(function(){
  var s=document.createElement('script'); s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id=G-NBV8PJ86M7';
  document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments);};
  gtag('js',new Date());
  gtag('config','G-NBV8PJ86M7',{allow_google_signals:false,allow_ad_personalization_signals:false});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="udemy.com"]');
    if(a) gtag('event','udemy_click',{from_page:location.pathname,transport_type:'beacon'});
  });
})();
