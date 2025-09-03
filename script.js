const loadLesson = () =>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then(data=>displayLesson(data.data))
};
const displayLesson = (lessons)=>{
 const loadContainer = document.getElementById('label-container')
 loadContainer.innerHTML = "";
lessons.forEach((lesson=>{
   const createLesson = document.createElement("div")
   createLesson.innerHTML = `
       <button class="btn btn-primary btn-outline">
       <i class="fa-solid fa-book"></i>Lesson-${lesson.level_no}</button>`
       loadContainer.append(createLesson)
}))



}


loadLesson();