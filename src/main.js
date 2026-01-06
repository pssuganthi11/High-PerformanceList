

const listlementEl = document.getElementById("listelement");

// console.log(listlementEl.innerHTML);

// const listheadEl = document.getElementById("listhead");

// console.log(listheadEl.innerHTML ,"innerHTML");
// console.log(listheadEl.innerText,"innerText");
// console.log(listheadEl.textContent,"textContent");

//array with 50 products

const product = [
  "product 1",
  "product 2",
  "product 3",
  "product 4",
  "product 5",
  "product 6",
  "product 7",
  "product 8",
  "product 9",
  "product 10",
  "product 11",
  "product 12",
  "product 13",
  "product 14",
  "product 15",
  "product 16",
  "product 17",
  "product 18",
  "product 19",
  "product 20",
  "product 21",
  "product 22",
  "product 23",
  "product 24",
  "product 25",
  "product 26",
  "product 27",
  "product 28",
  "product 29",
  "product 30",
  "product 31",
  "product 32",
  "product 33",
  "product 34",
  "product 35",
  "product 36",
  "product 37",
  "product 38",
  "product 39",
  "product 40",
  "product 41",
  "product 42",
  "product 43",
  "product 44",
  "product 45",
  "product 46",
  "product 47",
  "product 48",
  "product 49",
  "product 50"
];

//create fragments
const productFragment = document.createDocumentFragment()

//looping the product

for(let i=0 ;i<=product.length;i++){
  const li = document.createElement('li');
  li.textContent = product[i];
  li.className = "products";
  productFragment.append(li);
}

//append fragmentcontent  in list

listlementEl.append(productFragment);
console.dir(listlementEl);
