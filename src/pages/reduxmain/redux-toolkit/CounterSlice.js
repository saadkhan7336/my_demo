import React from 'react'
import {createSlice} from '@reduxjs/toolkit'
const CounterSlice =createSlice({
    name:"counter",
    initialState:0,
    reducers:{
        increase:(state)=>state+1,
        decrease:(state)=>state-1,

    }
})

export const {increase,decrease} =CounterSlice.actions
export default CounterSlice.reducer;