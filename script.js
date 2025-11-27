let inputBox = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');
let clearBtn = document.getElementById('delBtn');

let string = "";

buttons.forEach(element=>{
    element.addEventListener('click',(b)=> {
        if(b.target.innerHTML == '='){
            string = eval(string);
            inputBox.value = string;
        }


        else if(b.target.innerHTML == 'AC'){
            string = "";
            inputBox.value = "0";
        }


        else if(b.target.innerHTML == 'DEL'){
            string = string.slice(0,-1);
            inputBox.value = string;
        }

        else if(b.target.innerHTML == '/'){
            string += '/';
            inputBox.value = string;
        }

        else if(b.target.innerHTML == '%'){
            string += '/100';
            inputBox.value = string;
        }

        else if(b.target.innerHTML == 'x'){
            string += '*';
            inputBox.value = string;
        }

        
        else{
            string += b.target.innerHTML;
            inputBox.value = string;
        }
    });
})