// import { useContext } from "react";
// import { counterContext } from "../context/CouterContext";
import { Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {increment,decrement,increaseBy,toggle} from '../store/counterSlice'

function CounterPage() {
    // const counterCtx = useContext(counterContext)
    const counter = useSelector(state=>state.counter.count);
    const isVisible = useSelector(state=>state.counter.isVisible);
    const dispatch = useDispatch();

    return <div>
        {/* {counterCtx.isVisible && <div>{counterCtx.counter}</div>} */}
        {isVisible && <div>{counter}</div>}
        <Button onClick={()=>dispatch(increment())}>Increment</Button>
        <Button onClick={()=>dispatch(decrement())}>Decrement</Button>
        <Button onClick={()=>dispatch(increaseBy(5))}>increaseBy</Button>
        <Button onClick={()=>dispatch(toggle())}>Toggle</Button>
        {/* <Button onClick={()=>counterCtx.increment()}>Increment</Button>
        <Button onClick={()=>counterCtx.decrement()}>Decrement</Button>
        <Button onClick={()=>counterCtx.increaseBy(5)}>increaseBy</Button>
        <Button onClick={()=>counterCtx.toggle()}>Toggle</Button> */}
    </div>
}

export default CounterPage;