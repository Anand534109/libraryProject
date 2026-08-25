import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./components/Home"));
const SingUp = lazy(() => import("./components/SignUp"));
const Login = lazy(() => import("./components/Login"));
const BookView1 = lazy(() => import("./components/bookviews/BookView1"));
const BookDetail = lazy(() => import("./components/BookDetail"));
const ShowBooks = lazy(() => import("./components/ShowBooks"));
const FavrateList = lazy(() => import("./components/FavrateList"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<h1>loding......</h1>}>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/signup" element={<SingUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home/bookdetail/:id" element={<BookDetail />} />
          <Route path="/home/bookdetail/:id/view" element={<BookView1 />} />
          <Route path="/home/catagory/:name" element={<ShowBooks />} />
          <Route path="/home/favourite" element={<FavrateList />} />
          <Route path="*" element={<h1>no route found</h1>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
