// OBJECT

var obj = {
	name: "Ayaan",
	age: 12,
};

// Object.freeze(obj) // freese object data not to change
// obj.age = 25

// console.log(obj.name, obj.age === '12');

// function()
// function abc(a,b,c){

// }

// console.log(abc.length, typeof abc);

// async / await
// var data = await fetch(`https://jsonplaceholder.typicode.com/posts/1`)
// var res = await data.json()

// console.log(res);

async function abcd() {
	var data = await fetch(`https://jsonplaceholder.typicode.com/posts/1`);
	var ans = await data.json();

	console.log(ans);
}

abcd()