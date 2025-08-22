import React from "react";

function StudentItem(props){
    return (
        <li>
            {props.name} - {props.age}
            {/*Add a delete button*/}
            <button onClick={props.delete} style={{marginLeft: '10px'}}>delete</button>
        </li>
    )
}
export default StudentItem;