import { useState } from "react";
import { ListaContext } from "./Context/Context";
import MainTarefas from "./Components/MainTarefas";

function App() {
    const [tarefas, setTarefas] = useState([]);

    return (
        <ListaContext.Provider
            value={{ tarefas, setTarefas }}
        >
            <MainTarefas />
        </ListaContext.Provider>
    );
}

export default App;