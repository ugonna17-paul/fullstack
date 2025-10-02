// import React, { useEffect } from 'react'
// import Navbar from './Navbar'
// import backgroundImg from '../assets/background.png'
// import { FaSearch } from "react-icons/fa";
// import axios from 'axios'
// import { useNavigate } from 'react-router-dom'

// import healthImg from "../assets/health.png";
// import fashionImg from "../assets/fashion.png";
// import sportImg from "../assets/sport.png";
// import computingImg from "../assets/computer.png";
// import sneakersImg from "../assets/sneaker.png";
// import shoeImg from "../assets/shoe.png";
// import phoneImg from "../assets/phone.png";

// import card1 from '../assets/card1.png'
// import card2 from '../assets/card2.png'
// import card3 from '../assets/card3.png'
// import card4 from '../assets/card4.png'
// import card5 from '../assets/card5.png'


// // import heartIcon from "../assets/heart.png";
// import plusIcon from "../assets/icon.png";
// import starIcon from "../assets/star.png";
// import headphoneImg from "../assets/headphone.png";

// const products = [
//     {
//         name: "Product Name",
//         brand: "Brand/ Vendor Name",
//         price: "₦2000.00",
//         oldPrice: "₦12000.00",
//         rating: "4.7",
//         stock: "In stock",
//         img: headphoneImg,
//     },
//     {
//         name: "Product Name",
//         brand: "Brand/ Vendor Name",
//         price: "₦2000.00",
//         oldPrice: "₦12000.00",
//         rating: "4.7",
//         stock: "In stock",
//         img: headphoneImg,
//     },
//     {
//         name: "Product Name",
//         brand: "Brand/ Vendor Name",
//         price: "₦2000.00",
//         oldPrice: "₦12000.00",
//         rating: "4.7",
//         stock: "In stock",
//         img: headphoneImg,
//     },
//     {
//         name: "Product Name",
//         brand: "Brand/ Vendor Name",
//         price: "₦2000.00",
//         oldPrice: "₦12000.00",
//         rating: "4.7",
//         stock: "In stock",
//         img: headphoneImg,
//     }
// ];


// const categories = [
//     { name: "Health and Beauty", img: healthImg },
//     { name: "Fashion", img: fashionImg },
//     { name: "Sport", img: sportImg },
//     { name: "Computing", img: computingImg },
//     { name: "Sneakers", img: sneakersImg },
//     { name: "Shoe", img: shoeImg },
//     { name: "Phone", img: phoneImg },
// ];
// const Dashboard = () => {

//     const token = localStorage.getItem("auth_token")
//     const navigate = useNavigate()
//     useEffect(() => {
//         axios.get("http://localhost:8005/user/verify/token", {
//             headers: {
//                 "Authorization": `bearer ${token}`
//             }
//         })
//             .then((res) => {
//                 console.log(res);

//             }).catch((err) => {
//                 console.log(err);
//                 const errormessage = err.response.data?.message
//                 if (errormessage == "jwt expired") {
//                     localStorage.removeItem("auth_token")
//                     navigate("/login")
//                 }
//             })
//     }, [])
//     return (
//         <>
//             <Navbar />

//             <div className="hero-section">
//                 <div className="search-bar">
//                     <div className="search-input">
//                         <FaSearch className="search-icon" />
//                         <input
//                             type="text"
//                             placeholder="Search Your Favourite Product"
//                         />
//                     </div>
//                     <select className="category-select">
//                         <option>All Categories</option>
//                         <option>Electronics</option>
//                         <option>Fashion</option>
//                         <option>Beauty</option>
//                         <option>Sports</option>
//                     </select>
//                 </div>
//             </div>

//             <div className="categories-section">
//                 <div className="categories-header">
//                     <h3>Categories</h3>
//                     <a href="#" className="view-all">View all</a>
//                 </div>
//                 <div className="categories-grid">
//                     {categories.map((cat, index) => (
//                         <div key={index} className="category-card">
//                             <img src={cat.img} alt={cat.name} />
//                             <p>{cat.name}</p>
//                         </div>
//                     ))}
//                 </div>
//             </div>


//             <div className="topsales-section">
//                 <div className="topsales-header">
//                     <h3>Top Sales</h3>
//                     <div className="nav-arrows">
//                         <button>&lt;</button>
//                         <button>&gt;</button>
//                     </div>
//                 </div>

