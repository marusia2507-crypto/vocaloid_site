function verify() {
    console.log("n")
    let n = parseInt(elementN.value);
    console.log(n)

//Тип места
 let type;
    if (n <= 36) {
        type = "купе";
    } else {
        type = "боковое";
    }

    //Положение: (нечетное - нижнее, четное - верхнее)
    let position;
    if (n % 2 == 1) {
        position = "нижнее";
    } else {
        position = "верхнее";
    }

    // Результат. $ используется здесь для подстановки значения
    result = `${type}, ${position}`;
    check = true;
    document.getElementById("result").value = result;
}
//Отправить. alert выводит ошибку на экран, если что-то не так.
function send() {
    if (check) {
        document.getElementById("UserEnter").submit();
    } else {
        alert("Что-то не так. Попробуйте еще раз.")
    }
}

let result;
let check;

const elementN = document.getElementById("n");

const elementVerify = document.getElementById("verify");
elementVerify.addEventListener('click', verify);

const elementSend = document.getElementById("send");
elementSend.addEventListener('click', send)