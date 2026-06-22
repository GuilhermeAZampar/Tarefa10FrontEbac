import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useInput } from './hook/useInput'
import { ListaContext } from './context/Context'
import Tarefa from './component/Listatarefa';

function App() {

  const [tarefas,setTarefas]=useState([]);
  const input=useInput();
  const adicionarTarefa = ()=>{
    if(input.valor.trim()==='')return;
    const nova_tarefa={
      id:Date.now(),
      texto:input.valor
    }
    setTarefas([...tarefas,nova_tarefa]);
    input.limpar();
  }

  return (
    <ListaContext.Provider value={{tarefas,setTarefas}}>
      <h1>To do List</h1>
      <input type='text' value={input.valor} placeholder='Digite o texto' onChange={input.onChange}></input>
      <button type='submit' onClick={adicionarTarefa}>Adicionar</button>
      <ul>
        {tarefas.map((tarefa)=>{
          return(
            <Tarefa key={tarefa.id} texto={tarefa.texto}></Tarefa>
          )
        })}
      </ul>
    
  
  </ListaContext.Provider>
  )
}

export default App
