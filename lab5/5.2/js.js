var arr = []; //массив случайных чисел для генерации картинок
var trabl = 0; //счетчик открытых квадратов
var finish = 0; //подсчет выигрышей
var opened = false;

//кликаем на квадратик
function ClickBox(elem, i) {
	opened = true;
	if (elem.classList == 'card finished'){
		return;
	}
	else{
		var box = document.getElementById(elem.id);
		var c = arr[i-1];
		box.style.backgroundImage = 'url("images/img' + c + '.jpeg")';
		
		if(trabl == 0) trabl = elem;
		else 
		{
			var tr = document.getElementById(trabl.id);
			if(tr.style.backgroundImage == box.style.backgroundImage){ 
				setTimeout(DeleteBox, 300, elem);
			}
			else{
				trabl = elem;
				setTimeout(CloseBox, 300);
			}
		}
	}
}

//закрашиваем угаданные квадраты желтым цветом
function DeleteBox(el){
	if( trabl.id != el.id){
		var box1 = document.getElementById(el.id);
		var box2 = document.getElementById(trabl.id);
	}
	box1.style.background = '#20906b';
	box2.style.background = '#20906b';
	box1.classList.add('finished');
	box2.classList.add('finished');


	trabl=0;
	finish++;
	
	if(finish == 8) {
		var span = document.getElementById("result"); 
		span.innerHTML = "WIN!!!";

		document.getElementById("cards").style.display = 'none';
		document.getElementById("re_btn").style.display = 'block';
	}
	return trabl;
}

//закрываем квадраты
function CloseBox(){
    var chDiv = document.getElementsByClassName("card");
	for(var i=0; i<chDiv.length; i++){
		if(getComputedStyle(chDiv[i], '').backgroundImage != 'none'){
			chDiv[i].style.backgroundImage = 'none';
		}
	}
	trabl=0;
	return trabl;
}

//возвращаем случайное число
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//возвращаем количество одинаковых чисел
function ReturnTr(tr){
	var t=0;
	for(var i=0; i<arr.length; i++)
	{
		if (tr == arr[i]) t++;
	}
	return t;
}

function start(){
    for(var i=0; i<16; i++)
	{
		var tr = getRandomInt(1, 8);
		
		if (ReturnTr(tr) < 2) arr[i] = tr;
		else i--;
	}

    document.getElementById("btn").style.display = 'none';
    document.getElementById("cards").style.display = 'flex';
}