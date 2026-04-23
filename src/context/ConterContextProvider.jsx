import { useReducer } from "react";
// eslint-disable-next-line no-unused-vars
import { counterContext } from "./CouterContext";

function CounterContextProvider({ children }) {

  const counterReducer = (state,action)=>{
    switch(action.type){
      case 'increment': 
        return {...state,count : state.count + 1}
      case 'decrement':
        return {...state,count: state.count - 1}
      case 'increaseBy':
        return {...state, count: state.count + action.payload,}
      case 'toggle':
        return {...state, isVisible: !state.isVisible}
    }
  }

  const [counter,dispatch] = useReducer(counterReducer,{count: 0, isVisible: true});

  console.log(counter)

  const counterCtx = {
    counter: counter.count,
    isVisible: counter.isVisible,
    increment: ()=>dispatch({type: 'increment'}),
    decrement: ()=>dispatch({type:'decrement'}),
    increaseBy: (val)=>dispatch({type:'increaseBy',payload: val}),
    toggle: ()=>dispatch({type: 'toggle'})
  };
  return (
    <counterContext.Provider value={counterCtx}>
      {children}
    </counterContext.Provider>
  );
}

export default CounterContextProvider;
