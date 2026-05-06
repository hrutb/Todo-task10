let todoArr = [
        {
          todoItem: "CSS",
          todoId: "we12-231-231wd-ew112e",
        },
        {
          todoItem: "JS & ES6",
          todoId: "qwe12-231-231wd-ew2e",
        },
        {
          todoItem: "HTML",
          todoId: "2qe12-231-231wd-2e",
        }
]; 


const todoContainer=document.getElementById('todoContainer'); 
const todoForm=document.getElementById('todoForm'); 
const todoItemControl=document.getElementById('todoItemControl'); 
const addTodo=document.getElementById('addTodo'); 
const updateTodo=document.getElementById('updateTodo'); 
const para=document.getElementById('para'); 



function createArr(arr){ 
 let res ='' ;
 arr.forEach(ele => {
         res +=`<li  id="${ele.todoId}"  class="list-group-item d-flex d-flex justify-content-between">
                    <strong>${ele.todoItem}</strong>
                    <div>
                      <i  onclick="onEdit(this)"  class="fa-solid fa-pen-to-square text-primary"></i>
                      <i  onclick="onRemove(this)" class="fa-solid fa-trash text-danger"></i>
                    </div>
                   </li>`
 });

 todoContainer.innerHTML=res;
}
createArr(todoArr);


function todoSubmit(eve){
        eve.preventDefault(); 

       let newObj={ 
         todoItem:todoItemControl.value,
         todoId:Date.now().toString()
       }  
       
    todoArr.push(newObj);
    if(todoArr.length>0){ 
          todoContainer.classList.remove('d-none');
           para.classList.add('d-none'); 
        }
    let li =document.createElement('li'); 
       li.className ="list-group-item  d-flex justify-content-between"; 
      li.id=newObj.todoId; 
      li.innerHTML= ` <strong>${newObj.todoItem}</strong>
                    <div>
                      <i  onclick="onEdit(this)"   class="fa-solid fa-pen-to-square text-primary"></i>
                      <i onclick="onRemove(this)" class="fa-solid fa-trash text-danger"></i>
                    </div>`  
// let ul= document.querySelector('ul');
//     ul.append(li);
 todoContainer.append(li);
}


function onRemove(ele){ 
     let remove= ele.closest('li').id; 

     let getindex=todoArr.findIndex(ele=>ele.todoId===remove); 

     todoArr.splice(getindex,1); 
      ele.closest('li').remove();
   
      if(todoArr.length===0 ){ 
          todoContainer.classList.add('d-none');
           para.classList.remove('d-none'); 
        }
} 

let editId 
function onEdit(ele){ 
            editId =ele.closest('li').id; 

        let  editObj =todoArr.find(ele=>ele.todoId===editId);
   todoItemControl.value = editObj.todoItem ;

   addTodo.classList.add('d-none') ;
   updateTodo.classList.remove('d-none')
  
} 

function onUpdate(){ 
   let update = editId; 

let updateObj ={ 
 todoItem: todoItemControl.value ,
    todoId: update     
  }

let getIndex = todoArr.findIndex(ele=>ele.todoId===update); 
 todoArr[getIndex] =updateObj; 
 

 let li=document.getElementById(update) ;
  li.querySelector('strong').innerText= updateObj.todoItem ;
  
   addTodo.classList.remove('d-none') ;
   updateTodo.classList.add('d-none')
 todoForm.reset();
}



todoForm.addEventListener('submit',todoSubmit); 
updateTodo.addEventListener('click',onUpdate)