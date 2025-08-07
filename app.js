 const wrapper=document.querySelector('.sliderWrapper');
//  wrapper.style.transform='translateX(-400vw)';
const menuItems=document.querySelectorAll('.menuItem');
// console.log(menuItems);
const products = [
  {
    id: 1,
    title: "Air Force",
    price: 119,
    colors: [
      {
        code: "black",
        img: "./img/air.png",
      },
      {
        code: "darkblue",
        img: "./img/air2.png",
      },
    ],
  },
  {
    id: 2,
    title: "Air Jordan",
    price: 149,
    colors: [
      {
        code: "lightgray",
        img: "./img/jordan.png",
      },
      {
        code: "green",
        img: "./img/jordan2.png",
      },
    ],
  },
  {
    id: 3,
    title: "Blazer",
    price: 109,
    colors: [
      {
        code: "lightgray",
        img: "./img/blazer.png",
      },
      {
        code: "green",
        img: "./img/blazer2.png",
      },
    ],
  },
  {
    id: 4,
    title: "Crater",
    price: 129,
    colors: [
      {
        code: "black",
        img: "./img/crater.png",
      },
      {
        code: "lightgray",
        img: "./img/crater2.png",
      },
    ],
  },
  {
    id: 5,
    title: "Hippie",
    price: 99,
    colors: [
      {
        code: "gray",
        img: "./img/hippie.png",
      },
      {
        code: "black",
        img: "./img/hippie2.png",
      },
    ],
  },
];
// console.log(typeof(products))
let choosenProduct=products[0];
const currentProductImg=document.querySelector('.productImg');
const currentProductTitle=document.querySelector('.productTitle');
const currentProductPrice=document.querySelector('.productPrice');
const currentProductColor=document.querySelectorAll('.color');
const currentProductSizes=document.querySelectorAll('.size');
// console.log(document.querySelector('.sliderTitle'));
// console.log(currentProductColor)
console.log(currentProductImg);

currentProductColor.forEach((item,index)=>{
    console.log(item);
     if(index===0){
                item.style.backgroundColor=choosenProduct.colors[0].code;
                item.addEventListener('click',()=>{
                    currentProductImg.src=choosenProduct.colors[0].img;
                    
                })
            }
            else{
                item.style.backgroundColor=choosenProduct.colors[1].code;
                    item.addEventListener('click',()=>{
                    currentProductImg.src=choosenProduct.colors[1].img;
                })

            }
})
menuItems.forEach((item,index) => {
    item.addEventListener('click',()=>{
        wrapper.style.transform=`translateX(${-100 * index}vw)`
        choosenProduct=products[index];
        currentProductTitle.textContent=choosenProduct.title;
        currentProductPrice.textContent='$'+choosenProduct.price;
        // console.log(choosenProduct.title);
        // console.log(currentProductTitle);
        // document.querySelector('.sliderPrice').textContent='$'+choosenProduct.price;
        currentProductImg.src=choosenProduct.colors[0].img;
        currentProductColor.forEach((item,index)=>{
            if(index===0){
                item.style.backgroundColor=choosenProduct.colors[0].code;
                item.addEventListener('click',()=>{
                    currentProductImg.src=choosenProduct.colors[0].img;
                    
                })
            }
            else{
                item.style.backgroundColor=choosenProduct.colors[1].code;
                    item.addEventListener('click',()=>{
                    currentProductImg.src=choosenProduct.colors[1].img;
                })

            }
        })       
    })

    // console.log(item);
});
currentProductSizes.forEach((size, index) => {
  size.addEventListener("click", () => {
    currentProductSizes.forEach((size) => {
      size.style.backgroundColor = "white";
      size.style.color = "black";
    });
    size.style.backgroundColor = "black";
    size.style.color = "white";
  });
});

let payment=document.querySelector('.payment');
let productBtn=document.querySelector('.productButton');
let closeBtn=document.querySelector('.close');
productBtn.addEventListener('click',()=>{
  payment.style.display='flex';
})
closeBtn.addEventListener('click',()=>{
  payment.style.display='none';
})
