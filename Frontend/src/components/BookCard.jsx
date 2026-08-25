import "../styles/Bookcard.css";

function BookCard({ book }) {
  const volumeInfo = book?.volumeInfo;

  const title = volumeInfo?.title || "Unknown Title";
  const authors = volumeInfo?.authors?.join(", ") || "Unknown Author";
  const publishedYear = volumeInfo?.publishedDate?.split("-")[0] || "N/A";

  const cover =
    volumeInfo?.imageLinks?.thumbnail || volumeInfo?.imageLinks?.smallThumbnail;

  return (
    <article className="bookCard">
      <div className="bookCard__cover">
        {cover ? (
          <img src={cover} alt={title} />
        ) : (
          <div className="bookCard__noCover">
            <span>No Cover</span>
          </div>
        )}
      </div>

      <div className="bookCard__content">
        <p className="bookCard__year">{publishedYear}</p>

        <h2>{title}</h2>

        <p className="bookCard__author">{authors}</p>

        <button className="bookCard__button">
          View Details
          <span>→</span>
        </button>
      </div>
    </article>
  );
}

export default BookCard;
