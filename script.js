
const scroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
});

function firstPageAnim() {
    var tl = gsap.timeline();

    tl.from(".nav",{
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut 
    })
    .to(".boundingelem",{
        y:'0',
        duration:2,
        ease:Expo.easeInOut,
        delay:-1,
        stagger: .2
    })
    .from(".hero-footer",{
        y:'-10',
        opacity:0,
        duration:1.5,
        delay:-1,
        ease:Expo.easeInOut
    })
    
}
firstPageAnim()

var timeout;
function circleskew() {
    var xscale = 1
    var yscale =1

    var prevX = 0
    var prevY = 0

    window.addEventListener('mousemove',function (dets) {
        this.clearTimeout(timeout)
        var Xdiff =dets.clientX - prevX
        var Ydiff = dets.clientY - prevY

        Xscale = gsap.utils.clamp(.8,1.2,Xdiff)
        Yscale = gsap.utils.clamp(.8,1.2,Ydiff)

        prevX = dets.clientX
        prevY = dets.clientY

        console.log(Xdiff,Ydiff);

        circlemouse(Xscale,Yscale)

        timeout = setTimeout(() => {
            document.querySelector(".minicircle").style.transform = `translate(${dets.clientX}px,${dets.clientY}px) scale(1,1)`
        }, 100);

    })
}

circleskew()

function circlemouse(Xscale,Yscale) {
    window.addEventListener('mousemove', function (dets) {
        // console.log(dets);
        document.querySelector(".minicircle").style.transform = `translate(${dets.clientX}px,${dets.clientY}px) scale(${Xscale},${Yscale})`
    })
}

circlemouse()

