let misollarSoni = +prompt("Misollar sonini kiriting:")

let misollar = ['+', '-', '/', '*' , '%']

function misol() {
    for (let i = 1; i <= misollarSoni; i++) {

        let num1 = Math.floor(Math.random() * 100) + 1
        let num2 = Math.floor(Math.random() * 100) + 1
        let misollarRandom = misollar[Math.floor(Math.random() * misollar.length)]
        const misolSoragan = +prompt(`${num1} ${misollarRandom} ${num1} = ?`)
        const javob = misolSoragan

        let togrijavob;

        if(misollarRandom === '+'){
            togrijavob = num1 + num2
        }else if(misollarRandom === '-'){
            togrijavob = num1 - num2
        }else if(misollarRandom === '/'){
            togrijavob = num1 / num2
        }else if(misollarRandom === '*'){
            togrijavob = num1 * num2
        }else if (misollarRandom=== '%'){
            togrijavob = num1 % num2
        }
        

        if(togrijavob === javob){
            console.log(`Misol: ${misolSoragan} , Sizning javobingiz:${javob} to'g'ri`)
        }else{
             console.log(`Misol: ${misolSoragan} , Sizning javobingiz:${javob} noto'g'ri`)
        }

        

    }
}
 misol()
