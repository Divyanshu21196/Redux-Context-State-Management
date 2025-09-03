import { useTodoContext } from "@/app/providers/ContexProvider";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo as addTodoRT } from '../store/todoSlice';
export function HomeHandler(){

    const [text, setText] = useState('');
    // Redux
    const reduxTodos = useSelector(state => state.todo.todos);
    const reduxDispatch = useDispatch();
    // Context
    const { todos: ctxTodos, dispatch: ctxDispatch } = useTodoContext();

    const handleAdd = () => {
        if (!text.trim()) return;
        reduxDispatch(addTodoRT(text || ''));
        ctxDispatch({ type: 'ADD', text });
        setText('');
    };


    return { text , reduxTodos , ctxDispatch , ctxTodos , handleAdd,setText }


}