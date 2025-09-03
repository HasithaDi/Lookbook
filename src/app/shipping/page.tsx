"use client";

import React from 'react'
import Navbar from "../Nav"
import Preloader from "../Preloader"
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Footer from '../Footer';

export default function page() {
  return (
    <div>
        {/* Page Preloder */}
        <Preloader/>
        {/* Search model */}
        <div className="search-model">
            <div className="h-100 d-flex align-items-center justify-content-center">
            <div className="search-close-switch">+</div>
            <form className="search-model-form">
                <input type="text" id="search-input" placeholder="Search here....." />
            </form>
            </div>
        </div>
        {/* Search model end */}
        {/* Header Section Begin */}
        <header className="header-section">
            <div className="container-fluid">
            <div className="inner-header">
                <div className="logo">
                <a href="./index.html">
                    <img src="img/logo.png" alt="" />
                </a>
                </div>
                <div className="header-right">
                <img src="img/icons/search.png" alt="" className="search-trigger" />
                <img src="img/icons/man.png" alt="" />
                <a href="#">
                    <img src="img/icons/bag.png" alt="" />
                    <span>2</span>
                </a>
                </div>
                <div className="user-access">
                <a href="#">Register</a>
                <a href="#" className="in">
                    Sign in
                </a>
                </div>
                <Navbar/>
            </div>
            </div>
        </header>
        <>
        <div className="header-info">
            <div className="container-fluid">
            <div className="row">
                <div className="col-md-4">
                <div className="header-item">
                    <img src="img/icons/delivery.png" alt="" />
                    <p>Free shipping on orders over $30 in USA</p>
                </div>
                </div>
                <div className="col-md-4 text-left text-lg-center">
                <div className="header-item">
                    <img src="img/icons/voucher.png" alt="" />
                    <p>20% Student Discount</p>
                </div>
                </div>
                <div className="col-md-4 text-left text-xl-right">
                <div className="header-item">
                    <img src="img/icons/sales.png" alt="" />
                    <p>30% off on dresses. Use code: 30OFF</p>
                </div>
                </div>
            </div>
            </div>
        </div>
        {/* Header Info End */}
        {/* Header End */}
        {/* Page Add Section Begin */}
        <>
        <section className="page-add cart-page-add">
            <div className="container">
            <div className="row">
                <div className="col-lg-4">
                <div className="page-breadcrumb">
                    <h2>
                    Cart<span>.</span>
                    </h2>
                    <a href="#">Home</a>
                    <a href="#">Dresses</a>
                    <a className="active" href="#">
                    Night Dresses
                    </a>
                </div>
                </div>
                <div className="col-lg-8">
                <img src="img/add.jpg" alt="" />
                </div>
            </div>
            </div>
        </section>
        {/* Page Add Section End */}
        {/* Cart Page Section Begin */}
        <div className="cart-page">
            <div className="container">
            <div className="cart-table">
                <table>
                <thead>
                    <tr>
                    <th className="product-h">Product</th>
                    <th>Price</th>
                    <th className="quan">Quantity</th>
                    <th>Total</th>
                    <th />
                    </tr>
                </thead>
                <tbody>
                    <tr>
                    <td className="product-col">
                        <img src="img/product/product-1.jpg" alt="" />
                        <div className="p-title">
                        <h5>Blue Dotted Shirt</h5>
                        </div>
                    </td>
                    <td className="price-col">$29</td>
                    <td className="quantity-col">
                        <div className="pro-qty">
                        <input type="text" defaultValue={1} />
                        </div>
                    </td>
                    <td className="total">$29</td>
                    <td className="product-close">x</td>
                    </tr>
                </tbody>
                </table>
            </div>
            <div className="cart-btn">
                <div className="row">
                <div className="col-lg-6">
                    <div className="coupon-input">
                    <input type="text" placeholder="Enter cupone code" />
                    </div>
                </div>
                <div className="col-lg-5 offset-lg-1 text-left text-lg-right">
                    <div className="site-btn clear-btn">Clear Cart</div>
                    <div className="site-btn update-btn">Update Cart</div>
                </div>
                </div>
            </div>
            </div>
            <div className="shopping-method">
            <div className="container">
                <div className="row">
                <div className="col-lg-12">
                    <div className="shipping-info">
                    <h5>Choose a shipping</h5>
                    <div className="chose-shipping">
                        <div className="cs-item">
                        <input type="radio" name="cs" id="one" />
                        <label htmlFor="one" className="active">
                            Free Standard shhipping
                            <span>Estimate for New York</span>
                        </label>
                        </div>
                        <div className="cs-item">
                        <input type="radio" name="cs" id="two" />
                        <label htmlFor="two">Next Day delievery $10</label>
                        </div>
                        <div className="cs-item last">
                        <input type="radio" name="cs" id="three" />
                        <label htmlFor="three">In Store Pickup - Free</label>
                        </div>
                    </div>
                    </div>
                    <div className="total-info">
                    <div className="total-table">
                        <table>
                        <thead>
                            <tr>
                            <th>Total</th>
                            <th>Subtotal</th>
                            <th>Shipping</th>
                            <th className="total-cart">Total Cart</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                            <td className="total">$29</td>
                            <td className="sub-total">$29</td>
                            <td className="shipping">$10</td>
                            <td className="total-cart-p">$39</td>
                            </tr>
                        </tbody>
                        </table>
                    </div>
                    <div className="row">
                        <div className="col-lg-12 text-right">
                        <a href="#" className="primary-btn chechout-btn">
                            Proceed to checkout
                        </a>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        {/* Cart Page Section End */}
        </>

    </>
        <Footer/>
    </div>
  )
}
