import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { getAllMedia, deleteMedia } from "../../../redux/slices/media";
import { FaSearch, FaFilter } from "react-icons/fa";
import { FiTrash2 } from "react-icons/fi";

const AllMedia = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { mediaList } = useSelector((state: RootState) => state.media);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(getAllMedia());
  }, [dispatch]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      const resultAction = await dispatch(deleteMedia(id));
      if (deleteMedia.fulfilled.match(resultAction)) {
        dispatch(getAllMedia());
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        📂 Media Library
      </h1>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-gray-50 dark:bg-gray-800 p-4 rounded-xl shadow-sm">
        {/* Search */}
        <div className="relative flex-grow">
          <FaSearch className="absolute left-3 top-3 text-gray-400 dark:text-gray-300" />
          <input
            type="text"
            placeholder="Search by tags or name..."
            className="pl-10 pr-4 py-2 w-full rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter UI only */}
        <div className="flex items-center gap-2 bg-white dark:bg-gray-900 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600">
          <FaFilter className="text-gray-500 dark:text-gray-300" />
          <select
            className="bg-transparent text-gray-900 dark:text-white focus:outline-none"
            onChange={(e) => console.log("Selected type:", e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="image">Images</option>
            <option value="video">Videos</option>
            <option value="document">Documents</option>
          </select>
        </div>
      </div>

      {/* Media Grid */}
      {mediaList.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No media found
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {mediaList.map((media) => (
            <div
              key={media._id}
              className="relative group rounded-xl overflow-hidden bg-white dark:bg-gray-900 shadow-md hover:shadow-lg transition-all duration-300"
            >
              {/* Type Badge */}
              <div className="absolute top-3 left-3 bg-brand-500 text-white text-xs px-3 py-1 rounded-full shadow-md">
                {media.type}
              </div>

              {/* Delete Button — always visible on mobile, hover-only on desktop */}
              <button
                className={`absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition-opacity duration-200
                  opacity-100 md:opacity-0 md:group-hover:opacity-100`}
                onClick={() => handleDelete(media._id)}
              >
                <FiTrash2 />
              </button>

              {/* Media Preview */}
              <div className="aspect-square bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                  <img
                    src={media.url}
                    alt={media.title}
                    className="w-full h-full object-cover"
                  />
              </div>

              {/* Info */}
              <div className="p-3 text-gray-900 dark:text-white">
                <p className="font-medium truncate">{media.title}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {media.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs bg-blue-100 dark:bg-brand-500 text-black dark:text-blue-200 px-2 py-1 rounded-full"
                    >
                      #{tag.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllMedia;
