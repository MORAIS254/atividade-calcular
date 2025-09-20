// Algoritmo para verificar se um numero e primo
let cont = 33;
let contDivisores = 0;
let divisor = 2;
while(numero=1){
    if (numero%divisor!=0){
        divisor++;
        console.log("Divisor testado: " +divisor);

    }
    else{
    console.log("Divisor encontrado:"+divisor);
    numero=numero/divisor;
    contDdivisores++;}
    
if(contDivisores<2){
    console.log("o numero e primo");
}else{
    console.log("o numero não e primo");
}
}

