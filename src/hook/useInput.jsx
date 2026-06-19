import { useState } from "react";

export function useInput(valorInicial=''){
    const[valor,setValor]=useState(valorInicial);

    const onChange=(e)=>{
        e.preventDefault();
        setValor(e.target.value);
    }
    
    const limpar= ()=>{
        setValor('');
    }
    
   return{
    valor,
    onChange,
    limpar
   }
}