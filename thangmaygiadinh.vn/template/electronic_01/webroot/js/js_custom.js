/**
* Tùy chỉnh javascript
**/
setTimeout(function(){
    $(document).ready(function() {
         $('.icon-depart').click(function() {
            $('.depart-content').toggleClass("active");
        }); 
    });
}, 3000);


$(window).scroll(function() {
    if ($(this).scrollTop() > 150) {
         $('.ws-menu-mb').addClass('fix');
    } else {
         $('.ws-menu-mb').removeClass('fix');
    }
});

$(document).bind('scroll', function () {
    if ($(document).scrollTop() > -1) {
        $('#return-to-top').fadeIn(200);
        $('.addThis_listing').fadeIn(200);
    } else {
        $('#return-to-top').fadeOut(200);
        $('.addThis_listing').fadeOut(200);
    }
    
});
$('#return-to-top').click(function() {      // When arrow is clicked
    $('body,html').animate({
        scrollTop : 0                       // Scroll to top of body
    }, 500);
});

$('#return-to-top-mb').click(function() {      // When arrow is clicked
    $('body,html').animate({
        scrollTop : 0                       // Scroll to top of body
    }, 500);
});


(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NW892MV');


$( 'a' ).each(function() {
  if( location.hostname !== this.hostname && this.hostname.length ) {

      $(this).attr('rel', 'nofollow');
  }
});


document.getElementById("myButton").addEventListener("click", function() {
  const myDiv = document.getElementById("myDiv");

  // Nếu có class "active" thì xóa, nếu chưa có thì thêm vào
  myDiv.classList.toggle("active");
});

