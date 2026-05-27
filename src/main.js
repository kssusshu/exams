import './style.css'

const app = document.getElementById('app')
const form = document.createElement('form')
form.classList.add('form')
const question = document.createElement('input')
question.placeholder = "Введите ваш вопрос."
const button = document.createElement('button')
button.textContent = "Добавить"
button.type = 'button'

question.className = "border border-indigo-100 shadow-md"
button.className = "border border-indigo-600 shadow-xl"

form.append(
  question,
  button
)


app.append(form)

button.addEventListener('click',CallBack);

function CallBack(){
  const questionInfo = question.value
  app.append(GetCard(questionInfo))
}

function GetCard(question){
  const card = document.createElement('card')
  card.classList.add('card')
  const h3 = document.createElement('h3')
  h3.textContent = question



  const edit = document.createElement('button')
  edit.textContent = "Редактировать"
  edit.type = 'button'
  edit.addEventListener('click', function(){
    const EditValuequestion = prompt("Введите новый вопрос.")

    h3.textContent = EditValuequestion
  })
  edit.className = "border border-yellow-700 edit"

  const delite = document.createElement('button')
  delite.textContent = "Удалить"
  delite.type = 'button'
  delite.addEventListener('click', function(){
    card.remove()
  })
  delite.className = "border border-red-800 delite"

  const completed = document.createElement('button')
  completed.typr = "button"
  completed.classList.add('completed')
  completed.textContent = "Выполнено"
  completed.addEventListener('click', function(){
    edit.remove()
    completed.remove()
    card.classList.add('completeTask')
  })
  completed.className = "border border-emerald-700 completed"

  card.append(h3, edit, delite,completed)
  return card
}