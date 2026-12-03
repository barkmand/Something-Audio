export function scroll() {

  // #region UP OR DOWN

    const nav = document.querySelector(".nav")
    const fBoxTop = document.querySelector(".fbox-top")
    const fBox = document.querySelector(".floating-box")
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
    
    const footer = document.querySelector(".footer")

    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry) => {
        if(entry.isIntersecting){
          fBox.classList.add("active")
          fBoxTop.classList.add("active")
        }else{
          fBox.classList.remove("active")
          fBoxTop.classList.remove("active")
        }
      })
    })
      
    observer.observe(footer)

// #endregion NOT REALLY STICKY POSITIONING

}
