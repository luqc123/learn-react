import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface CounterSlice {
    value: number;
}

const initialState: CounterSlice = {
    value: 0,
};

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state: CounterSlice) => {
            state.value += 1;
        },
        setValue: (state: CounterSlice, action: PayloadAction<number>) => {
            state.value = action.payload;
        }
    }
})

export const  { increment, setValue } = counterSlice.actions;
export default counterSlice.reducer;
