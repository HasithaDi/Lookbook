"use client";

import React from 'react'
import Navbar from "../Nav"
import Preloader from "../Preloader"
import Footer from '../Footer';

export default function shop() {
  return (
    <>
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
        {/* Header Info Begin */}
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
        <section className="page-add">
            <div className="container">
            <div className="row">
                <div className="col-lg-4">
                <div className="page-breadcrumb">
                    <h2>
                    Dresses<span>.</span>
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
        {/* Categories Page Section Begin */}
        <section className="categories-page spad">
            <div className="container">
            <div className="categories-controls">
                <div className="row">
                <div className="col-lg-12">
                    <div className="categories-filter">
                    <div className="cf-left">
                        <form action="#">
                        <select className="sort">
                            <option value="">Sort by</option>
                            <option value="">Orders</option>
                            <option value="">Newest</option>
                            <option value="">Price</option>
                        </select>
                        </form>
                    </div>
                    <div className="cf-right">
                        <span>20 Products</span>
                        <a href="#">2</a>
                        <a href="#" className="active">
                        4
                        </a>
                        <a href="#">6</a>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-6 col-md-6">
                <div className="single-product-item">
                    <figure>
                    <img src="img/products/img-9.jpg" alt="" />
                    <div className="p-status">new</div>
                    <div className="hover-icon">
                        <a href="img/products/img-9.jpg" className="pop-up">
                        <img src="img/icons/zoom-plus.png" alt="" />
                        </a>
                    </div>
                    </figure>
                    <div className="product-text">
                    <a href="#">
                        <h6>Green Dress with details</h6>
                    </a>
                    <p>$22.90</p>
                    </div>
                </div>
                </div>
                <div className="col-lg-6 col-md-6">
                <div className="row">
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-2.jpg" alt="" />
                        <div className="p-status sale">sale</div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>Yellow Maxi Dress</h6>
                        </a>
                        <p>$25.90</p>
                        </div>
                    </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-3.jpg" alt="" />
                        <div className="p-status">new</div>
                        <div className="hover-icon">
                            <a href="img/products/img-3.jpg" className="pop-up">
                            <img src="img/icons/zoom-plus.png" alt="" />
                            </a>
                        </div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>One piece bodysuit</h6>
                        </a>
                        <p>$19.90</p>
                        </div>
                    </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-6.jpg" alt="" />
                        <div className="p-status sale">sale</div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>Yellow Maxi Dress</h6>
                        </a>
                        <p>$25.90</p>
                        </div>
                    </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-1.jpg" alt="" />
                        <div className="hover-icon">
                            <a href="img/products/img-1.jpg" className="pop-up">
                            <img src="img/icons/zoom-plus.png" alt="" />
                            </a>
                        </div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>One piece bodysuit</h6>
                        </a>
                        <p>$19.90</p>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-lg-3 col-md-6">
                <div className="single-product-item">
                    <figure>
                    <img src="img/products/img-5.jpg" alt="" />
                    <div className="p-status">new</div>
                    <div className="hover-icon">
                        <a href="img/products/img-5.jpg" className="pop-up">
                        <img src="img/icons/zoom-plus.png" alt="" />
                        </a>
                    </div>
                    </figure>
                    <div className="product-text">
                    <a href="#">
                        <h6>Green Dress with details</h6>
                    </a>
                    <p>$22.90</p>
                    </div>
                </div>
                </div>
                <div className="col-lg-3 col-md-6">
                <div className="single-product-item">
                    <figure>
                    <img src="img/products/img-4.jpg" alt="" />
                    <div className="p-status popular">popular</div>
                    <div className="hover-icon">
                        <a href="img/products/img-4.jpg" className="pop-up">
                        <img src="img/icons/zoom-plus.png" alt="" />
                        </a>
                    </div>
                    </figure>
                    <div className="product-text">
                    <a href="#">
                        <h6>Blue Dress with details</h6>
                    </a>
                    <p>$35.50</p>
                    </div>
                </div>
                </div>
                <div className="col-lg-3 col-md-6">
                <div className="single-product-item">
                    <figure>
                    <img src="img/products/img-8.jpg" alt="" />
                    <div className="p-status popular">popular</div>
                    <div className="hover-icon">
                        <a href="img/products/img-8.jpg" className="pop-up">
                        <img src="img/icons/zoom-plus.png" alt="" />
                        </a>
                    </div>
                    </figure>
                    <div className="product-text">
                    <a href="#">
                        <h6>Blue Dress with details</h6>
                    </a>
                    <p>$35.50</p>
                    </div>
                </div>
                </div>
                <div className="col-lg-3 col-md-6">
                <div className="single-product-item">
                    <figure>
                    <img src="img/products/img-10.jpg" alt="" />
                    <div className="p-status popular">popular</div>
                    <div className="hover-icon">
                        <a href="img/products/img-10.jpg" className="pop-up">
                        <img src="img/icons/zoom-plus.png" alt="" />
                        </a>
                    </div>
                    </figure>
                    <div className="product-text">
                    <a href="#">
                        <h6>Blue Dress with details</h6>
                    </a>
                    <p>$35.50</p>
                    </div>
                </div>
                </div>
                <div className="col-lg-6 col-md-6">
                <div className="row">
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-11.jpg" alt="" />
                        <div className="p-status sale">sale</div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>Yellow Maxi Dress</h6>
                        </a>
                        <p>$25.50</p>
                        </div>
                    </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-12.jpg" alt="" />
                        <div className="p-status">new</div>
                        <div className="hover-icon">
                            <a href="img/products/img-12.jpg" className="pop-up">
                            <img src="img/icons/zoom-plus.png" alt="" />
                            </a>
                        </div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>One piece bodysuit</h6>
                        </a>
                        <p>$19.90</p>
                        </div>
                    </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-14.jpg" alt="" />
                        <div className="p-status sale">sale</div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>Yellow Maxi Dress</h6>
                        </a>
                        <p>$25.90</p>
                        </div>
                    </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                    <div className="single-product-item">
                        <figure>
                        <img src="img/products/img-15.jpg" alt="" />
                        <div className="hover-icon">
                            <a href="img/products/img-15.jpg" className="pop-up">
                            <img src="img/icons/zoom-plus.png" alt="" />
                            </a>
                        </div>
                        </figure>
                        <div className="product-text">
                        <a href="#">
                            <h6>One piece bodysuit</h6>
                        </a>
                        <p>$19.90</p>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-lg-6 col-md-6">
                <div className="single-product-item">
                    <figure>
                    <img src="img/products/img-13.jpg" alt="" />
                    <div className="p-status">new</div>
                    <div className="hover-icon">
                        <a href="img/products/img-13.jpg" className="pop-up">
                        <img src="img/icons/zoom-plus.png" alt="" />
                        </a>
                    </div>
                    </figure>
                    <div className="product-text">
                    <a href="#">
                        <h6>Green Dress with details</h6>
                    </a>
                    <p>$22.90</p>
                    </div>
                </div>
                </div>
            </div>
            <div className="more-product">
                <div className="row">
                <div className="col-lg-12 text-center">
                    <a href="#" className="primary-btn">
                    Load More
                    </a>
                </div>
                </div>
            </div>
            </div>
        </section>
        {/* Categories Page Section End */}
        {/* Footer Section Begin */}
        <Footer/>
    </>

  )
}
