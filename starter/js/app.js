
const getElement = (selector) => {
  const element = document.querySelector(selector)
  if (element) return element
  throw Error (
    `Please double check your classes, unable to fine class ${selector}`
  )
}

const links = getElement('.nav-links')
const navBtn = getElement('.nav-btn')


  navBtn.addEventListener('click', ()=> {
    links.classList.toggle('show-menu')
  } )

const date = getElement('.date')
const currentYear = new Date().getFullYear()
date.textContent = currentYear