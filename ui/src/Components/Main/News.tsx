import React, { useEffect, useState } from "react";
import api from "../utils/api";

const News: React.FC = () => {
  const [articles, setArticles] = useState([
    {
      title: "",
      description: "",
      url: "",
      urlToImage: "",
    },
  ]);
  const [displayCount, setDisplayCount] = useState(5);

  useEffect(() => {
    api
      .get("/utils/news?topic=farm&sortBy=publishedAt")
      .then((response) => {
        setArticles(response.data.articles);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
      });
  }, []);

  const handleShowMore = () => {
    setDisplayCount((prevCount) => prevCount + 5);
  };

  return (
    <section id="news" className="py-12 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h3 className="text-3xl font-bold mb-8 text-center text-primary-light dark:text-primary-dark">
          News Section
        </h3>

        <div className="grid gap-6">
          {articles.slice(0, displayCount).map((article, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden shadow hover:shadow-md transition duration-300"
            >
              <img
                src={article.urlToImage || "/globe.jpg"}
                onError={(e: any) => (e.target.src = "/globe.jpg")}
                alt={article.title}
                className="h-60 w-full md:w-60 object-cover"
              />
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3">
                    {article.description}
                  </p>
                </div>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>

        {articles.length > displayCount && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleShowMore}
              className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
            >
              Show More News ↓
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default News;