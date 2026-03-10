
import {
  FiMapPin,
  FiStar,
  FiList,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";

export default function Dashboard() {
  
  const stats = [
    {
      title: "Total Experiences",
      value: "12",
      icon: <FiList />,
      color: "bg-blue-50 text-[#0073b1]",
    },
    {
      title: "Active Listings",
      value: "10",
      icon: <FiCheckCircle />,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Average Rating",
      value: "4.8",
      icon: <FiStar className="fill-current" />,
      color: "bg-yellow-50 text-yellow-500",
    },
  ];

  const topListings = [
    {
      id: 1,
      title: "Sunset Paddleboarding",
      location: "Maldives",
      category: "Water Sports",
      price: "$45",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=100&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Jungle Eco-Tour",
      location: "Bali",
      category: "Adventure",
      price: "$85",
      rating: 4,
      image:
        "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=100&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Coral Reef Snorkeling",
      location: "Great Barrier Reef",
      category: "Eco-Tours",
      price: "$65",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1546505856-4c4f938d21c9?q=80&w=100&auto=format&fit=crop",
    },
  ];

  const recentReviews = [
    {
      id: 1,
      guest: "Michael R.",
      experience: "Sunset Paddleboarding",
      rating: 5,
      comment: "Absolutely magical experience! Marco was an excellent guide.",
    },
    {
      id: 2,
      guest: "Jessica T.",
      experience: "Jungle Eco-Tour",
      rating: 4,
      comment: "Great hike and saw amazing waterfalls. Totally worth it.",
    },
    {
      id: 3,
      guest: "David W.",
      experience: "Coral Reef Snorkeling",
      rating: 5,
      comment: "The turtles were amazing! Best snorkeling trip ever.",
    },
  ];

  // තරු (Stars) පෙන්වීම සඳහා කුඩා Component එකක්
  const StarDisplay = ({ count }) => {
    return (
      <div className="flex text-yellow-400 text-sm">
        {[...Array(5)].map((_, i) => (
          <FiStar
            key={i}
            className={
              i < count ? "fill-current" : "text-gray-200 fill-current"
            }
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-[#f4f7fb] overflow-hidden">
      

      <div className="flex-1 flex flex-col h-full overflow-hidden">
       

        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto space-y-8 pb-10">
            
            <div className="relative bg-gradient-to-r from-[#0073b1] to-blue-400 rounded-3xl p-8 sm:p-10 overflow-hidden shadow-md text-white">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 right-40 w-40 h-40 bg-blue-300 opacity-20 rounded-full blur-2xl"></div>

              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
                    Welcome back, Marco! 👋
                  </h1>
                  <p className="text-blue-100 font-medium max-w-lg">
                    Manage your tropical travel experiences and see how guests
                    are rating your services.
                  </p>
                </div>
                <button className="bg-white text-[#0073b1] px-6 py-3 rounded-full font-bold text-sm shadow-sm hover:bg-blue-50 transition-colors whitespace-nowrap">
                  Create New Listing
                </button>
              </div>
            </div>

            {/* 2. Key Metrics Grid (Listings & Ratings Focus) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-6 hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${stat.color}`}
                  >
                    {stat.icon}
                  </div>
                  <div>
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">
                      {stat.title}
                    </h3>
                    <p className="text-3xl font-extrabold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* 3. Main Content: Top Listings & Recent Ratings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Side: Top Rated Experiences */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                  <h2 className="text-lg font-bold text-gray-900">
                    Your Top Experiences
                  </h2>
                  <button className="text-[#0073b1] text-sm font-bold hover:underline flex items-center">
                    View All <FiArrowRight className="ml-1" />
                  </button>
                </div>

                <div className="space-y-5">
                  {topListings.map((listing) => (
                    <div
                      key={listing.id}
                      className="flex items-center gap-4 p-3 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100"
                    >
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-16 h-16 rounded-xl object-cover shadow-sm"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-gray-900 mb-0.5">
                          {listing.title}
                        </h4>
                        <div className="flex items-center text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                          <FiMapPin className="mr-1" /> {listing.location}
                        </div>
                        <StarDisplay count={listing.rating} />
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-extrabold text-[#0073b1]">
                          {listing.price}
                        </span>
                        <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">
                          {listing.category}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              
              
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
