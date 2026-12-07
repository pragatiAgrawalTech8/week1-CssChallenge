const cursor = document.querySelector("#cursor")
const pointer = document.querySelector(".pointer")

pointer.addEventListener("mousemove",function(dets){
    gsap.to(cursor,{
        x:dets.x,
        y:dets.y,
        ease:"back"
    })
})