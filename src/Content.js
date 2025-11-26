
//import Props from './Props'
import React,{useState} from 'react'
import { FaTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
const Content =({user})=>{
    let [items,setItems]=useState([
        {id:1,label:"Html &CSS",checked:true},
        {id:2,label:"Javascript",checked:true},
        {id:3,label:"React js",checked:false}
    ]);
    let [newItem,setNewItem]=useState("")
    let [isEditing,setIsEditing]= useState(false)
    let handleChecked=(id)=>{
        let newListItems=items.map((item)=>{
            return item.id === id ?{...item, checked: !item.checked} :item;
        })
        setItems(newListItems)
    }
    let handleUpdate=()=>{
        setIsEditing(true)
    }
    let handleDelete =()=>{

    }
    return(
        <div>
            <main>
              { /* <Props/> */}
              <div>
                <input type="text" 
                value={newItem} 
                placeholder="Add New Item"
                onChange={(e)=>{ setNewItem(e.target.value)
                }}
                />
                <button>{ isEditing ? "save": "ADD"}</button>
              </div>
              <ul>
                {
                    items.map((item)=>{
                       return(
                        <li key={item.id}>
                            <input type="checkbox" checked={item.checked} onChange={ ()=>handleChecked(item.id) }/>
                            <label>{item.label}</label>
                             <FaRegEdit role="button" tabIndex={0}onClick={handleUpdate}/>
                            <FaTrashCan role="button" tabIndex={0} onClick={()=>handleDelete(item.id)}/>
                           
                        </li>
                       )
                    })
                }
              </ul>
            </main>
        </div>
    )
}
export default Content;