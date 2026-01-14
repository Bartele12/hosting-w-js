// Kod A

performAction();



function performAction() {

    console.log('Akcja wykonana!');

}



//Kod B

executeTask();



const executeTask = function() {

    console.log('Zadanie wykonane!');

};



// Kod C

console.log(value);

var value = 42;



// Kod D

console.log(number);

let number = 10;

// Kod A

// kod b i d wypisze blad a c undefined

//kod c wypisze undefined poniewaz jest nie zdefiniowany

// w kodzie c uzylismy var a w D let a jej nie mozna do niej sie odwolac przed inicjalizacja

//deklaracje w funkci sa hoistowane dlatego dziala zanim nia napiszemy