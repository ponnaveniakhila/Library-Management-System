import {useParams} from "react-router-dom";
import { useState } from "react";
import {getBookById,updateBookById } from "./Services";
import {useEffect} from "react"
import { useNavigate } from "react-router-dom";
function Updatebook(){
const [book, setBook]=useState({
    bookid:0,
bookname:'',
bookprice:0,
author:'',
quantity:0
})
const navigate= useNavigate();
    const {bookid}=useParams();
useEffect(()=>{
    loadData();
},[bookid]);
const loadData= async()=>{
  const result= await  getBookById(bookid)
  setBook(result.data);
}
const handleChange=(e)=>{
    setBook({...book, [e.target.name]:e.target.value})

}
const updating =()=>{
    updateBookById(bookid, book);
    navigate("/get")
}

    return(
<div>
    <h1>updatebook component</h1>
    <input type="text" value={bookid}></input>
    <form className="card p-4 shadow">

                <div className="mb-3">
                    <input
                        type="text"
                        name="bookname"
                        placeholder="Bookname"
                        className="form-control" onChange={handleChange}  value={book.bookname}
                    ></input>
                </div>

                <div className="mb-3">
                    <input
                        type="number"
                        name="bookprice"
                        placeholder="Bookprice"
                        className="form-control"onChange={handleChange}  value={book.bookprice}
                    ></input>
                </div>

                <div className="mb-3">
                    <input
                        type="text"
                        name="author"
                        placeholder="Author"
                        className="form-control" onChange={handleChange}  value={book.author}
                    ></input>
                </div>

                <div className="mb-3">
                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        className="form-control" onChange={handleChange}  value={book.quantity}
                    ></input>
                </div>

                <button type="submit"  className="btn btn-success" onClick={updating}>
                    Update
                </button>

            </form>   
    </div>
    )
};
export default Updatebook;