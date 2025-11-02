const dropdown1 = document.querySelector(".dropdown1");
const btnDrop1 = document.querySelector(".bloc-top1");

let toggleIndex1 = 0;

btnDrop1.addEventListener('click', () => {

  if(toggleIndex1 === 0){
    dropdown1.style.height = `${dropdown1.scrollHeight}px`;
    toggleIndex1++;
  } else {
       dropdown1.style.height = `${btnDrop1.scrollHeight}px`;
       toggleIndex1--;
  }

})
