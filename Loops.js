let list = ["eat", "sleep", "code", "repeat"];

    for (let i = 0; i < list.length; i++) {
        console.log(list[i]);
    }


    //New loop "for of" for of arrays [algo]

let canasta =["apple", "banana", "cherry", "date"];

for (fruta of canasta) {
    console.log(fruta);
}

    //New loop "for in" for objects [algo]

    const listaDeCompras ={
        fruta: 5,
        verdura: 3,
        bebida: 2,
    };


    for (fruta in listaDeCompras){
        console.log(fruta);
    }

      for (fruta in listaDeCompras){
        console.log(`${fruta}: ${listaDeCompras[fruta]}`);
    }