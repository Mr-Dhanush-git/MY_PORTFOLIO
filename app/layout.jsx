import Customscrollbar from "../components/Customscrollbar";
import Cursor from "../components/Cursor";
import "./global.css"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Cursor/>
        {/* <Customscrollbar /> */}
        {children}
      </body>
    </html>
  );
}