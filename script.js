// Počkáme, až se načte celý obsah stránky
document.addEventListener("DOMContentLoaded", () => {
    
    // Najdeme obrázek na stránce
    const mainImage = document.querySelector("main img");
    
    // Pokud na stránce nějaký obrázek je, přidáme na něj interaktivní efekt
    if (mainImage) {
        mainImage.style.cursor = "pointer";
        mainImage.style.transition = "transform 0.3s ease";

        // Efekt: Po najetí myší se obrázek mírně zvětší
        mainImage.addEventListener("mouseover", () => {
            mainImage.style.transform = "scale(1.05)";
        });

        // Efekt: Po odjetí myší se vrátí do původní velikosti
        mainImage.addEventListener("mouseout", () => {
            mainImage.style.transform = "scale(1)";
        });

        // Efekt: Po kliknutí na obrázek se zobrazí vyskakovací okno s popiskem (alt textem)
        mainImage.addEventListener("click", () => {
            alert(`Zobrazený obrázek: ${mainImage.alt}`);
        });
    }
});