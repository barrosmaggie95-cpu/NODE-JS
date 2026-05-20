function contador() { 
    const [contador, setContador] = useState(0);

    return (
        <div>
            <button onClick={() => setCount (count+1)}>
                Contar
            </button>
            <p>contando... : {count}</p>
        </div>
    );
}
export default contador;

import { useState } from "react";   

function contador() { 
    const [count, setCount] = useState(0);  

    return (
        <div>
            <p>valor atual: {count}  </p>
            <button onClick={() => setCount (count+1)}>somar   </button>
        </div>
    );
}
export default contador;