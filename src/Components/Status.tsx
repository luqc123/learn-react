import {useAppDispatch, useAppSelector} from "../app/hook"
import {increment} from "../features/counter/counterSlice";
import {updateName} from "../features/user/useSlice";

const Status = () => {
    const counter = useAppSelector((state) => state.counter.value)
    const name = useAppSelector((state) => state.user.name)
    const dispatch = useAppDispatch()

    return (
        <div>
            <p>current counter: {counter}</p>
            <p>current user: {name}</p>
            <button onClick={() => dispatch(increment())}>counter+1</button>
            <input onChange={e => dispatch(updateName(e.currentTarget.value))}/>
        </div>
    )
}

export default Status;
