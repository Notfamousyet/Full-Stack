function customRender(reactElement,container){
    const domElement=document.createElement(reactElement.type)
    domElement.innerHTML=reactElement.children
    // domElement.setAtrribute('href',reactElement.prop.href)
    // domElement.setAtrribute('target',reactElement.prop.target)
    for(const props in reactElement.prop){
        domElement.setAttribute(props,reactElement.prop[props])
    }
    container.appendChild(domElement)
}
const reactElement={
    type:'a',
    prop:{
        href:"https://www.google.com/",
        target:"_blank"    
    },
    children:"Click me to visit this page"
}
const mainContainer=document.querySelector('#root')
customRender(reactElement,mainContainer)