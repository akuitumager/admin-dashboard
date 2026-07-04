const card = document.getElementById(`project`);
for (let i = 0;i < 4;i++){
    let kotak = document.createElement(`div`);
    kotak.textContent =`project ${i+1}`;
    kotak.classList.add(`kotak`);
    card.appendChild(kotak);
}