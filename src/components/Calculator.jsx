import { useState } from "react"

const Calculator = () => {

    let [expression, setExpression] = useState("")
    let [result, setResult] = useState(0)
    
    const calculate = () => {
        let result = eval(expression)
        setResult(result)
    }

    return (
        <div>
            <input id="expression" placeholder="Digite a expressão" value={expression} onChange={(e) => setExpression(e.target.value)} />
            <button onClick={calculate}>Calcular</button>
            <p id="resultado">{result}</p>
        </div>
    )
}

export default Calculator