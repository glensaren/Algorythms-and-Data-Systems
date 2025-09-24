// const outputBox = document.querySelector('.output-box')
const output = document.querySelector('.output-box')
const oL = document.querySelectorAll('p')
const buttonList = document.querySelectorAll('button')
buttonList[0].addEventListener('click' , bubbleSort)
buttonList[1].addEventListener('click' , choiceSort)
buttonList[2].addEventListener('click' , fastSort)
buttonList[3].addEventListener('click' , insertSort)

function outputer(name , lenght , unsorted , sorted){
    oL[0].textContent = `Название алгоритма сортировки : ${name}`
    oL[1].textContent = `Длинна массива : ${lenght}`
    oL[2].textContent = `Несортированный массив : ${unsorted}`
    oL[3].textContent = `Отсортированный массив : ${sorted}`
}

function bubbleSort(){
    const n = parseInt(prompt('Введите размерность массива:'))
    if (isNaN(n) || n < 2) {
        return alert('Неправильно введен размер массива!')
    }
    const startArray = []
    for (let i = 0 ; i < n ; i++){
        startArray.push((Math.random() * 100 ).toFixed(0))
    }
    const sortedArray = [...startArray];
    for (let k = 0; k < sortedArray.length - 1; k++) {
        for (let j = 0; j < sortedArray.length - k - 1; j++) {
            if (parseInt(sortedArray[j]) > parseInt(sortedArray[j + 1])) {
                [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
            }
        }
    }
    outputer('bubble' ,n , startArray , sortedArray)
}

function choiceSort(){
    const n = parseInt(prompt('Введите размер массива :'))
    if (isNaN(n) || n < 1) {
        return alert('Неправильно введен размер массива!')
    }
    const randomArray = []
    for (let i = 0; i < n; i++) {
        randomArray.push(Math.floor(Math.random() * 99) + 1)
    }
    const sortedArray = [...randomArray];
    for (let k = 0; k < sortedArray.length; k++) {
        let arrayMin = k;
        for (let j = k + 1; j < sortedArray.length; j++) {
            if (sortedArray[arrayMin] > sortedArray[j]) {
                arrayMin = j;
            }
        }
        [sortedArray[k], sortedArray[arrayMin]] = [sortedArray[arrayMin], sortedArray[k]];
    }
    outputer('choice', n, randomArray, sortedArray)
}

function fastSort(){
    const k = parseInt(prompt('Введите размер массива :'))
    if (isNaN(k) || k < 1) {
        return alert('Неправильно введен размер массива')
    }
    const randomArray = []
    for (let i = 0; i < k; i++) {
        randomArray.push(Math.floor(Math.random() * 99) + 1)
    }
    function quickSort(arr) {
        if (arr.length == 0) {
            return arr
        } else {
            const marker = arr[0]
            const leftArr = []
            const rightArr = []
            const equalArray = []
            for (let n of arr) {
                if (n < marker) {
                    leftArr.push(n)
                } else if (n > marker) {
                    rightArr.push(n)
                } else {
                    equalArray.push(n)
                }
            }
            return [...quickSort(leftArr), ...equalArray, ...quickSort(rightArr)]
        }
    }

    const sortedArray = quickSort(randomArray)
    outputer('fast', k, randomArray, sortedArray)
}

function insertSort(){
    const n = parseInt(prompt('Введите размер массива = '))
    if (isNaN(n) || n < 1) {
        return alert('Неправильно введен размер массива')
    }
    const randomArray = []
    for (let i = 0; i < n; i++) {
        randomArray.push(Math.floor(Math.random() * 99) + 1)
    }
    
    const sortedArray = [...randomArray];

    for (let k = 1; k < sortedArray.length; k++) {
        const marker = sortedArray[k]
        let j = k - 1
        while (j >= 0 && sortedArray[j] > marker) {
            sortedArray[j + 1] = sortedArray[j]
            j--
        }
        sortedArray[j + 1] = marker
    }

    outputer('insert', n, randomArray, sortedArray)
}
