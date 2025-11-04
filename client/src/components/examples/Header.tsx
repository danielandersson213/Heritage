import { Header } from "../Header";
import { ThemeProvider } from "../ThemeProvider";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <Header onSearchClick={() => console.log("Search clicked")} />
    </ThemeProvider>
  );
}
