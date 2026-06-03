const nota = document.getElementById("inputNota")
const btn = document.getElementById("btnAgregar")


function mostrar(e) {
    btn.addEventListener("click", (e)=>{
        e.preventDefault()
        const tarea = nota.value;
        const container = document.getElementById("listaNotas")
        

        const li = document.createElement("li");    
        li.textContent = tarea;
        container.appendChild(li); 
        nota.value = ""

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "✕";
        btnEliminar.addEventListener("click", () => li.remove());
        li.appendChild(btnEliminar);
    })
}

mostrar()