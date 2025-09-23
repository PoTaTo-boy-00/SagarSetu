export function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-8 text-center">
        <p>
          &copy; {new Date().getFullYear()} Your Company Name. All Rights
          Reserved.
        </p>
        <div className="mt-4 flex justify-center gap-6">
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white">
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
}
