import { Navigate } from "react-router-dom";

type ProtectedRouteProps = {
  children: JSX.Element;
};

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  // Проверяем: есть ли токен авторизации в localStorage
  const token = localStorage.getItem("token");
  if (!token) {
    // Если нет токена — перебрасываем на страницу логина
    return <Navigate to="/login" replace />;
  }
  // Если токен есть — показываем защищённую страницу
  return children;
};

export default ProtectedRoute;
