function n(numeri) {
    for (let i = 1; i <= numeri; i++) {

        if(i % 15 == 0){

            console.log('fizz');

        }else if(i % 5 == 0){

            console.log('buzz');

        }else if(i % 3 == 0){

            console.log('fizzbuzz');  

        }else{

            console.log(i);

        }
        
    }
    
}

n(100);