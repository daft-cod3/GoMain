import "./globals.css";

export const metadata = {
  title: "GoDomain | Driving School and Automotive Engineering",
  description:
    "GoDomain is a responsive platform for driving school and automotive engineering training with simulations, AI tutoring, workshop diagnostics, quizzes, and revision notes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="auto">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
