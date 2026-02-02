import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
    name: string
}

const initialState: UserState = {
    name: 'anonymous'
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        updateName(state, action:PayloadAction<string>) {
            state.name = action.payload;
        }
    }
})

export const {updateName} = userSlice.actions;
export default userSlice.reducer
