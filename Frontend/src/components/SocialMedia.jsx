import facebook from "../assets/icons/facebook.png";
import instagram from "../assets/icons/instagram.png";
import twitter from "../assets/icons/twitter.png";
import youtube from "../assets/icons/youtube.png";
import "../styles/SocialMedia.css";

export default function SocialMedia() {
  return (
    <div className="">
      <h2>E-Book Library</h2>
      <p>
        Your gateway to endless stories. Discover, borrow, and explore thousands
        of books from our curated collection
      </p>
      <div className="social">
        <a href="#" aria-label="Facebook">
          <img src={facebook} className="social__icons" />
        </a>

        <a href="#" aria-label="Instagram">
          <img src={instagram} className="social__icons" />
        </a>

        <a href="#" aria-label="Twitter">
          <img src={twitter} className="social__icons" />
        </a>

        <a href="#" aria-label="YouTube">
          <img src={youtube} className="social__icons" />
        </a>
      </div>
    </div>
  );
}