//                 <div className="product-grid">
//                     {products.map((product, index) => (
//                         <div className="product-card" key={index}>
//                             <div className="product-img">
//                                 <img src={product.img} alt={product.name} />
//                                 {/* <img src={heartIcon} alt="wishlist" className="wishlist-icon" /> */}
//                             </div>
//                             <div className="product-info">
//                                 <h4>{product.name}</h4>
//                                 <p className="brand">{product.brand}</p>
//                                 <div className="rating-stock">
//                                     <img src={starIcon} alt="star" className="star-icon" />
//                                     <span>{product.rating}</span>
//                                     <span className="dot">|</span>
//                                     <span>{product.stock}</span>
//                                 </div>
//                                 <div className="price">
//                                     <span className="new-price">{product.price}</span>
//                                     <span className="old-price">{product.oldPrice}</span>
//                                 </div>
//                                 <button className="compare-btn">Compare Price</button>
//                             </div>
//                             <img src={plusIcon} alt="add" className="plus-btn" />
//                         </div>
//                     ))}
//                 </div>
//             </div>


//             <div className="topsales-section">
//                 <div className="topsales-header">
//                     <h3>New Gadget Collection</h3>
//                     <div className="nav-arrows">
//                         <button>&lt;</button>
//                         <button>&gt;</button>
//                     </div>
//                 </div>

//                 <div className="product-grid">
//                     {products.map((product, index) => (
//                         <div className="product-card" key={index}>
//                             <div className="product-img">
//                                 <img src={product.img} alt={product.name} />
//                                 {/* <img src={heartIcon} alt="wishlist" className="wishlist-icon" /> */}
//                             </div>
//                             <div className="product-info">
//                                 <h4>{product.name}</h4>
//                                 <p className="brand">{product.brand}</p>
//                                 <div className="rating-stock">
//                                     <img src={starIcon} alt="star" className="star-icon" />
//                                     <span>{product.rating}</span>
//                                     <span className="dot">|</span>
//                                     <span>{product.stock}</span>
//                                 </div>
//                                 <div className="price">
//                                     <span className="new-price">{product.price}</span>
//                                     <span className="old-price">{product.oldPrice}</span>
//                                 </div>
//                                 <button className="compare-btn">Compare Price</button>
//                             </div>
//                             <img src={plusIcon} alt="add" className="plus-btn" />
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             <div className='sec'></div>

//             <div className="explore-section">
//                 <h3>Explore More</h3>
//                 <div className='imgCard'>
//                     <img src={card1} alt="" />
//                     <img src={card2} alt="" />
//                     <img src={card3} alt="" />
//                     <img src={card4} alt="" />
//                     <img src={card5} alt="" />
//                     <img src={card2} alt="" />
//                 </div>
//             </div>

//             <div className="prize">
//                 <div className='empty-box'></div>
//                 <div className='compare'>
//                     <h2>Compare Product Price</h2>
//                     <p>Lorem ipsum dolor sit amet consectetur. Mattis ac pellentesque odio aliquam. Praesent nisi mattis volutpat dignissim odio. Sollicitudin et \</p>
//                     <input placeholder='Product Name' type="text" />
//                     <button>View Prices</button>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default Dashboard


import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const [image, setimage] = useState(null)
    const [user, setuser] = useState(null)

    const token = localStorage.getItem("auth_token")
    const navigate = useNavigate()
    useEffect(() => {
        axios.get("http://localhost:8005/user/verify/token", {
            headers: {
                "Authorization": `bearer ${token}`
            }
        })
            .then((res) => {
                console.log(res);

            }).catch((err) => {
                console.log(err);
                const errormessage = err.response.data?.message
                if (errormessage == "jwt expired") {
                    localStorage.removeItem("auth_token")
                    navigate("/login")
                }
            })
    }, [])

    const handleFileChange = (e) => {
        console.log(e.target.files[0]);
        const file = e.target.files[0]
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = (e) => {
            console.log(e.target.result);
            setimage(e.target.result)
        }
    }

    const Uploadimage = () => {
        axios.patch("http://localhost:8005/user/upload/profile", { image }, {
            headers: {
                "Authorization": `bearer ${token}`
            }
        })
            .then((res) => {
                console.log(res.data);
                if (res.data?.user) {
                    setuser(res.data.user)
                }
            }).catch((err) => {
                console.log(err);
                const errormessage = err.response.data?.message
                if (errormessage == "jwt expired") {
                    localStorage.removeItem("auth_token")
                    navigate("/login")
                }
            })
    }

    return (
        <>
            <div>
                <h1>Welcome to your Dashboard!!!</h1>
                <div>
                    <input onChange={handleFileChange} type="file" />
                    <button onClick={Uploadimage}>Upload</button>
                </div>
                <h1>{user && user.username}</h1>
                <img style={{ width: "200px", height: "200px" }} src={user && user.profilepicture} alt="" />
            </div>

            <div style={{width: "300px", margin: "auto", border: "1px solid #000000", padding: '20px'}}>
                <h2>Upload A product</h2>
                <form action="">
                    <input type="text" name="" id="" placeholder='Enter Product name'/>
                    <br />
                    <br />
                    <input type="text" name="" id="" placeholder='Enter Product price'/>
                   <br />
                   <br />

                   <input type="file" />
                
                <button>Submit</button>
                </form>
            </div>

        </>
    )
}

export default Dashboard