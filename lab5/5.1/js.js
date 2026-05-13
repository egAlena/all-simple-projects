// document.getElementById("btn").addEventListener('click', function(){
//     let ans = document.getElementsByTagName("input");
//     let col = 0;
//     let ch = 0;
//     for (let a of ans){
//         if (a.checked){
//             ch++;
//             if (a.value == 'paris' || a.value == 'newDelhi' || a.value == 'seoul' || a.value == 'ankara' || a.value == 'pretoria' || a.value == 'damascus')
//                 col++;
//         }
//     }

//     if (ch===6){
//         document.getElementById("result").innerHTML = col;
//     }
//     else{
//         alert("Ответь на все вопросы!");
//     }
// });

// document.getElementById("btn").addEventListener('click', function(){
//     let inputs = document.getElementsByTagName("input");
//     let col = 0;
//     let ch = 0;

//     let correctAnswers = {
//         france: 'paris',
//         india: 'newDelhi',
//         south_korea: 'seoul',
//         turkiye: 'ankara',
//         sa: 'pretoria',
//         syria: 'damascus'
//     }

//     for (q in correctAnswers){
//         if (inputs[q].checked){
//             alert("da");
//         }
//         alert(q[""]);
//     }


//     // if (ch===6){
//     //     document.getElementById("result").innerHTML = col;
//     // }
//     // else{
//     //     alert("Ответь на все вопросы!");
//     // }
// });

document.getElementById("btn").addEventListener('click', function(){
    let ans = document.getElementsByTagName("input");
    let col = 0;
    let ch = 0;
    for (let a of ans){
        if (a.checked){
            ch++;
        }
    }

    let answer = document.getElementsByClassName("correct");

    for(let a of answer){
        if (a.checked){
            col++;
        }
    }

    if (ch===6){
        document.getElementById("result").innerHTML = col;
    }
    else{
        alert("Ответь на все вопросы!");
    }
});