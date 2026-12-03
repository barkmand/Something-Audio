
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
    /* clrData is only equal to the data of the currently selected color, this should be updated whenever you select another color */
} 

// #endregion FETCHING DATA

// #region ACTUAL FUNCTION

export async function fBoxVariables(){

    updateClrData()

    const productImg = document.querySelector(".fbox-img")

    const clrBtn = document.querySelector(".color-picker-btn")

    const clrMenu = document.querySelector(".clr-menu")
    const clrMenuContainer = document.querySelector(".clr-options-container")

    const price = document.querySelector(".price")
    const availability = document.querySelector(".availability")

    function updateClrInfo(){
        clrBtn.textContent = clrData.color
        productImg.src = clrData.src
        price.textContent = clrData.price
        availability.textContent = clrData.availability
    }

    updateClrInfo()

    const colorList = data.map(object => {
        return `<div id="${object.id}" class="clr-option unselectable">${object.color}</div>`
    }).join("")

    clrMenuContainer.insertAdjacentHTML(
        "beforeend", 
        colorList
    )

    const clrOptions = document.querySelectorAll(".clr-option")

    window.addEventListener("click", (e) => {
        if(!clrOptions.forEach(option => {return option.contains(e.target)}) && !clrBtn.contains(e.target)){
            clrMenu.classList.remove("active")
        }
    })

    clrBtn.addEventListener("click", () => {
        clrMenu.classList.toggle("active")
    })

    clrOptions.forEach(option => {
        option.addEventListener("click", () => {
            clrBtn.id = option.id
            updateClrData()
            updateClrInfo()
        })        
    });
}

// #endregion ACTUAL FUNCTION
