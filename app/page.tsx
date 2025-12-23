import { BsBell, BsBookmark, BsEnvelope, BsTwitter, BsThreeDots, BsPlus } from "react-icons/bs";
import { BiHash, BiHomeCircle, BiUser, BiSearch } from "react-icons/bi";
import { RiFileListLine } from "react-icons/ri";
import { FiFeather } from "react-icons/fi";
import FeedCard from "./components/FeedCard/index";

interface TwitterSideButton {
  title: string;
  icon: React.ReactNode;
}

const sideMenuItems: TwitterSideButton[] = [
  { title: "Home", icon: <BiHomeCircle className="text-2xl" /> },
  { title: "Explore", icon: <BiHash className="text-2xl" /> },
  { title: "Notifications", icon: <BsBell className="text-2xl" /> },
  { title: "Messages", icon: <BsEnvelope className="text-2xl" /> },
  { title: "Bookmarks", icon: <BsBookmark className="text-2xl" /> },
  // { title: "Lists", icon: <RiFileListLine className="text-2xl" /> },
  { title: "Profile", icon: <BiUser className="text-2xl" /> },
  // { title: "More", icon: <BsThreeDots className="text-2xl" /> },
];

const trendingTopics = [
  { category: "Technology · Trending", title: "#ReactJS", posts: "52.4K" },
  { category: "Business & finance · Trending", title: "#Web3", posts: "38.2K" },
  { category: "Trending in Technology", title: "TypeScript", posts: "24.7K" },
  { category: "Technology · Trending", title: "Next.js", posts: "18.9K" },
];

const whoToFollow = [
  {
    name: "Elon Musk",
    handle: "@elonmusk",
    avatar: "https://pbs.twimg.com/profile_images/1683325380441128960/yRsRRjGO_400x400.jpg",
  },
  {
    name: "React",
    handle: "@reactjs",
    avatar: "https://pbs.twimg.com/profile_images/446356636710363136/OYIaJ1KK_400x400.png",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto flex max-w-6xl">
        {/* Left Sidebar */}
        <aside className="w-64 fixed h-screen px-4 py-2">
          <div className="flex flex-col h-full">
            <div className="text-3xl p-3 rounded-full hover:bg-gray-800 w-fit cursor-pointer mb-2">
              <BsTwitter />
            </div>

            <nav className="mt-2 mb-4">
              <ul className="space-y-1">
                {sideMenuItems.map((item) => (
                  <li key={item.title}>
                    <a
                      href="#"
                      className="flex items-center gap-4 p-3 rounded-full hover:bg-gray-800 w-fit transition-all duration-200 group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">
                        {item.icon}
                      </span>
                      <span className="text-xl font-medium pr-6">{item.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button className="bg-sky-500 hover:bg-sky-600 transition-all w-56 py-3.5 rounded-full font-bold text-lg mt-2">
              <span className="hidden xl:inline">Tweet</span>
              <FiFeather className="inline xl:hidden text-2xl" />
            </button>

            <div className="mt-auto mb-4 p-3 rounded-full hover:bg-gray-800 w-fit cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-500 rounded-full"></div>
                <div className="hidden xl:block">
                  <div className="font-bold">Abhijit Shaw</div>
                  <div className="text-gray-500 text-sm">@abhijit</div>
                </div>
                <BsThreeDots className="ml-4 hidden xl:block" />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 border-x border-gray-800 min-h-screen ml-64">
          {/* Header */}
          <header className="sticky top-0 z-10 bg-black/80 backdrop-blur-sm p-4 border-b border-gray-800">
            <h1 className="text-xl font-bold">Home</h1>
          </header>

          {/* Tweet Composer */}
          <div className="border-b border-gray-800 p-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-600 flex-shrink-0"></div>
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="What's happening?"
                  className="w-full bg-transparent text-xl outline-none placeholder-gray-500 py-2"
                />
                <div className="flex justify-between items-center mt-4">
                  <div className="flex gap-4 text-sky-500">
                    <button className="p-2 rounded-full hover:bg-sky-500/10">
                      <BsPlus className="text-xl" />
                    </button>
                  </div>
                  <button className="bg-sky-500 hover:bg-sky-600 px-4 py-1.5 rounded-full font-bold text-sm">
                    Tweet
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Feed */}
          <div>
            <FeedCard />
            <FeedCard />
            <FeedCard />
            <FeedCard />
            <FeedCard />
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="w-80 p-4 hidden lg:block">
          <div className="sticky top-0 space-y-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <BiSearch className="text-gray-500" />
              </div>
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-gray-800 rounded-full py-2 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* What's happening */}
            <div className="bg-gray-800 rounded-2xl overflow-hidden">
              <h2 className="text-xl font-bold p-4">What's happening</h2>
              {trendingTopics.map((topic, index) => (
                <a
                  key={index}
                  href="#"
                  className="block p-4 hover:bg-gray-700/50 transition-colors"
                >
                  <div className="text-sm text-gray-500">{topic.category}</div>
                  <div className="font-bold">{topic.title}</div>
                  <div className="text-sm text-gray-500">{topic.posts} posts</div>
                </a>
              ))}
              <a
                href="#"
                className="block p-4 text-sky-500 hover:bg-gray-700/50 transition-colors text-sm"
              >
                Show more
              </a>
            </div>

            {/* Who to follow */}
            <div className="bg-gray-800 rounded-2xl overflow-hidden">
              <h2 className="text-xl font-bold p-4">Who to follow</h2>
              {whoToFollow.map((user, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gray-600"></div>
                    <div>
                      <div className="font-bold">{user.name}</div>
                      <div className="text-gray-500 text-sm">{user.handle}</div>
                    </div>
                  </div>
                  <button className="bg-white text-black px-4 py-1.5 rounded-full font-bold text-sm hover:bg-gray-200 transition">
                    Follow
                  </button>
                </div>
              ))}
              <a
                href="#"
                className="block p-4 text-sky-500 hover:bg-gray-700/50 transition-colors text-sm"
              >
                Show more
              </a>
            </div>

            {/* Footer */}
            <div className="text-xs text-gray-500 p-4">
              <div className="flex flex-wrap gap-2">
                <a href="#" className="hover:underline">Terms of Service</a>
                <span>·</span>
                <a href="#" className="hover:underline">Privacy Policy</a>
                <span>·</span>
                <a href="#" className="hover:underline">Cookie Policy</a>
                <span>·</span>
                <a href="#" className="hover:underline">Accessibility</a>
                <span>·</span>
                <a href="#" className="hover:underline">Ads info</a>
                <span>·</span>
                <a href="#" className="hover:underline">More</a>
              </div>
              <div className="mt-2"> 2023 Twitter Clone</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
