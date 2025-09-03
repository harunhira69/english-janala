const loadLesson = () =>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then(data=>displayLesson(data.data))
};
const loadLevelWord =(id)=>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`
   fetch(url)
   .then(res=>res.json())
   .then(data=>displayLoadLevel(data.data))
}
const displayLoadLevel = (words)=>{
    const getContainer = document.getElementById('word-container')
    getContainer.innerHTML = "";
    // 
    words.forEach((word=>{
        console.log(word)
        const createWordContainer = document.createElement('div')
        createWordContainer.innerHTML = `
         <div class="bg-white rounded-lg py-10 text-center px-5 space-y-4">
        <h2 class="font-bold text-2xl">${word.word}</h2>
        <p class="font-semibold">Meaning /Pronounciation</p>
        <p class="font-semibold text-2xl font-bangla">"${word.meaning} /${word.pronunciation}"</p>
        <div class="flex justify-between items-center">
            <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class=" fa-solid fa-circle-info"></i></button>
            <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class=" fa-solid fa-volume-high"></i></button>  
        </div>

    </div>
        `
        getContainer.appendChild(createWordContainer)
    }))

}
const displayLesson = (lessons)=>{
 const loadContainer = document.getElementById('label-container')
 loadContainer.innerHTML = "";
lessons.forEach((lesson=>{
   const createLesson = document.createElement("div")
   createLesson.innerHTML = `
       <button onClick ="loadLevelWord(${lesson.level_no})" class="btn btn-primary btn-outline">
       <i class="fa-solid fa-book"></i>Lesson-${lesson.level_no}</button>`
       loadContainer.append(createLesson)
}))



}


loadLesson();