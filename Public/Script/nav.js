const getNavUserProfile=document.querySelector('#navUserProfile');
const userProfile=document.querySelector('.userProfile');
// getUserProfile.addEventListener('click',function(){
//     userProfile.style.display="flex";
// });


$('.userProfile').hide();
$(document).ready(function(){
    $('#navUserProfile').click(function(){
        console.log("You click");
        // $('.userProfile').css('display','flex');
        $('.userProfile').toggle(500);
    })
})  
