import BookCard from "./BookCard";

function BookSection({ text, data }) {
  return (
    <div className="bookSection">
      <div className="bookSection__heading">
        <h1>{text}</h1>
      </div>

      <div className="bookSection__cards">
        {data?.items?.map((item) => (
          <BookCard
            key={item.id}
            book={item}
          />
        ))}
      </div>
    </div>
  );
}

export default BookSection;