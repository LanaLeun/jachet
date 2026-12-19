const categoryList = document.getElementById('categoryList')
const local = document.getElementById('local')
const objectList = document.getElementById('objectList')
const nameTitles = document.getElementById('nameTitles')
const objectName = document.getElementById('objectName')
const namelist = document.getElementById('namelist')

const tovar = [
    { id: 1, title: "Плетенный мячик", category: "Мячик", done: true, description: "Надежный плетеный мячик" },
    { id: 2, title: "Дразнлка с перьями", category: "Дразнилка", done: false, description: "Увлекательная дразнилка с яркими перьями" },
    { id: 3, title: "Дразнилка на стену", category: "Дразнилка", done: true, description: "Удобная дразнилка, крепящаяся на стену" },
    { id: 4, title: "Мячик с кошачьей мятой", category: "Мячик", done: true, description: "игрушка для кошек, в которой движение мяча сочетается с ароматом мяты" },
    { id: 5, title: "Коврик под миску", category: "Коврик под миски", done: false, description: "Удобный коврик по миски с едои и водой" }
]

function getFiltered() {
    const categoryListValue = categoryList.value
    return tovar.filter((ws) => {
        if (categoryListValue === "Мячик") {
            return ws.category === "Мячик"
        } else if (categoryListValue === "Дразнилка") {
            return ws.category === "Дразнилка"
        } else if (categoryListValue === "Коврик под миски") {
            return ws.category === "Коврик под миски"
        } else {
            return ws
        }
    }).filter((ws) => {
        if (local.checked) {
            return ws.done === true
        }
        else {
            return ws
        }
    })
}

function CreateList() {
    objectList.innerHTML = ""

    getFiltered().forEach((t) => {
        const item = document.createElement('li')
        if (t.done) {
            item.textContent = `${t.title} · ${t.id} · ${t.category} · В наличии`
        } else {
            item.textContent = `${t.title} · ${t.id} · ${t.category} · Нет вналичии`
        }

        objectList.append(item)
    })
}

CreateList()

categoryList.addEventListener('change', CreateList)
local.addEventListener('change', CreateList)

nameList.addEventListener('click', () => {
    const titles = getFiltered().map((ws) => ws.title)

    if (titles.length > 0) {
        namelist.textContent = titles.join(", ")
    } else {
        namelist.textContent = "Товары не найдены"
    }
})


poisk.addEventListener('click', () => {
    const query = objectName.value.trim();
    const foundItem = tovar.find((item) => item.id === query);
    
    descriptionlist.textContent = '';
    
    if (foundItem) {
    const descText = document.createTextNode(foundItem.description);
    
    descriptionlist.append(descText);
    } else {
        descriptionlist.textContent = 'Предмет с таким кодом не найден';
    }
    });

   