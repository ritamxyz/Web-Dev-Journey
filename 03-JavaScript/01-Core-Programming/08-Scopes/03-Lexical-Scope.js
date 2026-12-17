function outerFn(){
    let x = 10;
    let y = 20;

    function innerFn(){
        console.log(x);     //Lexical Scope
        console.log(y);     //x and y are accessable, no error

        let a = 30;
    }

    console.log(a);     //error
}