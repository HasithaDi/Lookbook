"use client";

import React from 'react'
import Navbar from "../Nav"
import Preloader from "../Preloader"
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

        <>
        {/* Page Add Section Begin */}
        <section className="page-add">
            <div className="container">
            <div className="row">
                <div className="col-lg-4">
                <div className="page-breadcrumb">
                    <h2>
                    Checkout<span>.</span>
                    </h2>
                </div>
                </div>
                <div className="col-lg-8">
                <img src="img/add.jpg" alt="" />
                </div>
            </div>
            </div>
        </section>
        {/* Page Add Section End */}
        </>

        <section className="cart-total-page spad">
        <div className="container">
            <form action="#" className="checkout-form">
            <div className="row">
                <div className="col-lg-12">
                <h3>Your Information</h3>
                </div>
                <div className="col-lg-9">
                <div className="row">
                    <div className="col-lg-2">
                    <p className="in-name">Name*</p>
                    </div>
                    <div className="col-lg-5">
                    <input type="text" placeholder="First Name" />
                    </div>
                    <div className="col-lg-5">
                    <input type="text" placeholder="Last Name" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-2">
                    <p className="in-name">Street Address*</p>
                    </div>
                    <div className="col-lg-10">
                    <input type="text" />
                    <input type="text" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-2">
                    <p className="in-name">Country*</p>
                    </div>
                    <div className="col-lg-10">
                    <select className="cart-select country-usa">
                        <option>USA</option>
                    </select>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-2">
                    <p className="in-name">City*</p>
                    </div>
                    <div className="col-lg-10">
                    <input type="text" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-2">
                    <p className="in-name">Country</p>
                    </div>
                    <div className="col-lg-10">
                    <input type="text" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-2">
                    <p className="in-name">Post Code/ZIP*</p>
                    </div>
                    <div className="col-lg-10">
                    <input type="text" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-2">
                    <p className="in-name">Phone*</p>
                    </div>
                    <div className="col-lg-10">
                    <input type="text" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-12 text-right">
                    <div className="diff-addr">
                        <input type="radio" id="one" />
                        <label htmlFor="one">Ship to different address</label>
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-lg-3">
                <div className="order-table">
                    <div className="cart-item">
                    <span>Product</span>
                    <p className="product-name">Blue Dotted Shirt</p>
                    </div>
                    <div className="cart-item">
                    <span>Price</span>
                    <p>$29</p>
                    </div>
                    <div className="cart-item">
                    <span>Quantity</span>
                    <p>1</p>
                    </div>
                    <div className="cart-item">
                    <span>Shipping</span>
                    <p>$10</p>
                    </div>
                    <div className="cart-total">
                    <span>Total</span>
                    <p>$39</p>
                    </div>
                </div>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-12">
                <div className="payment-method">
                    <h3>Payment</h3>
                    <ul>
                    <li>
                        Paypal <img src="img/paypal.jpg" alt="" />
                    </li>
                    <li>
                        Credit / Debit card <img src="img/mastercard.jpg" alt="" />
                    </li>
                    <li>
                        <label htmlFor="two">Pay when you get the package</label>
                        <input type="radio" id="two" />
                    </li>
                    </ul>
                    <button type="submit">Place your order</button>
                </div>
                </div>
            </div>
            </form>
        </div>
        </section>
    </>
        <Footer/>
    </div>
  )
}
