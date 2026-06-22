import { memo, useState } from "react";
import './tarefa.css';

function Tarefa({texto}){
    const [concluido,setConcluido]=useState(false);
    const alternarConcluido= ()=>{
        setConcluido(!concluido);
    }
    return(
        <li><input type="checkbox" onChange={alternarConcluido}/><span className={concluido ? 'mudar': ""}>{texto}</span></li>
    )


}

export default memo(Tarefa);