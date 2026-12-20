import { useState } from "react";
import { addBook } from './Services';
import { useNavigate } from 'react-router-dom';
function Home() {
    const[book, setBook]=useState({
bookname:'',
bookprice:0,
author:'',
quantity:0
    });
    const handleChange=(e)=>{
        setBook({...book, [e.target.name]:e.target.value });

    };
    const save = async ()=>{
        await addBook(book);
        navigate("/get")
    }
   
const navigate = useNavigate();
    return (
        <div>
            <h1>Home component</h1>
 <form className="card p-4 shadow">

                <div className="mb-3">
                    <input
                        type="text"
                        name="bookname"
                        placeholder="Bookname"
                        className="form-control" onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="number"
                        name="bookprice"
                        placeholder="Bookprice"
                        className="form-control"onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="text"
                        name="author"
                        placeholder="Author"
                        className="form-control" onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        className="form-control" onChange={handleChange}
                    />
                </div>

                <button type="submit" onClick={save} className="btn btn-success">
                    Submit
                </button>

            </form>           
        </div>
    );
}

export default Home;
