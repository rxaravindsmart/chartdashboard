import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import MainLayout from "./layout/MainLayout";
import DashboardPage from "./features/dashboard/DashboardPage";
import "./assets/App.scss";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MainLayout>
        <DashboardPage />
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;
