import {
  checkAuthenticatedRoute,
  checkUnauthenticatedRouteOnly,
} from "../utils/auth.js";
import LoginPage from "../pages/login/login-page.js";
import HomePage from "../pages/home/home-page.js";
import QuestionsPage from "../pages/questions/questions-page.js";
import AddQuestionPage from "../pages/add-question/add-question-page.js";
import RoomsPage from "../pages/rooms/rooms-page.js";
import DetailRoomPage from "../pages/detail-room/detail-room-page.js";

const routes = {
  "/": () => checkAuthenticatedRoute(new HomePage()),
  "/login": () => checkUnauthenticatedRouteOnly(new LoginPage()),
  "/home": () => checkAuthenticatedRoute(new HomePage()),
  "/questions": () => checkAuthenticatedRoute(new QuestionsPage()),
  "/questions/create": () => checkAuthenticatedRoute(new AddQuestionPage()),
  "/questions/edit/:id": () => checkAuthenticatedRoute(new AddQuestionPage()),
  "/rooms": () => checkAuthenticatedRoute(new RoomsPage()),
  "/rooms/:id": () => checkAuthenticatedRoute(new DetailRoomPage()),
};

export default routes;
