var arr = [1,2,3,4]

// forEach loop


arr.forEach(function (val){
    val += 2
    console.log(val)
}) 


// map


var ans = arr.map(function (val){
    return val +2;
})

console.log(ans);


// filter


var ans = arr.filter(function(val){
    if(val >= 3) return true;
    else return false;
})

console.log(ans)


// find

var ans = arr.find(function(val){
    if(val === 2){
        return val;
    }
})

console.log(ans);


// indexOf()

console.log(arr.indexOf(3));

