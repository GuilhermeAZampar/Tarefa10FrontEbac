

import { useContext } from "react";
import { ListaContext } from "../Context/Context";
import { useInput } from "../Hooks/useInput";
import ListaTarefa from "./ListaTarefa";

function MainTarefas() {
    const { tarefas, setTarefas } = useContext(ListaContext);
    const input = useInput();

    const adicionarTarefa = () => {
        if (input.valor.trim() === "") return;

        const nova = {
            id: Date.now(),
            texto: input.valor,
            concluida: false
        };

        setTarefas([...tarefas, nova]);
        input.limpar();
    };

    return (
        <>
            <h1>To Do List</h1>

            <input
                type="text"
                value={input.valor}
                onChange={input.onChange}
                placeholder="Digite a tarefa"
            />

            <button onClick={adicionarTarefa}>
                Adicionar
            </button>

            <ul>
                {tarefas.map((tarefa) => (
                    <ListaTarefa
                        key={tarefa.id}
                        tarefa={tarefa}
                    />
                ))}
            </ul>
        </>
    );
}

export default MainTarefas;