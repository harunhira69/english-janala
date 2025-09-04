const createElement = (arr)=>{
    const htmlElemet = arr.map(el=>`<span class="btn"> ${el}</span>`);
    return(htmlElemet.join(" "))
}
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status)=>{
    if(status==true){
        document.getElementById('spinner').classList.remove("hidden")
        document.getElementById('word-container').classList.add("hidden")
    }
    else{
        document.getElementById('word-container').classList.remove("hidden")
        document.getElementById('spinner').classList.add("hidden")
    }
}

const loadLesson = () =>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then(data=>displayLesson(data.data))
};
const loadLevelWord =(id)=>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`
   fetch(url)
   .then(res=>res.json())
   .then(data=>{
    removeClass()
    const clickBtn = document.getElementById(`lesson-btn-${id}`)
    clickBtn.classList.add("active");
    displayLoadLevel(data.data)
   })
}
const removeClass = () =>{
    const removeBtn = document.querySelectorAll('.lesson-btn')
    removeBtn.forEach((btn=>btn.classList.remove("active")))
    
    
}
const loadWordDetail = async (id)=>{
    manageSpinner(true)
    const url =`https://openapi.programming-hero.com/api/word/${id}`
   const res = await fetch(url)
   const details = await (res.json())
   displayWordDetails(details.data)

}
const displayWordDetails = (word)=>{
    const detailsBox = document.getElementById('details-container');
    detailsBox.innerHTML = ` <div id="details-container" class="space-y-5">
    <div>
      <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>  :${word.pronunciation})</h2>
    </div>
        <div>
      <h2 class="font-bold">Meaning</h2>
      <p class="font-bangla">${word.meaning}</p>

    </div>
         <div>
      <h2 class="font-bold">Example</h2>
      <p>${word.sentence}</p>
      
    </div>
          <div>
      <h2 class="font-bold font-bangla">সমার্থক শব্দ গুলো</h2>
      <div>${createElement(word.synonyms)}
    
      
    </div>
   
    
    </div>
      <div class="modal-action">
    <form method="dialog">
      <button class="btn">Close</button>
    </form>
  </div>`
    document.getElementById('word_modal').showModal()
}
const displayLoadLevel = (words)=>{
    const getContainer = document.getElementById('word-container')
    getContainer.innerHTML = "";
    if(words.length==0){
        getContainer.innerHTML =`<div class="col-span-full text-center rounded-xl space-y-4 py-10">
        <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class=" font-bangla text-xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <p class="text-4xl font-bold">নেক্সট Lesson এ যান</p>
    </div>`
     manageSpinner(false);
    return;
    }
    // 
    words.forEach((word=>{
   
        
        const createWordContainer = document.createElement('div')
        createWordContainer.innerHTML = `
         <div class="bg-white rounded-lg py-10 text-center px-5 space-y-4">
        <h2 class="font-bold text-2xl">${word.word ? word.word:"শব্দ পাওয়া যায় নি"}</h2>
        <p class="font-semibold">Meaning /Pronounciation</p>
        <p class="font-semibold text-2xl font-bangla">"${word.meaning?word.meaning:'Not Found'} /${word.pronunciation?word.pronunciation:"coming soon"}"</p>
        <div class="flex justify-between items-center">
            <button onClick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class=" fa-solid fa-circle-info"></i></button>
            <button onClick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class=" fa-solid fa-volume-high"></i></button>  
        </div>

    </div>
        `
        getContainer.appendChild(createWordContainer)
    }));
    manageSpinner(false);

};
const displayLesson = (lessons)=>{
 const loadContainer = document.getElementById('label-container')
 loadContainer.innerHTML = "";
lessons.forEach((lesson=>{
   const createLesson = document.createElement("div")
   createLesson.innerHTML = `
       <button id="lesson-btn-${lesson.level_no}" onClick ="loadLevelWord(${lesson.level_no})" class="btn btn-primary btn-outline lesson-btn">
       <i class="fa-solid fa-book"></i>Lesson-${lesson.level_no}</button>`
       loadContainer.append(createLesson)
}))



}



loadLesson();
document.getElementById('btn-search').addEventListener('click',()=>{
    removeClass()
const input = document.getElementById('input-search');
const searchValue = input.value.trim().toLowerCase();
fetch('https://openapi.programming-hero.com/api/words/all')
.then(res=>res.json())
.then((data=>{
    const allWords = data.data;
const filterWord = allWords.filter((word) =>
    word.word.toLowerCase().includes(searchValue)
);
displayLoadLevel(filterWord);
}))
})