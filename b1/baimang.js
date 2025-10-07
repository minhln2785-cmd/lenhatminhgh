//let nums =[5,3,6,9];

//const numbers =[1,2,3];
//const result = array.filter (function(element,index,array) {
   // return điều_kiện;
//});


//BAI TAP 1
//const array =[1,2,3,4,5];
//const double=array.map(function(num) {
    //return num*2;
//});
//console.log(double)
   // const even=array.filter(n => n %  2  ===0);
//console.log(even);
//const sum = array.reduce(function(A,B){
    //return A+B;
//})
//console.log(sum)



//BÀI TẬP 2
//const array[1,2,3,4,5];
//let sum=0;
//for(let i =0;i< array.length;i++){
//return sum+array[i];
//}
//console.log(sum)

//array.forEach(function(element,index){
      //console.log(PHẦN TỬ TẠI VỊ TRÍ {$index} {$element};
//});




 //const user = {
 // name: 'An',
  //name:{
    //name:'minhh',
  //},
  //contact: {
   // email: 'an@example.com'
  //}
  
///};

//const newUser = user;

//newUser.contact.email = 'new@example.com';

//onsole.log(user.contact.email); 
//console.log(user.name)



  //$(document).ready(function(){
      //$("#btnToggle").click(function(){
        //$("#doanVan").toggle();  
     // });
    //});
  
  const todos = []; 

    const form = document.getElementById('todoForm');
    const input = document.getElementById('todoInput');
    const list = document.getElementById('todoList');
    const submitBtn =document.getElementById('submitBtn');

    form.addEventListener('submit', function(event) {
      event.preventDefault(); 

      const text = input.value.trim();
      if (text !== '') {
        const newTodo = {
          id: Date.now(),
          text: text
        };
        todos.push(newTodo);       
        renderTodos();             
        input.value = '';        
      }
    });

    function renderTodos() {
      list.innerHTML = ''; 
      todos.forEach(todo => {
        const li = document.createElement('li');
        li.textContent = todo.text;
        list.appendChild(li);
      });
    }





















