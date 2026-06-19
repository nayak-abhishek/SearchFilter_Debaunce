import { useEffect, useState, type ChangeEvent } from "react"
import axios from "axios";
interface productProps {
    id: number;
    title: string;
    description: string;
}
const Filter = () => {
  const [products, setProducts] = useState<productProps[] | undefined>(undefined);
  const [searchKey, setSearchKey] = useState<string>("");
  useEffect(() =>{
    const timer = setTimeout(() => {
     axios
     .get(`https://dummyjson.com/products/search?q=${searchKey}`)
     .then((response) =>{
        setProducts(response.data.products);
     })
     .catch((err: unknown) => {
        if(err instanceof Error){
        console.log("Fetching Error : ", err);
        }
     });
    //  console.log("API Call Hit after 2 second")
    }, 2000);
    return () => clearTimeout(timer);
  }, [searchKey])

  if(products === undefined){

    return <h4>Loading...</h4>
  }
  return (
    
    <div>
        <label htmlFor="search">SearchBar : </label> &nbsp;
        <input id="search" type="text" onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchKey(e.target.value)} placeholder="Search here"/>   
        {products !== undefined && products?.length === 0 ? <h4>No such product exist</h4> : null}
        <br /><br />
        {products?.map((product : productProps,) => (
           
           <div key={product.id}>
             <h4> Title : {product.title}</h4>
             <h5>Description : </h5>
             <p>{product.description}</p>
             <hr />
           </div>
        ))}
    </div>
  )
}

export default Filter