function sumOf(list: number[]) : number { 
    let sum = 0; 
    for (let i = 0; i < list.length; i++) { 
        sum += list[i];
}
  return sum;
}

function sumWhile(list: number[]) : number { 
    let sum = 0; 
    let i = 0; 
    while (i < FileList.length) { 
        sum += list[i];
    }
    return sum;
}

console.log(sumOf([1, 2, 3, 4])); 