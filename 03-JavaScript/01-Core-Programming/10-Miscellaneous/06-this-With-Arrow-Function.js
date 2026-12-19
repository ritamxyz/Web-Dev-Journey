let student = {
    name: "Ritam",
    marks: 377,
    prop: this,  //global scope
    getName: function(){
        console.log(this);
        console.log(this.name);
    },
    getMarks: ()=>{
        console.log(this);
        console.log(this.marks);
    },
    getInfo1: function(){
        setTimeout( () => {
            console.log(this);
        }, 2000);
    },
    getInfo2: function(){
        setTimeout( function() {
            console.log(this);
        }, 2000);
    }
}