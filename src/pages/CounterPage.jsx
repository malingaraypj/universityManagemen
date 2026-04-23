import { useContext } from "react";
import { counterContext } from "../context/CouterContext";
import { Button } from "antd";

function CounterPage() {
    const counterCtx = useContext(counterContext)

    return <div>
        {counterCtx.isVisible && <div>{counterCtx.counter}</div>}
        <Button onClick={()=>counterCtx.increment()}>Increment</Button>
        <Button onClick={()=>counterCtx.decrement()}>Decrement</Button>
        <Button onClick={()=>counterCtx.increaseBy(5)}>increaseBy</Button>
        <Button onClick={()=>counterCtx.toggle()}>Toggle</Button>
    </div>
}

export default CounterPage;