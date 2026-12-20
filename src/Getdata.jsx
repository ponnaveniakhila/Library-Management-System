import {useEffect,useState} from "react"
import {getAllBooks} from "./Services"  
import {deleteBookById} from  "./Services"  
import { useNavigate } from "react-router-dom";
function Getdata(){
    const[book, setBook]=useState([]);
    const navigate= useNavigate();
const loadData = async ()=>{
  const result= await  getAllBooks();
  setBook(result.data);
};
    useEffect(()=>{
        loadData();
    },[]);
    const handleDelete = async (bookid)=>{
       await  deleteBookById(bookid);
        loadData();

    }
    return (
        <div>
            <h1>Getdata component</h1>
            <table className="table table-bordered">
                <thead>
                    <th > bookid</th>
                     <th > bookname</th>
                      <th > bookprice</th>
                       <th > author</th>
                        <th > quantity</th>
                    </thead>
                    <tbody>
                        {
                            book.map(e=>(
                                <tr key={e.bookid}>
                                <td>{e.bookid}</td>
                                 <td>{e.bookname}</td>
                                  <td>{e.bookprice}</td>
                                   <td>{e.author}</td>
                                    <td>{e.quantity}</td>
                                    <td><button type="button" className="btn btn-danger" onClick={()=> handleDelete(e.bookid)}>DELETE</button></td>
                                      <td><button type="button" className="btn btn-success" onClick ={()=>navigate(`/edit/${e.bookid}`)}>EIDT</button></td>
                                    </tr>

                            ))
                        }
                        </tbody>
                </table>

            </div>

    )
}
export default Getdata;