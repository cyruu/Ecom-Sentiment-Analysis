"use client";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "../css/sidebar.css";
import "../css/landingpage.css";
import { ThemeProvider } from "@mui/material";
import { theme } from "@/helper/theme";
import Header from "@/components/Header";
import SideMenu from "@/components/SideMenu";
import { Provider } from "react-redux";
import { store } from "@/slices/store";
import Footer from "@/components/Footer";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <html lang="en">
          <head>
            <title>Ecom</title>
            <link rel="icon" href="/favicon.ico" type="image/x-icon" />
          </head>
          <body className="flex flex-col min-h-screen">
            <Header />
            <SideMenu />
            <main className="flex-grow">{children}</main>
            <Footer />
          </body>
        </html>
      </ThemeProvider>
    </Provider>
  );
}
