const temaspan = document.getElementById('temaspan')
const temabtn = document.getElementById('temabtn')
let seletor = 1

const trocartema=()=>{
    if(seletor == 1){
        seletor = 0
        temabtn.setAttribute('class','claro')
        document.documentElement.style.setProperty('--primaria','#F4F0E5')
        document.documentElement.style.setProperty('--secundaria','#EAE2CE')
        document.documentElement.style.setProperty('--terciaria','#F8F5EE')
        document.documentElement.style.setProperty('--quarta','#000000')
        document.documentElement.style.setProperty('--quinta','#DBD6C9')
        document.documentElement.style.setProperty('--button','#DBD6C9')
        attspan()
    }else{
        seletor = 1
        temabtn.removeAttribute('class','claro')
        document.documentElement.style.setProperty('--primaria','#0B0F1A')
        document.documentElement.style.setProperty('--secundaria','#151d31')
        document.documentElement.style.setProperty('--terciaria','#070a11')
        document.documentElement.style.setProperty('--quarta','#ffffff')
        document.documentElement.style.setProperty('--quinta','#242936')
        document.documentElement.style.setProperty('--button','#d8d5d5')

        attspan()
    }
}


const attspan=()=>{
    if(seletor == 0){
        temaspan.innerHTML = 'Modo claro'
    }else{
        temaspan.innerHTML = 'Modo escuro'
    }
}
