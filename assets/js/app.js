let todoArr = [
	{
		todoItem: "css",
		todoId: "1"
	},
	{
		todoItem: "html",
		todoId: "2"
	}
]

const todoform = document.getElementById('todoform');
const todoItemControl = document.getElementById('todoItem');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');
const todolist = document.getElementById('todolist');



const uuid = () => {
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
		const random = Math.random() * 16 | 0;
		const value = character === 'x' ? random : (random & 0x3 | 0x8);
		return value.toString(16);
	});
};


function createLists(arr) {
	let result = `<ul class="list-group">`
	arr.forEach(ele => {
		result += `<li 
		id="${ele.todoId}"
		 class="list-group-item d-flex justify-content-between align-items-center">
		<strong>${ele.todoItem}</strong>
		<div>
		   <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
		   <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
		</div>
		</li>`

	})
	result += `</ul>`
	const todoContainer = document.getElementById('todoContainer');
	todoContainer.innerHTML = result
}
createLists(todoArr)


function onTodosubmit(eve){
	eve.preventDefault()
	let todoObj = {
		todoItem: todoItemControl.value,
		todoId: uuid()
	}
	todoform.reset()
	todoArr.unshift(todoObj)

	let li = document.createElement('li');
	li.id=todoObj.todoId;
	li.className = 'list-group-item d-flex justify-content-between align-items-center'
	li.innerHTML = `
            <strong>${todoObj.todoItem}</strong>
                      <div>
                         <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
		                  <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
		               </div>


`
	let ul = document.querySelector('#todoContainer ul')
	ul.prepend(li)



	Swal.fire({
		title: `New todo item ${todoObj.todoItem} is added successfully`,
		timer: 3000,
	})

}


function onRemove(ele){
let REMOVE_ID = ele.closest('li').id
let getConfirm=confirm(
	`Are you sure you want to remove this todo item with id ${REMOVE_ID}`
)
if(getConfirm) {
let getIndex=todoArr.findIndex(t => t.todoId === REMOVE_ID)
todoArr.splice(getIndex, 1)
ele.closest('li').remove()
}
}
let EDIT_ID
function onEdit(ele){
	let EDIT_ID = ele.closest('li').id;
	let EDIT_OBJ = todoArr.find(t => t.todoId === EDIT_ID);
	todoItemControl.value = EDIT_OBJ.todoItem
	addTodoBtn.classList.add('d-none')
	updateTodoBtn.classList.remove('d-none')
}

function onTodoUpdate(){
let UPDATED_OBJ = {
	todoItem:todoItemControl.value,
	todoId:EDIT_ID
}
todoform.reset()

let getIndex = todoArr.findIndex(t=>t.todoId === EDIT_ID)
todoArr[getIndex] = UPDATED_OBJ

updateTodoBtn.classList.add('d-none')
addTodoBtn.classList.remove('d-none')

let li=document.getElementById(EDIT_ID).firstElementChild
li.innerText=UPDATED_OBJ.todoItem



}


todoform.addEventListener('submit', onTodosubmit)
updateTodoBtn.addEventListener('click',onTodoUpdate)

