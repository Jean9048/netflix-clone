import Nav from "./component/Nav";
import Trends from "./component/Trends";
import Reasons from "./component/Reasons";
import Questions from "./component/Questions";
import Subscriptions from "./component/Subscriptions";
import Footer from "./component/Footer";

const App = () => {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <Nav />
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <Trends />
        <Reasons />
        <Questions />
        <Subscriptions />
        <Footer />
      </div>
    </div>
  );
};

export default App;