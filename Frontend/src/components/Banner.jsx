import "../styles/Banner.css";
import { useRef } from "react";
import { Search } from "lucide-react";

function Banner() {
  const searchRef = useRef();
  // function handleSubmit(event){
  //     event.preventDefault();

  //     const serchData ={
  //         query:searchRef.current.value
  //     }

  //     const response = fetch(`http://localhost:8083/Book/googlebooks?q=${searchRef.current.value}&max=10&index=0`,{
  //         method:GET,
  //         credentials:"include",
  //     })

  //     response.then(res=>res.json())
  //     .then
  // }
  return (
    <div className="banner__Container">
      <div className="banner__image">
        <div className="banner__content">
          <div className="banner__content-heading">
            <h1>Your Next </h1>
            <h1>Great Read</h1>
            <h1>Starts Here</h1>
          </div>
          <div className="banner__content-subheading">
            <p>Explore thousands of books e-books across,</p>
            <p>every genre and fing your perfect read.</p>
          </div>

          <div className="banner__content-search">
            <form className="searchForm">
              <span className="searchIcon" aria-hidden="true">
                <Search />
              </span>
              <input
                type="text"
                name="search"
                ref={searchRef}
                placeholder="Search books"
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
