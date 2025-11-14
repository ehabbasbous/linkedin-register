import SignupComponent from "../Components/SignupComponent";
import LoginComponent from "../Components/LoginComponent";
function HomePage() {
  return (
    <div className="HomePage">
      <h1>Welcome to linkedin a social network professionals</h1>
      <SignupComponent />
      <LoginComponent />
    </div>
  );
}
export default HomePage;
