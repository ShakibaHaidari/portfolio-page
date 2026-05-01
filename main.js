const revealElement = document.querySelectorAll(
    ".card, .section, .hero h1, .hero p"
);
const observer = new IntersectionObserver((entries) =>{
    entries.forEach((entry) =>{
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
            entry.target.style.transition = "0.8s ease";
        }
    })
})

revealElement.forEach((el) =>{
    el.style.opacity=0;
    el.style.transform = "translateY(40px)";
    observer.observe(el);
});