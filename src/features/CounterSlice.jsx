import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0
}


const CounterSlice = createSlice({
    name: "counter",
    initialState,
    reducers:{ //action
        increment : (state)=> {
           state.value  += 1
        },
        Decrement : (state)=> {
           state.value -= 1
        },
        restart : (state)=> {
           state.value = 0
        },
        update : (state, action)=> {
             state.value + action.payload
        }
    }
})


export const {increment,Decrement,restart,update} = CounterSlice.actions
export default CounterSlice.reducer










