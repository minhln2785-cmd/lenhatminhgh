let a =6;
for(let i=1;i<=10;i++) {
    console.log(a + " x " + i + " = " + (a * i))
}
 let i=1;
 while (i<=100) {
    console.log(i);
    i++;
 }

 function greet(name) {
    console.log("XIN CHAO"+ " "+  name); 
 }
 greet ("MINH"); 
 function add(a,b){
    console.log(a+b)
 }
 add(3,5)

 const xinchao = () => console.log("CHAO ME TUAN MINH");
 xinchao()

 
 const nhandoi = (a, b) => a * b;
 nhandoi(3,5)

const myPromise =new Promise ((resolve,reject) => {
  const success = true;
   if (success){
         resolve("success");
   }else{
      reject("loi");
      }
});

myPromise
.then((result) => {
  console.log("thanh cong:",result);
})
.catch((error) => {
   console.log("that bai:",error);
});

   const getData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Dữ liệu đã tải xong!");
    }, 1500);
  });
};

async function main() {
  console.log("Bắt đầu tải...");
  const result = await getData();
  console.log(result);
  console.log("Hoàn tất.");
}

main();


const el = document.getElementById("demo");
  console.log(el.textContent); // "Xin chào"

