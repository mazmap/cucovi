"use client"

import Image from "next/image";
import styles from "./page.module.css";
import NavbarSeparator from "@/components/navbar-separator";
import NavbarElement from "@/components/navbar-element";
import ResizableSidebar from "@/components/resizable-sidebar";
import ResizableTwoColumns from "@/components/resizable-two-columns";
import Button from "@/components/button";
import ImageRGBExtractor from "@/components/rgb-image-extractor";
import {useRef} from "react";
import decodeImage from "@/lib/decode-image";
import SplitView from "@/components/SplitView";

export default function Home() {

  return <div style={{
      display: "flex",
      flexDirection: "column",
      flex: "1",
      backgroundColor: "#F9F8F5",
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
      <SplitView/>
  </div>;
}
