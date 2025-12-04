import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../Pages/Home/Home";
import Map from "../Pages/Map";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../Pages/Authentication/Login";
import Signup from "../Pages/Authentication/Signup";
import PrivateROute from "../Components/PrivateRoute/PrivateROute";
import BeARider from "../Pages/BeARider";
import SendPercel from "../Pages/SendPercel";
import DashBoardLayout from "../Layout/DashBoardLayout";
import MyParcel from "../Pages/Dashboard/MyParcel";

import PaymentSuccess from "../Pages/Dashboard/PaymentSuccess";
import Canceled from "../Pages/Dashboard/Canceled";
import PaymentHistory from "../Pages/Dashboard/PaymentHistory";
import ApproveRiders from "../Pages/Dashboard/ApproveRiders";
import UserManegment from "../Pages/UserManegment";
import AdminRoute from "../Components/PrivateRoute/AdminRoute";
import AssignPercel from "../Pages/Dashboard/AssignPercel";
import AssignedDeliveriesByRIder from "../Pages/Dashboard/AssignedDeliveriesByRIder";
import RidersRoute from "../Components/PrivateRoute/RidersRoute";
import DeliveryCompleted from "../Pages/Dashboard/DeliveryCompleted";
import TrackYourParcel from "../Pages/Dashboard/TrackYourParcel";
import DashboardHome from "../Pages/Dashboard/Home/DashboardHome";



export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home

      },
      {
        path: '/map',
        Component: Map,
        loader: () => fetch('/ServiceCenter.json')
      },
      {
        path:'/parcelTracking/:trackingId',
        Component:TrackYourParcel
      },
      {
        path: '/sendpercel',
        loader: () => fetch('/ServiceCenter.json'),
        element: <PrivateROute>
          <SendPercel></SendPercel>
        </PrivateROute>
      },
      {
        path: '/rider',
        loader: () => fetch('/ServiceCenter.json'),
        element: <PrivateROute>
          <BeARider></BeARider>
        </PrivateROute>
      }
    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/signup',
        Component: Signup
      }
    ]
  },
  {
    path: 'dashboard',
    element: <PrivateROute>
      <DashBoardLayout></DashBoardLayout>
    </PrivateROute>,
    children: [
      {
       index:true,
       Component:DashboardHome

      },
      {
        path: 'myParcel',
        Component: MyParcel
      },

      {
        path: 'payment-success',
        Component: PaymentSuccess
      },
      {
        path: 'payment-cancelled',
        Component: Canceled
      },
      {
        path: 'payment-history',
        Component: PaymentHistory
      },
      {
        path: 'approve-riders',
         element: <AdminRoute><ApproveRiders></ApproveRiders></AdminRoute>
      },
      {
        path:'assign-percel',
        Component:AssignPercel

      },
      {
        path:'assigned-deliveries',
        element:<RidersRoute>
          <AssignedDeliveriesByRIder></AssignedDeliveriesByRIder>
        </RidersRoute>
      },
      {
        path:'delivery-completed',
        element:<RidersRoute>
        <DeliveryCompleted></DeliveryCompleted>
        </RidersRoute>
      },
      {
        path: 'user-menagment',
        // Component: UserManegment
      element: <AdminRoute><UserManegment></UserManegment></AdminRoute>
      }

    ]

  }
]);