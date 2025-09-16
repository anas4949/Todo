import React from 'react';
import  {TodoItems}  from "./TodosItems";

export const Todos = (props) => {
  let myStyle= {
    minHeight: "70vh",
    margin:"40px auto"

  }
  return (
    <div className="container" style={myStyle}>
      <h3 className="my-3" >Todo List</h3>
      
      {props.todos.length === 0 ? (
        <p>No Todo to Display</p>
      ) : (
        props.todos.map((todo) => (
          <React.Fragment key={todo.sno}>
            <TodoItems todo={todo} onDelete={props.onDelete} />
            <hr />
          </React.Fragment>
        ))
      )}
    </div>
  );
};