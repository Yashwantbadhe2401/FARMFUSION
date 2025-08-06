import React, { useEffect } from "react";
import api from "../utils/api";

const Schemes: React.FC = () => {
  const [schemes, setSchemes] = React.useState([
    {
      _id: "",
      name: "",
      description: "",
      link: "",
    },
  ]);

  const getSchemes = async () => {
    try {
      const res = await api.get("/govt-schemes");
      console.log(res.data);
      setSchemes(res.data.data);
    } catch (error) {
      console.error("Error fetching schemes:", error);
    }
  };

  useEffect(() => {
    getSchemes();
  }, []);

  return (
    <section id="schemes" className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary-light dark:text-primary-dark mb-8">
          Government Schemes
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {schemes.map((scheme) => (
            <div
              key={scheme._id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow transform hover:scale-[1.02]"
            >
              <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">
                {scheme.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                {scheme.description}
              </p>
              <a
                href={scheme.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Visit Website →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schemes;