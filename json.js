var products = [
  { id: "P001", name: "Wireless Mouse", rate: 599, offer: "10% off" },
  { id: "P002", name: "Bluetooth Headphones", rate: 1499, offer: "15% off" },
  { id: "P003", name: "USB-C Charger", rate: 899, offer: "5% off" },
  { id: "P004", name: "Laptop Stand", rate: 799, offer: "20% off" },
  { id: "P005", name: "Smartwatch", rate: 2999, offer: "25% off" },
  { id: "P006", name: "Portable Speaker", rate: 1299, offer: "12% off" },
  { id: "P007", name: "LED Desk Lamp", rate: 699, offer: "18% off" },
  { id: "P008", name: "External Hard Drive", rate: 3599, offer: "10% off" },
  { id: "P009", name: "Gaming Keyboard", rate: 1999, offer: "22% off" },
  { id: "P010", name: "Fitness Band", rate: 1799, offer: "30% off" }
];

var sales = [
  { id: "P001", date_of_purchase: "2025-10-01", qty: 3 },
  { id: "P002", date_of_purchase: "2025-09-28", qty: 2 },
  { id: "P003", date_of_purchase: "2025-10-02", qty: 4 },
  { id: "P004", date_of_purchase: "2025-09-30", qty: 5 },
  { id: "P005", date_of_purchase: "2025-10-03", qty: 2 },
  { id: "P006", date_of_purchase: "2025-10-04", qty: 3 },
  { id: "P007", date_of_purchase: "2025-09-27", qty: 6 },
  { id: "P008", date_of_purchase: "2025-09-29", qty: 1 },
  { id: "P009", date_of_purchase: "2025-10-05", qty: 2 },
  { id: "P010", date_of_purchase: "2025-10-06", qty: 4 }
];

function show() {
  // var K1=Object.keys(products)
  // var K2=Object.keys(sales)
  // var V1=Object.values(products)
  // var V2=Object.values(sales)
  // K1.filter
  var htm = `<table border='1' cellspacing='0'  bgcolor="#FFE2E2" align='center'>`
  htm += `<caption> <b>Details of Products </caption>`
  htm += `<tr><td><b>Id</b></td>
    <td><b>Name</b></td>
    <td><b>Date of Pruchse </b></td>
    <td> <b>M R P per item </b></td>
    <td><b>Offer </b></td>
        <td><b>Sale Price per item </b></td>
    <td><b> Quentity </b></td>
    <td><b>Amount</b></td>
    </tr>`

  products.filter(function (item, i) { // filter replace with map  and sort function
    var s = sales.find(element => element.id == item.id) // if usage another functin like findindex they return undifine value 
    {

      var discountedPrice = item.rate - (item.rate * (parseFloat(item.offer) / 100))
      htm += `<tr>
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${s.date_of_purchase}</td>
        <td >&#8377; ${item.rate}</td>
        
        <td>${item.offer}</td>
        <td>&#8377; ${discountedPrice.toFixed(2)}</td>

        <td align='center'>${s.qty}</td>
        <td>&#8377; ${(s.qty * discountedPrice).toFixed(2)}</td>
        </tr>`
    }

  })
  {
  }
  htm += `</table>`
  // const {name,rate,...r}=products[0]
  // // console.log(name,rate)
  // // console.log(r)
  // list={rollno:100,name:"Ajay"}
  // marks={physic:100,maths:99,chemistry:89}
  // final={...list,...marks}
  // console.log('Final',final)
  result.innerHTML = htm
  
}

