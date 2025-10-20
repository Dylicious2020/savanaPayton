import logo from './logo.svg';
import './App.css';
import { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, HashRouter, Link } from 'react-router-dom';
import Title from './Title';
import Home from './Home';
import About from './About';
import Gallery from './Gallery';
import Contact from './Contact';
import NavBar from './NavBar';
import ForestGlade from './assets/Forest_glade.png'


function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const galleryRef = useRef(null);
  const contactRef = useRef(null);

  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    const position = window.pageYOffset;
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // useEffect(() => {
  //   console.log(scrollPosition);
  // }, [scrollPosition]);

 

  const scrollToHome = () => {
    homeRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };
  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };
  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };
  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    
     <div className="App">
    <BrowserRouter>
    <img src={ForestGlade} style={{
      width: '120%',
      marginLeft: '-55%',
      marginTop: '-1%',
      zIndex: '-1',
      position: 'fixed'

    }}></img>
    <div className='noise'></div>
    <div ref={homeRef} className='title'>
    <Title scrollToHome = {scrollToHome}/>
    </div>
    <NavBar scrollToHome = {scrollToHome} scrollToAbout = {scrollToAbout} scrollToGallery = {scrollToGallery} scrollToContact = {scrollToContact} scrollPosition = {scrollPosition}/>
    <div className='content'>
      <Home/>
    </div>
    <div ref={aboutRef} className='content'>
      <About/>
    </div>
    <div ref={galleryRef} className='content'>
      <Gallery/>
    </div>
    <div ref={contactRef} className='content'>
      <Contact/>
    </div>
    <Routes>
      <Route path='/Home' element={<Home />}/>
    </Routes>
    </BrowserRouter>
    </div>
    
   
  );
}

export default App;
