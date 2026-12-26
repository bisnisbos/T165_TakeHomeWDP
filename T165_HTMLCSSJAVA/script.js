const layer = document.querySelectorAll("[data-depth]"); /* masukin data layer" yang ada data depthny kita ke semacam array  */
const power = 100;
console.log(layer)
document.addEventListener("mousemove", function(e){
    const y = e.clientY / window.innerHeight - 0.5;
    const x = e.clientX / window.innerWidth - 0.5;

    // simpelnya ini ngitung x sama y kita sesuai dengan yang sekarang dan dibagi ukuran window/ layar kita

    layer.forEach(function(el){
        const tengah = Number(el.dataset.depth);
        el.style.setProperty("--gx", -x * power * tengah + "px");
        el.style.setProperty("--gy", -y * power * tengah + "px"); 
        // rmus itung jarak geser sesuai posisi mouse sm data depth
    });
}); 