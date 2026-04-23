import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./pages/StudentDashBoard";
import NavigationBar from "./components/NavigationBar";
import StudentDetails , {loader as studentDetailsLoader} from "./pages/StudentDetails";
import StudentDashBoard from "./pages/StudentDashBoard";
import NavigationComponent from "./components/NavigationComponent";
import EnrollmentDashBoard from "./pages/EnrollmentDashBoard";
import CounterPage from "./pages/CounterPage";
import AnimationPage from "./pages/AnimationPage";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <NavigationComponent />,
      children:[
        {
          element: <StudentDashBoard />,
          index: true
        },
        {
          path: 'studentDetails/:studentId',
          element:<StudentDetails />,
          loader: studentDetailsLoader
        },
        {
          path:'enrollmentDashboard',
          element:<EnrollmentDashBoard />
        },
        {
          path:'counter',
          element:<CounterPage />
        },
        {
          path:'animation',
          element:<AnimationPage />
        }
      ]
    },
  ]);

  return <RouterProvider router={router} />
}
