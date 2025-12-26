import Users from "./components/Users";
import UserList from "./components/UserList";
import ProductCRUD from "./components/ProductCRUD";
import WeatherApp from "./components/WeatherApp";
import ImageGallery from "./components/ImageGallery";

function App() {
  return (
    <div>
      <h1>Axios Day-18</h1>
      <Users />
      <h1>Axios Mini Projects</h1>
      <UserList />
      <ProductCRUD />
      <WeatherApp />
      <ImageGallery />
    </div>
  );
}

export default App;
