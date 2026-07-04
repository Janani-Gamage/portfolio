export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-center">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Janani Gamage. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
