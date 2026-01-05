import AuthLayout from "@/app/layout/AuthLayout";

export default function AuthMainLayout({ children }) {
  return (
    <html lang="en">
        <AuthLayout>
      <body className="font-sans antialiased">
        {children}
      </body>
        </AuthLayout>
    </html>
  );
}