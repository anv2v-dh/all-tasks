import { BrowserRouter, Routes, Route } from "react-router";
import { Toaster } from "react-hot-toast";
import PageTitle from "./components/PageTitle/PageTitle";
import NavBar from "./components/NavBar/NavBar";
import TaskContainer from "./components/TaskContainer/TaskContainer";
import Form from "./components/Form/Form";
import TaskDetail from "./components/TaskDetail/TaskDetail";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <PageTitle />
      <NavBar />
      <main>
        <Routes>
          <Route
            path="/"
            element={<TaskContainer containerTitle="My Tasks" />}
          />
          <Route path="/new" element={<Form />} />
          <Route path="/tasks/:id" element={<TaskDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
