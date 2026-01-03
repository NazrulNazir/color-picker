const colorPicker = document.getElementById('color-picker');
const colorAllClear = document.getElementById("clear-all");
const colorsAira = document.getElementById("colors-aria");


const getColor = [];

// const getColor = JSON.parse(localStorage.getItem("colors"));


colorPicker.addEventListener("click", async() => {
    const eyeDropper = new EyeDropper();
    // console.log(eyeDropper);
    let {sRGBHex} = await eyeDropper.open();
    console.log(sRGBHex);
    getColor.push(sRGBHex);
    localStorage.setItem("colors",JSON.stringify(getColor));

    console.log(getColor);
    navigator.clipboard.writeText(sRGBHex);
    newFun();
});


const newFun = () => {
    if (!getColor.length) {
        return
    }
        colorsAira.innerHTML = getColor.map ((colors) => `
            <li>
                <span class="color-div" style="background-color:${colors}"></span>
                <span class="color-code">${colors}</span>
            </li>
        `).join("");
}


// colors clear
colorAllClear.addEventListener("click", () => {
    localStorage.clear();
})

console.log(getColor);