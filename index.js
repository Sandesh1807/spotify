
// window.addEventListener('DOMContentLoaded', function () {
//     const hoverDiv = document.getElementById('hover');
//     const myButton = document.getElementById('vrButton');
//     // hoverDiv.addEventListener('mouseenter',function(){
           
//     // });
//     hoverDiv.addEventListener('mouseenter', function () {
//         myButton.style.opacity = '1';
//         // hoverDiv.style.transform='scale(1.05)'
//         hoverDiv.style.backgroundColor='black';
//     });

//     hoverDiv.addEventListener('mouseleave', function () {
//         myButton.style.opacity = '0';
//         hoverDiv.style.backgroundColor='';
//         // hoverDiv.style.transform='scale(1)'
//     });
// });

// window.addEventListener('DOMContentLoaded', function () {
//     const hoverDivs = document.getElementsByClassName('hover');

//     // loop through all hover divs
//     Array.from(hoverDivs).forEach(div => {
//         const button = div.getElementsByClassName('vrButton')[0]; // the button inside this pack

//         div.addEventListener('mouseenter', function () {
//             button.style.opacity = '1';
//             pack.style.backgroundColor = 'black';
//         });

//         div.addEventListener('mouseleave', function () {
//             button.style.opacity = '0';
//             pack.style.backgroundColor = '';
//         });
//     });
// });

window.addEventListener('DOMContentLoaded',function(){
           const hoverDiv=document.getElementsByClassName('hover');

           Array.from(hoverDiv).forEach(div => {
                const myButton =div.getElementsByClassName('vrButton')[0];

                div.addEventListener('mouseenter',function(){
                     myButton.style.opacity='1';
                    div.style.background='black';
                });
                div.addEventListener('mouseleave',function(){
                     myButton.style.opacity='0';
                     div.style.background='';
                });
           });
});




