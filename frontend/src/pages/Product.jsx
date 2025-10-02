import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from "react-router-dom";

const Product = () => {
    const [product, setproductDetails] = useState({
        productName: "",
        price: "",
        image: ""

    })

    const inputChange = (e) => {
        console.log(e.target.value, e.target.name);

        const { name, value } = e.target
        setproductDetails({ ...product, [name]: value })
    }

    const handleFileChange = (e) => {
        console.log(e.target.files[0]);
        const file = e.target.files[0]
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = (e) => {
            console.log(e.target.result);
            setproductDetails({ ...product, image: reader.result })
        }
    }

    const submitForm = (e) => {
        e.preventDefault()
        axios.post("http://localhost:8005/user/uploadProduct", product)
            .then((res) => {
                console.log(res);
                toast.success(res.data?.message)

            }).catch((err) =>{
                console.log(err);
                let errormessage = err.response.data?.message
                toast.error(errormessage)
                
            })
    }

    return (
        <div style={{ width: "300px", margin: "auto", border: "1px solid #000000", padding: '20px' }}>
            <h2>Upload A product</h2>
            <form action="">
                <input onChange={inputChange} type="text" name="productName" id="productName" placeholder='Enter Product name' />
                <br />
                <br />
                <input value={product.price} onChange={inputChange} type="number" name="price" id="ProductPrice" placeholder='Enter Product price' />
                <br />
                <br />

                <input onChange={handleFileChange} type="file" />

                <button onClick={submitForm}>Submit</button>
            </form>
        </div>
    )
}

export default Product
