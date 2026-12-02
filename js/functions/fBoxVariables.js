
// #region FETCHING DATA

export async function fetchProductData() {
  try {
    const response = await fetch("./js/data/product-info.json");
    const data = await response.json();
    return data;
} catch (error) {
    console.error("Error fetching or parsing data", error);
}
}

const data = await fetchProductData();

let clrData

function updateClrData(){
    clrData = data.find(subject => subject.id == document.querySelector(".color-picker-btn").id)
} 

// #endregion FETCHING DATA

// #region ACTUAL FUNCTION

export async function fBoxVariables(){

    updateClrData()

    const productImg = document.querySelector(".fbox-img")

    const clrBtn = document.querySelector(".color-picker-btn")
    const cartBtn = document.querySelector(".add-to-cart-btn")

    const clrMenu = document.querySelector(".clr-menu")

    const price = document.querySelector(".price")
    const availability = document.querySelector(".availability")

    clrBtn.textContent = clrData.color
    productImg.src = clrData.src

    window.addEventListener("click", (e) => {
        if(clrMenu.classList.contains("active") && e.target != (clrMenu || clrBtn)){
            clrMenu.classList.remove("active")
        }
    })

    clrBtn.addEventListener("click", () => {
            clrMenu.classList.toggle("active")
    })
}

// #endregion ACTUAL FUNCTION
