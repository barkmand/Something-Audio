export function scroll() {

  // #region UP OR DOWN

    const nav = document.querySelector(".nav")
    const fBoxTop = document.querySelector(".fbox-top")
  let position = window.pageYOffset;
  let check = false
  
  window.addEventListener("scroll", () => {
    let scroll = window.pageYOffset;

    if (scroll > position && check) {
        nav.classList.add("inactive")
        fBoxTop.classList.add("inactive")
    }else{
        nav.classList.remove("inactive")
        fBoxTop.classList.remove("inactive")
    }
    position = scroll;
    if(!check){
        check = true
    }
  });

  // #endregion UP OR DOWN

//   #region NOT REALLY STICKY POSITIONING

const options = {
  root: document.querySelector(".footer"),
  rootMargin: "0px",
  scrollMargin: "0px",
  threshold: 0.0001,
};

const fBox = document.querySelector(".floating-box")

function toggleFboxAbsolute(){
    fBox.classList.toggle("active")
    fBoxTop.classList.toggle("active")
}

const observer = new IntersectionObserver(callback, options);

// #endregion NOT REALLY STICKY POSITIONING

}
