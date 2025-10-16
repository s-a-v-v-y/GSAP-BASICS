gsap.to("#box1",{
    x:1100,
    duration:4,
    delay:2,
    rotate:360,
    backgroundColor:"orange",
    borderRadius:"600%",
    scale:0.5,
    repeat:-1,
    yoyo:true,
    ease:"bounce"
});
                    
                                  //gsap.to --- initial to final position
                                  // gsap.from --- final to initial position



gsap.from("#box2",{
    x:1100,
    duration:4,
    delay:2,
    backgroundColor:"blue",
    borderRadius:"60%",
    scale:0.5,
    rotate:360,
    repeat:-1,
    yoyo:true,
    ease:"bounce"
});


gsap.from("h1",{
    opacity:0,
    duration:2,
    delay:1,
    y:20,
    stagger:0.5,
    ease:"bounce"
    
})

var tl=gsap.timeline()
tl.to("#box3",{
    x:1100,
    rotate:360,
    duration:4,
    backgroundColor:"orange",
    delay:2,
    borderRadius:"600%",
    scale:0.5,
})
tl.to("#box4",{
    x:1100,
    rotate:360,
    duration:4,
    delay:2,
    backgroundColor:"blue",
    borderRadius:"60%",
    scale:0.5,
});