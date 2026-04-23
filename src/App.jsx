import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./pages/StudentDashBoard";
import NavigationBar from "./components/NavigationBar";
import StudentDetails from "./pages/StudentDetails";
import StudentDashBoard from "./pages/StudentDashBoard";
import NavigationComponent from "./components/NavigationComponent";
import EnrollmentDashBoard from "./pages/EnrollmentDashBoard";
import CounterPage from "./pages/CounterPage";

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
          element:<StudentDetails />
        },
        {
          path:'enrollmentDashboard',
          element:<EnrollmentDashBoard />
        },
        {
          path:'counter',
          element:<CounterPage />
        }
      ]
    },
  ]);

  return <RouterProvider router={router} />
}
