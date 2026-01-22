import {
  FaRegBookmark,
  FaShareAlt,
  FaRegEye,
  FaStar,
  FaStarHalfAlt,
} from "react-icons/fa";

const NewsCard = ({ news }) => {
  const { title, author, details, image_url, total_view, rating, tags } = news;

  return (
    <div className="card w-full bg-base-100 border border-gray-100 mb-5">
      {/* Header: Author info and Share icons */}
      <div className="flex justify-between items-center bg-gray-100 p-4 rounded-t-xl">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt="author"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-bold text-sm">
              {author?.name || "Unknown Author"}
            </p>
            <p className="text-sm text-accent">
              {new Date(author?.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex gap-2 text-gray-500">
          <FaRegBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* News Content */}
      <div className="p-4">
        <h2 className="card-title text-xl font-bold mb-3 leading-tight">
          {title}
        </h2>

        <figure className="mb-4">
          <img
            src={image_url}
            alt="Thumbnail"
            className="w-full h-72 object-cover rounded-md"
          />
        </figure>

        <p className="text-accent text-sm mb-2">
          {/* Tags logic (Optional: formatting as shown in image) */}
          <span className="font-semibold text-gray-600">Tags:</span> {tags.join(", ")}
        </p>

        <p className="text-accent ">
          {details.length > 250 ? (
            <>
              {details.slice(0, 250)}...
              <span className="text-orange-500 font-bold cursor-pointer ml-1">
                Read More
              </span>
            </>
          ) : (
            details
          )}
        </p>

        <hr className="my-4 border-gray-200" />

        {/* Footer: Rating and Views */}
        <div className="flex justify-between items-center px-2 pb-2">
          <div className="flex items-center gap-2">
            {/* Rating Stars */}
            <div className="flex text-orange-400">
              {
                Array.from({length:rating.number}).map((_, i)=>(
                    <FaStar key={i}/>
                ))
              }
            </div>
            {/* Rating Stars
            <div className="flex text-orange-400">
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
            </div> */}
            <span className="text-gray-600 font-medium">{rating?.number}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <FaRegEye className="text-lg" />
            <span className="font-medium">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
