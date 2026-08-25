import NavBar from "./NavBar.jsx";
import Banner from "./Banner";
import BookSection from "./BookSection";
import Faq from "./Faq";
import Footer from "./Footer";
import Black from "./Black";
import mockdata from "../data/mockData.js";

// import axios from "axios";
import { useEffect, useState } from "react";
import FavrateList from "./FavrateList";

function Home() {
  const [data, setData] = useState(mockdata);
  // useEffect(()=>{
  //     fetch("http://localhost:8083/Book/googlebooks/story")
  //     .then(res=> res.json())
  //     .then(data=>setData(data))
  // },[])

  return (
    <div className="p-4">
      <NavBar></NavBar>
      <Banner></Banner>
      <BookSection text="Books" data={data}></BookSection>
      <Faq></Faq>
      <br />
      <Black></Black>
      <Footer></Footer>

      {/* <FavrateList/> */}
    </div>
  );
}

export default Home;
