const mainContainer = document.querySelector("#root")

const reactElement = {
    type: 'a',
    props: {
        href: "https://www.google.com",
        target: "_blank"
    },
    children: "click here to visit google"
}

function customRender(element, container){
    const newElement = document.createElement(element.type)

    newElement.innerHTML = element.children

    for (const prop in element.props) {
        newElement.setAttribute(prop, element.props[prop])
    }

    container.appendChild(newElement)
}

customRender(reactElement, mainContainer)