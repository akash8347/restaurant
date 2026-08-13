'use client';

import { createElement, useEffect, useRef, useState } from 'react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#food-menu', label: 'Shop' },
  { href: '#blog', label: 'Blog' },
  { href: '#footer', label: 'Contact Us' }
];

const promoCards = [
  { title: 'Maxican Pizza', image: '/assets/images/promo-1.png', alt: 'Maxican Pizza' },
  { title: 'Soft Drinks', image: '/assets/images/promo-2.png', alt: 'Soft Drinks' },
  { title: 'French Fry', image: '/assets/images/promo-3.png', alt: 'French Fry' },
  { title: 'Burger Kingo', image: '/assets/images/promo-4.png', alt: 'Burger Kingo' },
  { title: 'Chicken Masala', image: '/assets/images/promo-5.png', alt: 'Chicken Masala' }
];

const foodCards = [
  { title: 'Fried Chicken Unlimited', category: 'Chicken', image: '/assets/images/food-menu-1.png', badge: '-15%', current: '$49.00', old: '$69.00', alt: 'Fried Chicken Unlimited' },
  { title: 'Burger King Whopper', category: 'Noddles', image: '/assets/images/food-menu-2.png', badge: '-10%', current: '$29.00', old: '$39.00', alt: 'Burger King Whopper' },
  { title: 'White Castle Pizzas', category: 'Pizzas', image: '/assets/images/food-menu-3.png', badge: '-25%', current: '$49.00', old: '$69.00', alt: 'White Castle Pizzas' },
  { title: 'Bell Burrito Supreme', category: 'Burrito', image: '/assets/images/food-menu-4.png', badge: '-20%', current: '$59.00', old: '$69.00', alt: 'Bell Burrito Supreme' },
  { title: 'Kung Pao Chicken BBQ', category: 'Nuggets', image: '/assets/images/food-menu-5.png', badge: '-5%', current: '$49.00', old: '$69.00', alt: 'Kung Pao Chicken BBQ' },
  { title: "Wendy's Chicken", category: 'Chicken', image: '/assets/images/food-menu-6.png', badge: '-15%', current: '$49.00', old: '$69.00', alt: "Wendy's Chicken" }
];

const testimonials = [
  { name: 'Robert William', title: 'CEO Kingfisher', image: '/assets/images/avatar-1.jpg', alt: 'Robert William' },
  { name: 'Thomas Josef', title: 'CEO Getforce', image: '/assets/images/avatar-2.jpg', alt: 'Thomas Josef' },
  { name: 'Charles Richard', title: 'CEO Angela', image: '/assets/images/avatar-3.jpg', alt: 'Charles Richard' }
];

const banners = [
  { className: 'banner-lg', image: '/assets/images/banner-1.jpg', title: 'Discount For Delicious Tasty Burgers!', subtitle: '50% Off Now!', text: 'Sale off 50% only this week', alt: 'Discount For Delicious Tasty Burgers!' },
  { className: 'banner-sm', image: '/assets/images/banner-2.jpg', title: 'Delicious Pizza', subtitle: '', text: '50% off Now', alt: 'Delicious Pizza' },
  { className: 'banner-sm', image: '/assets/images/banner-3.jpg', title: 'American Burgers', subtitle: '', text: '50% off Now', alt: 'American Burgers' },
  { className: 'banner-md', image: '/assets/images/banner-4.jpg', title: 'Tasty Buzzed Pizza', subtitle: '', text: 'Sale off 50% only this week', alt: 'Tasty Buzzed Pizza' }
];

const blogPosts = [
  { badge: 'Pizza', image: '/assets/images/blog-1.jpg', alt: 'What Do You Think About Cheese Pizza Recipes?', title: 'What Do You Think About Cheese Pizza Recipes?' },
  { badge: 'Burger', image: '/assets/images/blog-2.jpg', alt: 'Making Chicken Strips With New Delicious Ingridents.', title: 'Making Chicken Strips With New Delicious Ingridents.' },
  { badge: 'Chicken', image: '/assets/images/blog-3.jpg', alt: 'Innovative Hot Chessyraw Pasta Make Creator Fact.', title: 'Innovative Hot Chessyraw Pasta Make Creator Fact.' }
];

