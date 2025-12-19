//const windowInnerWidth = window.innerWidth;
//const windowInnerHeight = window.innerHeight;

// alert(windowInnerWidth);
//1280



let isAsideDisplay = true;
var firstCl =0;

let mediaQuery = window.matchMedia('(max-width: 1150px)');
// if (mediaQuery.matches) { 

// document.getElementsByTagName("aside")[0].classList.remove("aside_upset"); 
// document.getElementsByTagName("aside")[0].classList.add("aside_onset");  
	
// }



function hide_bar() {
var anim=document.getElementsByTagName("aside");

 isAsideDisplay = !isAsideDisplay;

if (mediaQuery.matches&&firstCl==0) {
document.getElementsByTagName("aside")[0].style.minWidth ="18%";
  isAsideDisplay = !isAsideDisplay;
 }

firstCl++;

if(isAsideDisplay){
	  
//document.getElementsByClassName("aside")[0].style.width = "";  
//2 способ, но контент сжимается при анимации

	  anim[0].classList.remove("aside_onset"); 
	  anim[0].classList.add("aside_upset");  
	
 }
  else{    

// document.getElementsByClassName("aside")[0].style.width = "0";
  	 anim[0].classList.remove("aside_upset"); 
          anim[0].classList.add("aside_onset");  
}

 } 

 let coll = document.getElementsByClassName("aside-li");
let lastLi;


for (let i = 0; i < coll.length; i++) {
coll[i].addEventListener('click', function() {
 
var content;
 var x = coll[i].parentNode.childElementCount;  

if(lastLi){lastLi.classList.remove("aside-clicked");}  
 // очищает aside-clicked предыдущего li

this.classList.add("aside-clicked");  
lastLi=coll[i];


if (x!=1) {    // если вкладка одна, раскрывать нечего
this.classList.toggle('active');  //указывает расткрта ли li
 		// добавляет или удаляет класс CSS из элемента. 
 		// Если класс существует, метод удаляет его, если нет — добавляет. 
}
 		 for (let j = 1; j < x; j++) {
 		 content = this.parentNode.children[j]; 

 		 if (content.style.maxHeight){
            
 			content.style.maxHeight=null;
 			
 		 }
 		else{  		
 			
 			content.style.maxHeight = content.scrollHeight + 'px';
 	 			// alert(content.style.maxHeight);
 			 } 

 			  content.addEventListener('click', function() {  /*для вложенных li*/

 			  	lastLi.classList.remove("aside-clicked"); 
 			  	this.classList.add("aside-clicked");  
				lastLi=this.parentNode.children[j];

 			  })
 		} 
 	})
 }

 function list_hidden() {
var ulCat = document.querySelectorAll('.main__categories ul');

// alert(ulCat.length);



ulCat[0].classList.toggle('active');


if(ulCat[0].classList.contains("active")){
 ulCat[0].classList.remove("hide-list-cat_rev"); 
 ulCat[0].classList.add("hide-list-cat");
}
else{
ulCat[0].classList.remove("hide-list-cat");  
	ulCat[0].classList.add("hide-list-cat_rev");
	 }

}


var categs = document.querySelectorAll('.main__categories li');
var nameCat = document.querySelectorAll('.main__categories p');

for (let i = 0; i < categs.length; i++) {
categs[i].addEventListener('click', function() {

nameCat[0].innerHTML=categs[i].innerHTML;
document.querySelectorAll('.main__categories')[0].
style.borderBottom= "2px solid #f50057";

})
}


document.querySelectorAll('.header__input-and-icon input')[0].
addEventListener('keydown', someFunc)


var oldText = [];  //не должен быть в функции!!!

function someFunc(event) {
var text = document.querySelectorAll('.header__input-and-icon input')[0].value;
 // выбирает первый - document.querySelector('...');
var article = document.getElementsByTagName("article");

var tit = document.getElementsByTagName("h4");
 var trn = document.getElementsByClassName("main__tit");

var titAr = Array.prototype.slice.call(tit); 
var trnAr = Array.prototype.slice.call(trn);  
// пребразовал в массивы для объеденения в alls

 var alls = titAr.concat(trnAr); 


var cMatch = 0;


if (event.key == "Enter") {

for (let i = 0; i < article.length; i++) {

if(oldText[i]==null) { oldText[i] = alls[i].innerHTML;
}

	if (  alls[i].innerHTML.toLowerCase().includes(text.toLowerCase()) ){
    
	article[i].style.display = ""; 

	alls[i].innerHTML = oldText[i].replace( new RegExp(text, "i"), `<mark>$&</mark>`);

	cMatch++;
	}
    else{ 
     article[i].style.display = "none"; 
    }

}  

// const toPage1 = document.getElementsByClassName("aside-1")[0];
// toPage1.addEventListener('click', function() {

// });

// document.getElementById("cSearch").innerHTML =  "Found " + cMatch + " matches";

// if (text==''){document.getElementById("cSearch").innerHTML = ""; }

       // document.write( text );
    }

}

