const btnTasks = document.querySelectorAll('.btn-addcard')

btnTasks.forEach((button) =>{
    console.log(button)
    button.addEventListener("click", (event)=>{
        console.log(event.target)
    })
})