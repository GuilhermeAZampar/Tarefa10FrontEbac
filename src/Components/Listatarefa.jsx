import { memo, useContext } from "react";
import { ListaContext } from "../Context/Context";
import "./mudar.css";

function ListaTarefa({ tarefa }) {
    const { tarefas, setTarefas } = useContext(ListaContext);

    const concluir = () => {
        setTarefas(
            tarefas.map((item) =>
                item.id === tarefa.id
                    ? { ...item, concluida: !item.concluida }
                    : item
            )
        );
    };

    const remover = () => {
        setTarefas(
            tarefas.filter((item) => item.id !== tarefa.id)
        );
    };

    return (
        <li>
            <input
                type="checkbox"
                checked={tarefa.concluida}
                onChange={concluir}
            />

            <span className={tarefa.concluida ? "mudar" : ""}>
                {tarefa.texto}
            </span>

            <button onClick={remover}>
                Remover
            </button>
        </li>
    );
}

export default memo(ListaTarefa);