import React from 'react'
// import {Todoitem} from './myComponents/Todoitem';

const Todos = (props) => {
    return (
        <div className='container'>
            <h3>Todos list</h3>
            {/* <p>{props.todos[0]}</p> */}
            {/* <Todoitem todo=/> */}
            <button className='brn btn-danger'>Delete</button>
        </div>
    )
}

export default Todos
