import Image from "next/image";
import styles from "./page.module.css";
import NavbarSeparator from "@/components/navbar-separator";
import NavbarElement from "@/components/navbar-element";
import ResizableSidebar from "@/components/resizable-sidebar";
import ResizableTwoColumns from "@/components/resizable-two-columns";

export default function Home() {
  return <div style={{
      display: "flex",
      flexDirection: "column",
      flex: "1",
  }}>
      <div style={{
          display: "flex",
          justifyContent: "space-between",
          height: "50px",
          alignItems: "center",
          padding: "10px 15px",
          borderBottom: "2px solid black",
      }}>
          {/* NAVBAR */}
          <div>
              <NavbarElement>Upload/Generate image</NavbarElement>
              <NavbarSeparator/>
              <NavbarElement>Export complexes</NavbarElement>
              <NavbarSeparator/>
              <NavbarElement>Options</NavbarElement>
              <NavbarSeparator/>
              <NavbarElement>About</NavbarElement>
          </div>
          <div>
              <span>CUCOVI</span>
          </div>
      </div>
      <div style={{
          display: "flex",
          flexDirection: "column",
          flex: "1",
      }}>
          {/* MAIN */}
          <ResizableTwoColumns>
              <div style={{
                  backgroundColor: "#fff",
                  flex: "1",
              }}>
                  {/*  MAIN VIEW  */}
                  MAIN VIEW
              </div>
              <div style={{
                  backgroundColor: "#F9F8F5",
                  flex: "1",
                  padding: "10px",
              }}>
                  {/*  SIDEBAR  */}
                  <u>SIDEBAR</u>
              </div>
          </ResizableTwoColumns>
      </div>
  </div>;
}
