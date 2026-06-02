document.addEventListener("DOMContentLoaded", () => {
    const texts = document.querySelectorAll(".typewriter");
    const button = document.querySelector(".button");
    const images = document.querySelectorAll(".image");
    const playlist = document.querySelector(".playlist");

    let index = 0;

    function typeNextText() {
        if (index >= texts.length) return;

        const currentText = texts[index];
        const currentImage = images[index];

        // get the original full text
        const fullText = currentText.textContent;

        // clear text to display it char by char
        currentText.textContent = "";

        // display current text and image
        currentText.classList.remove("hidden");
        currentImage.classList.remove("hidden");

        // add cursor
        currentText.classList.add("typing");

        let charIndex = 0;

        // function to type out each block of text
        function typeCharacter() {
            if (charIndex < fullText.length) {

                currentText.textContent += fullText.charAt(charIndex);
                charIndex++;

                setTimeout(typeCharacter, 70);
            } else {
                // make button activatable
                button.classList.remove("button-inactive");

                button.addEventListener("click", () => {
                    if (index === texts.length - 1) {
                        button.classList.add("hidden");
                        playlist.classList.remove("hidden");
                    } else {
                        button.classList.add("button-inactive");
                    }

                    // hide current text and image
                    currentText.classList.add("hidden");
                    currentImage.classList.add("hidden");

                    index++;
                    typeNextText();
                }, { once: true });
            }
        }

        typeCharacter();
    }

    typeNextText();
});