let myObject = {
    myMethod() { console.log( this ); },
    myEnclosingMethod: function () {
        this.myArrowFuntion = () => { console.log( this ) };
    }

    myObject.myEnclosingMethod();
    myObject.myArrowFunction();
}