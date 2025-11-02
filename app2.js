const dropdown2 = document.querySelector(".dropdown2");
const btnDrop2 = document.querySelector(".bloc-top2");

let toggleIndex2 = 0;

btnDrop2.addEventListener('click', () => {

  if(toggleIndex2 === 0){
    dropdown2.style.height = `${dropdown2.scrollHeight}px`;
    toggleIndex2++;
  } else {
       dropdown2.style.height = `${btnDrop2.scrollHeight}px`;
       toggleIndex2--;
  }

})