function Icon(props: { name: string; ariaHidden?: boolean }) {
  return createElement('ion-icon', {
    name: props.name,
    'aria-hidden': props.ariaHidden ? 'true' : undefined
  });
}

function Stars() {
  return (
    <div className="rating-wrapper">
      <Icon name="star" />
      <Icon name="star" />
      <Icon name="star" />
      <Icon name="star" />
      <Icon name="star" />
    </div>
  );
}

function Header(props: { navOpen: boolean; setNavOpen: (value: boolean | ((current: boolean) => boolean)) => void; searchOpen: boolean; setSearchOpen: (value: boolean | ((current: boolean) => boolean)) => void; headerActive: boolean }) {
  return (
    <>
      <header className={`header${props.headerActive ? ' active' : ''}`} data-header>
        <div className="container">
          <h1>
            <a href="#top" className="logo">Akash restaurant<span className="span">.</span></a>
          </h1>

          <nav className={`navbar${props.navOpen ? ' active' : ''}`} data-navbar>
            <ul className="navbar-list">
              {navLinks.map((link) => (
                <li className="nav-item" key={link.href}>
                  <a href={link.href} className="navbar-link" data-nav-link onClick={() => props.setNavOpen(false)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-btn-group">
            <button className="search-btn" aria-label="Search" data-search-btn onClick={() => props.setSearchOpen((current) => !current)}>
              <Icon name="search-outline" />
            </button>

            <button className="btn btn-hover">Reservation</button>

            <button className={`nav-toggle-btn${props.navOpen ? ' active' : ''}`} aria-label="Toggle Menu" data-menu-toggle-btn onClick={() => props.setNavOpen((current) => !current)}>
              <span className="line top"></span>
              <span className="line middle"></span>
              <span className="line bottom"></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`search-container${props.searchOpen ? ' active' : ''}`} data-search-container>
        <div className="search-box">
          <input type="search" name="search" aria-label="Search here" placeholder="Type keywords here..." className="search-input" />
          <button className="search-submit" aria-label="Submit search" data-search-submit-btn onClick={() => props.setSearchOpen((current) => !current)}>
            <Icon name="search-outline" />
          </button>
        </div>

        <button className="search-close-btn" aria-label="Cancel search" data-search-close-btn onClick={() => props.setSearchOpen((current) => !current)}></button>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" style={{ backgroundImage: "url('/assets/images/hero-bg.jpg')" }}>
      <div className="container">
        <div className="hero-content">
          <p className="hero-subtitle">Eat Sleep And</p>
          <h2 className="h1 hero-title">Supper delicious Burger in town!</h2>
          <p className="hero-text">Food is any substance consumed to provide nutritional support for an organism.</p>
          <button className="btn">Book A Table</button>
        </div>

        <figure className="hero-banner">
          <img src="/assets/images/hero-banner-bg.png" width="820" height="716" alt="" aria-hidden="true" className="w-100 hero-img-bg" />
          <img src="/assets/images/hero-banner.png" width="700" height="637" loading="lazy" alt="Burger" className="w-100 hero-img" />
        </figure>
      </div>
    </section>
  );
}

function Promo() {
  return (
    <section className="section section-divider white promo">
      <div className="container">
        <ul className="promo-list has-scrollbar">
          {promoCards.map((card) => (
            <li className="promo-item" key={card.title}>
              <div className="promo-card">
                <div className="card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="none" viewBox="0 0 60 60">
                    <path fill="#ff9d2d" d="M43.033.002L42.563 0c-7.896 0-15.555 1.546-22.767 4.597-6.965 2.946-13.22 7.163-18.592 12.535l-.043.044c-1.548 1.551-1.546 4.075.004 5.625l2.256 2.257c.754.754 1.76 1.17 2.832 1.17h.001a3.98 3.98 0 0 0 2.834-1.171l.04-.04a1.7 1.7 0 0 1 1.21-.499h.021a1.73 1.73 0 0 1 1.238.537l4.596 4.807c.466.488 1.095.761 1.768.768h.028c.663 0 1.285-.258 1.756-.729.975-.975.993-2.58.04-3.577l-3.308-3.46c-.295-.309-.311-.797-.035-1.087a.76.76 0 0 1 .554-.239h.001a.76.76 0 0 1 .553.236l1.041 1.09c.95.994 2.49 1.079 3.507.195a2.5 2.5 0 0 0 .865-1.787 2.53 2.53 0 0 0-.696-1.858l-.755-.79a1.72 1.72 0 0 1-.454-1.511c.099-.549.444-1.003.944-1.245a46.86 46.86 0 0 1 20.561-4.69l.419.002c1.07.011 2.07-.399 2.827-1.149a3.96 3.96 0 0 0 1.179-2.828V3.984A4 4 0 0 0 43.033.002h0zm2.2 7.199a2.21 2.21 0 0 1-.659 1.581 2.18 2.18 0 0 1-1.575.641l-.435-.002a48.6 48.6 0 0 0-21.325 4.865A3.44 3.44 0 0 0 19.33 16.8a3.46 3.46 0 0 0 .912 3.037l.756.79a.76.76 0 0 1-.052 1.106c-.303.263-.789.226-1.085-.083l-1.041-1.089a2.53 2.53 0 0 0-1.822-.779 2.5 2.5 0 0 0-1.827.784c-.929.976-.912 2.518.037 3.512l3.308 3.46a.82.82 0 0 1-.012 1.121.74.74 0 0 1-.523.215c-.197-.002-.381-.083-.519-.226l-4.596-4.808a3.47 3.47 0 0 0-2.487-1.08h-.042a3.44 3.44 0 0 0-2.449 1.011l-.014.014-.009.009-.022.022c-.423.423-.988.656-1.591.656s-1.168-.232-1.591-.655L2.404 21.56a2.23 2.23 0 0 1 0-3.145l.042-.042A56.54 56.54 0 0 1 20.48 6.214c6.994-2.958 14.423-4.458 22.083-4.458l.454.002h0a2.24 2.24 0 0 1 2.215 2.226v3.218zm-.908 6.202a.88.88 0 0 0-.878.878v43.292c0 .412-.314.574-.411.614s-.433.147-.724-.144L11.436 27.166a.88.88 0 0 0-1.242 0 .88.88 0 0 0 0 1.242l30.877 30.877c.469.469 1.073.715 1.696.715.314 0 .633-.063.942-.19a2.38 2.38 0 0 0 1.494-2.237V14.281a.88.88 0 0 0-.878-.878h0zm-6.657-1.125c-2.112 0-3.83 1.718-3.83 3.83s1.718 3.83 3.83 3.83 3.83-1.718 3.83-3.83-1.718-3.83-3.83-3.83zm0 5.903c-1.143 0-2.074-.93-2.074-2.074s.93-2.073 2.074-2.073 2.073.93 2.073 2.073-.93 2.074-2.073 2.074zM22.575 34.938a3.55 3.55 0 0 0 3.547 3.547 3.55 3.55 0 0 0 3.547-3.547 3.55 3.55 0 0 0-3.547-3.547 3.55 3.55 0 0 0-3.547 3.547h0zm3.547-1.791c.987 0 1.791.803 1.791 1.791s-.803 1.791-1.791 1.791-1.791-.803-1.791-1.791.804-1.791 1.791-1.791zm12.81-2.283a3.68 3.68 0 0 0-3.672 3.672 3.68 3.68 0 0 0 3.672 3.672 3.68 3.68 0 0 0 3.672-3.672 3.68 3.68 0 0 0-3.672-3.672zm0 5.588a1.92 1.92 0 0 1-1.916-1.915 1.92 1.92 0 0 1 1.916-1.916 1.92 1.92 0 0 1 1.915 1.916 1.92 1.92 0 0 1-1.915 1.915zm2.97 8.702a3.92 3.92 0 0 0-3.913-3.912h-.645a3.92 3.92 0 0 0-3.913 3.912 1.7 1.7 0 0 0 1.697 1.697h.23l-.037.687a1.57 1.57 0 0 0 .427 1.16c.294.31.709.488 1.136.488h1.562a1.57 1.57 0 0 0 1.136-.488c.294-.31.45-.733.428-1.16l-.037-.687h.23a1.7 1.7 0 0 0 1.697-1.697h0zm-2.515-.059a1.2 1.2 0 0 0-.87.374c-.225.238-.345.562-.327.889l.057 1.073h-1.16l.057-1.073a1.2 1.2 0 0 0-1.198-1.263h-.758a2.16 2.16 0 0 1 2.156-2.097h.645a2.16 2.16 0 0 1 2.155 2.097h-.758zm-9.689-26.32a4.46 4.46 0 0 0-4.454 4.455v.76a4.46 4.46 0 0 0 4.454 4.455c1.017 0 1.844-.827 1.844-1.843v-.437l.975.052a1.69 1.69 0 0 0 1.251-.46c.335-.318.526-.764.526-1.225v-1.841c0-.461-.192-.908-.526-1.225s-.792-.485-1.251-.46l-.975.052v-.437c0-1.017-.827-1.844-1.844-1.844zm2.84 3.986v1.697l-1.43-.076c-.344-.017-.682.107-.931.343s-.392.569-.392.912v.963c0 .049-.039.087-.087.087A2.7 2.7 0 0 1 27 23.99v-.761a2.7 2.7 0 0 1 2.698-2.698c.048 0 .087.039.087.087v.964c0 .343.143.676.392.912a1.26 1.26 0 0 0 .931.343l1.43-.076z" />
                  </svg>
                </div>
                <h3 className="h3 card-title">{card.title}</h3>
                <p className="card-text">Food is any substance consumed to provide nutritional support for an organism.</p>
                <img src={card.image} width="300" height="300" loading="lazy" alt={card.alt} className="w-100 card-banner" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section-divider gray about" id="about">
      <div className="container">
        <div className="about-banner">
          <img src="/assets/images/about-banner.png" width="509" height="459" loading="lazy" alt="Burger with Drinks" className="w-100 about-img" />
          <img src="/assets/images/sale-shape-red.png" width="216" height="226" alt="get up to 50% off now" className="abs-img scale-up-anim" />
        </div>

        <div className="about-content">
          <h2 className="h2 section-title">Caferio, Burgers, and Best Pizzas <span className="span">in Town!</span></h2>
          <p className="section-text">The restaurants in Hangzhou also catered to many northern Chinese who had fled south from Kaifeng during the Jurchen invasion of the 1120s, while it is also known that many restaurants were run by families.</p>
          <ul className="about-list">
            <li className="about-item"><Icon name="checkmark-outline" /><span className="span">Delicious & Healthy Foods</span></li>
            <li className="about-item"><Icon name="checkmark-outline" /><span className="span">Spacific Family And Kids Zone</span></li>
            <li className="about-item"><Icon name="checkmark-outline" /><span className="span">Music & Other Facilities</span></li>
            <li className="about-item"><Icon name="checkmark-outline" /><span className="span">Fastest Food Home Delivery</span></li>
          </ul>
          <button className="btn btn-hover">Order Now</button>
        </div>
      </div>
    </section>
  );
}

function FoodMenu() {
  return (
    <section className="section food-menu" id="food-menu">
      <div className="container">
        <p className="section-subtitle">Popular Dishes</p>
        <h2 className="h2 section-title">Our Delicious <span className="span">Foods</span></h2>
        <p className="section-text">Food is any substance consumed to provide nutritional support for an organism.</p>

        <ul className="fiter-list">
          {['All', 'Pizza', 'Burger', 'Drinks', 'Sandwich'].map((item, index) => (
            <li key={item}><button className={`filter-btn${index === 0 ? ' active' : ''}`}>{item}</button></li>
          ))}
        </ul>

        <ul className="food-menu-list">
          {foodCards.map((food) => (
            <li key={food.title}>
              <div className="food-menu-card">
                <div className="card-banner">
                  <img src={food.image} width="300" height="300" loading="lazy" alt={food.alt} className="w-100" />
                  <div className="badge">{food.badge}</div>
                  <button className="btn food-menu-btn">Order Now</button>
                </div>
                <div className="wrapper">
                  <p className="category">{food.category}</p>
                  <Stars />
                </div>
                <h3 className="h3 card-title">{food.title}</h3>
                <div className="price-wrapper">
                  <p className="price-text">Price:</p>
                  <data className="price" value={food.current.replace('$', '')}>{food.current}</data>
                  <del className="del">{food.old}</del>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="section section-divider white cta" style={{ backgroundImage: "url('/assets/images/hero-bg.jpg')" }}>
      <div className="container">
        <div className="cta-content">
          <h2 className="h2 section-title">The Foodie Have Excellent Of <span className="span">Quality Burgers!</span></h2>
          <p className="section-text">The restaurants in Hangzhou also catered to many northern Chinese who had fled south from Kaifeng during the Jurchen invasion of the 1120s, while it is also known that many restaurants were run by families.</p>
          <button className="btn btn-hover">Order Now</button>
        </div>

        <figure className="cta-banner">
          <img src="/assets/images/cta-banner.png" width="700" height="637" loading="lazy" alt="Burger" className="w-100 cta-img" />
          <img src="/assets/images/sale-shape.png" width="216" height="226" loading="lazy" alt="get up to 50% off now" className="abs-img scale-up-anim" />
        </figure>
      </div>
    </section>
  );
}

function Delivery(props: { deliveryBoyMove: number }) {
  return (
    <section className="section section-divider gray delivery">
      <div className="container">
        <div className="delivery-content">
          <h2 className="h2 section-title">A Moments Of Delivered On <span className="span">Right Time</span> &amp; Place</h2>
          <p className="section-text">The restaurants in Hangzhou also catered to many northern Chinese who had fled south from Kaifeng during the Jurchen invasion of the 1120s, while it is also known that many restaurants were run by families.</p>
          <button className="btn btn-hover">Order Now</button>
        </div>

        <figure className="delivery-banner">
          <img src="/assets/images/delivery-banner-bg.png" width="700" height="602" loading="lazy" alt="clouds" className="w-100" />
          <img src="/assets/images/delivery-boy.svg" width="1000" height="880" loading="lazy" alt="delivery boy" className="w-100 delivery-img" data-delivery-boy style={{ transform: `translateX(${props.deliveryBoyMove}px)` }} />
        </figure>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section section-divider white testi">
      <div className="container">
        <p className="section-subtitle">Testimonials</p>
        <h2 className="h2 section-title">Our Customers <span className="span">Reviews</span></h2>
        <p className="section-text">Food is any substance consumed to provide nutritional support for an organism.</p>

        <ul className="testi-list has-scrollbar">
          {testimonials.map((item) => (
            <li className="testi-item" key={item.name}>
              <div className="testi-card">
                <div className="profile-wrapper">
                  <figure className="avatar"><img src={item.image} width="80" height="80" loading="lazy" alt={item.alt} /></figure>
                  <div>
                    <h3 className="h4 testi-name">{item.name}</h3>
                    <p className="testi-title">{item.title}</p>
                  </div>
                </div>
                <blockquote className="testi-text">"I would be lost without restaurant. I would like to personally thank you for your outstanding product."</blockquote>
                <Stars />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section className="section section-divider gray banner">
      <div className="container">
        <ul className="banner-list">
          {banners.map((banner) => (
            <li className={`banner-item ${banner.className}`} key={banner.title}>
              <div className="banner-card">
                <img src={banner.image} width="550" height="450" loading="lazy" alt={banner.alt} className="banner-img" />
                <div className="banner-item-content">
                  {banner.subtitle ? <p className="banner-subtitle">{banner.subtitle}</p> : null}
                  <h3 className="banner-title">{banner.title}</h3>
                  <p className="banner-text">{banner.text}</p>
                  <button className="btn">Order Now</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className="section section-divider white blog" id="blog">
      <div className="container">
        <p className="section-subtitle">Latest Blog Posts</p>
        <h2 className="h2 section-title">This Is All About <span className="span">Foods</span></h2>
        <p className="section-text">Food is any substance consumed to provide nutritional support for an organism.</p>

        <ul className="blog-list">
          {blogPosts.map((post) => (
            <li key={post.title}>
              <div className="blog-card">
                <div className="card-banner">
                  <img src={post.image} width="600" height="390" loading="lazy" alt={post.alt} className="w-100" />
                  <div className="badge">{post.badge}</div>
                </div>
                <div className="card-content">
                  <div className="card-meta-wrapper">
                    <a href="#" className="card-meta-link"><Icon name="calendar-outline" /><time className="meta-info" dateTime="2022-01-01">Jan 01 2022</time></a>
                    <a href="#" className="card-meta-link"><Icon name="person-outline" /><p className="meta-info">Jonathan Smith</p></a>
                  </div>
                  <h3 className="h3"><a href="#" className="card-title">{post.title}</a></h3>
                  <p className="card-text">Financial experts support or help you to to find out which way you can raise your funds more...</p>
                  <a href="#" className="btn-link"><span>Read More</span><Icon name="arrow-forward" ariaHidden /></a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-top" style={{ backgroundImage: "url('/assets/images/footer-illustration.png')" }}>
        <div className="container">
          <div className="footer-brand">
            <a href="#top" className="logo">Foodie<span className="span">.</span></a>
            <p className="footer-text">Financial experts support or help you to to find out which way you can raise your funds more.</p>
            <ul className="social-list">
              <li><a href="#" className="social-link"><Icon name="logo-facebook" /></a></li>
              <li><a href="#" className="social-link"><Icon name="logo-twitter" /></a></li>
              <li><a href="#" className="social-link"><Icon name="logo-instagram" /></a></li>
              <li><a href="#" className="social-link"><Icon name="logo-pinterest" /></a></li>
            </ul>
          </div>

          <ul className="footer-list">
            <li><p className="footer-list-title">Contact Info</p></li>
            <li><p className="footer-list-item">+1 (062) 109-9222</p></li>
            <li><p className="footer-list-item">Info@YourGmail24.com</p></li>
            <li><address className="footer-list-item">153 Williamson Plaza, Maggieberg, MT 09514</address></li>
          </ul>

          <ul className="footer-list">
            <li><p className="footer-list-title">Opening Hours</p></li>
            <li><p className="footer-list-item">Monday-Friday: 08:00-22:00</p></li>
            <li><p className="footer-list-item">Tuesday 4PM: Till Mid Night</p></li>
            <li><p className="footer-list-item">Saturday: 10:00-16:00</p></li>
          </ul>

          <form action="" className="footer-form">
            <p className="footer-list-title">Book a Table</p>
            <div className="input-wrapper">
              <input type="text" name="full_name" required placeholder="Your Name" aria-label="Your Name" className="input-field" />
              <input type="email" name="email_address" required placeholder="Email" aria-label="Email" className="input-field" />
            </div>
            <div className="input-wrapper">
              <select name="total_person" aria-label="Total person" className="input-field">
                <option value="person">Person</option>
                <option value="2 person">2 Person</option>
                <option value="3 person">3 Person</option>
                <option value="4 person">4 Person</option>
                <option value="5 person">5 Person</option>
              </select>
              <input type="date" name="booking_date" aria-label="Reservation date" className="input-field" />
            </div>
            <textarea name="message" required placeholder="Message" aria-label="Message" className="input-field"></textarea>
            <button type="submit" className="btn">Book a Table</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="copyright-text">&copy; 2022 <a href="#" className="copyright-link">codewithsadee</a> All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function BackTop(props: { headerActive: boolean }) {
  return (
    <a href="#top" className={`back-top-btn${props.headerActive ? ' active' : ''}`} aria-label="Back to top" data-back-top-btn>
      <Icon name="chevron-up" />
    </a>
  );
}

export function FoodiePage() {
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [headerActive, setHeaderActive] = useState(false);
  const [deliveryBoyMove, setDeliveryBoyMove] = useState(-80);
  const lastScrollPos = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderActive(window.scrollY >= 100);

      const deliveryBoy = document.querySelector('[data-delivery-boy]') as HTMLElement | null;
      if (!deliveryBoy) return;

      const deliveryBoyTopPos = deliveryBoy.getBoundingClientRect().top;
      if (deliveryBoyTopPos < 500 && deliveryBoyTopPos > -250) {
        setDeliveryBoyMove((currentMove) => {
          const nextMove = lastScrollPos.current < window.scrollY ? currentMove + 1 : currentMove - 1;
          lastScrollPos.current = window.scrollY;
          return nextMove;
        });
      }
    };

    lastScrollPos.current = window.scrollY;
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('active', searchOpen);
  }, [searchOpen]);

  return (
    <>
      <Header navOpen={navOpen} setNavOpen={setNavOpen} searchOpen={searchOpen} setSearchOpen={setSearchOpen} headerActive={headerActive} />
      <main>
        <article>
          <Hero />
          <Promo />
          <About />
          <FoodMenu />
          <Cta />
          <Delivery deliveryBoyMove={deliveryBoyMove} />
          <Testimonials />
          <Banner />
          <Blog />
        </article>
      </main>
      <Footer />
      <BackTop headerActive={headerActive} />
    </>
  );
}