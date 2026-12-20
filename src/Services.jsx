import axios from 'axios'
export const addBook=(book)=>axios.post("http://localhost:8080/addbook", book);
export const getAllBooks=()=> axios.get("http://localhost:8080/allbooks");
export const deleteBookById=(bookid)=>axios.delete(`http://localhost:8080/deletebook/${bookid}`);

export const getBookById=(bookid)=>axios.get(`http://localhost:8080/getbook/${bookid}`)
export const updateBookById=(bookid, book)=>axios.put(`http://localhost:8080/updatebook/${bookid}`,book);
